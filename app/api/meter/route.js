import { db } from '../../../lib/db';
import { authorized, valid, errorKind } from '../../../lib/http';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function POST(request) {
  if (!authorized(request)) return Response.json({error:'unauthorized'},{status:401});
  let body; try { body=await request.json(); } catch { return Response.json({error:'invalid JSON'},{status:400}); }
  if (!valid(body)) return Response.json({error:'invalid input'},{status:400});
  const {accountId,callId,cost}=body, start=performance.now();
  const reply=(data,status=200)=>Response.json(data,{status,headers:{'x-meter-ms':String(performance.now()-start),'cache-control':'no-store'}});
  try {
    const sql=db();
    const [account]=await sql`SELECT balance FROM accounts WHERE id=${accountId}`;
    if (!account) return reply({error:'unknown account'},404);
    if (account.balance < cost) return reply({status:'denied',balance:account.balance},402);
    // Separate check and write, and no idempotency key enforcement.
    const [updated]=await sql`UPDATE accounts SET balance=balance-${cost} WHERE id=${accountId} RETURNING balance`;
    await sql`INSERT INTO usage_records(account_id,call_id,cost,balance_after) VALUES (${accountId},${callId},${cost},${updated.balance})`;
    return reply({status:'charged',balance:updated.balance});
  } catch(error) {
    const kind=errorKind(error);
    console.error(JSON.stringify({event:'meter_error',kind,callId,code:error.code,message:String(error.message).slice(0,200)}));
    return reply({error:kind},503);
  } finally {
    console.log(JSON.stringify({event:'meter',strategy:'original',callId,duration_ms:performance.now()-start}));
  }
}
