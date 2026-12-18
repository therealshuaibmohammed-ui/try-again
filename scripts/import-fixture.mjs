import postgres from 'postgres';
import {readFile} from 'node:fs/promises';
if(process.env.ALLOW_DEMO_SEED!=='yes')throw Error('Only import synthetic data to a disposable DB.');
const path=process.argv[2];if(!path)throw Error('Provide input_2_live_export.csv path');
const lines=(await readFile(path,'utf8')).trim().split(/\r?\n/).slice(1).map(l=>l.split(','));
const sql=postgres(process.env.DATABASE_URL,{max:1,prepare:false});
try{
 await sql.begin(async tx=>{
 for(const [type,id,opening,balance] of lines.filter(r=>r[0]==='account'))await tx`INSERT INTO accounts(id,opening_balance,balance) VALUES(${id},${Number(opening)},${Number(balance)})`;
 for(const [type,id,opening,balance,call,cost,after] of lines.filter(r=>r[0]==='usage'))await tx`INSERT INTO usage_records(account_id,call_id,cost,balance_after) VALUES(${id},${call},${Number(cost)},${Number(after)})`;
 });
 console.log('Imported synthetic historical evidence; no balances corrected.');
}finally{await sql.end()}
