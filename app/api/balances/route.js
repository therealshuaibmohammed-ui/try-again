import { db } from '../../../lib/db';
import { authorized } from '../../../lib/http';
export const dynamic='force-dynamic';
let snapshot, fetched=0;
export async function GET(request) {
  if (!authorized(request)) return Response.json({error:'unauthorized'},{status:401});
  if (!snapshot || Date.now()-fetched>180000) {
    snapshot=await db()`SELECT id,balance FROM accounts ORDER BY id`;
    fetched=Date.now();
  }
  return Response.json({accounts:snapshot,asOf:new Date(fetched).toISOString()});
}
