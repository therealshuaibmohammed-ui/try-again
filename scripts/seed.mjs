import postgres from 'postgres';
import {readFile} from 'node:fs/promises';
if(process.env.ALLOW_DEMO_SEED!=='yes') throw Error('Set ALLOW_DEMO_SEED=yes only on a disposable demo DB.');
const sql=postgres(process.env.DATABASE_URL,{max:1,prepare:false});
try {
 await sql.unsafe(await readFile(new URL('../sql/schema.sql',import.meta.url),'utf8'));
 const count=Number(process.env.ACCOUNTS||20);
 if(!Number.isInteger(count)||count<1||count>50)throw Error('ACCOUNTS must be 1..50');
 for(let i=1;i<=count;i++){
  const id='acct-'+String(i).padStart(2,'0'), balance=i<=3?150:1000;
  await sql`INSERT INTO accounts(id,opening_balance,balance) VALUES(${id},${balance},${balance}) ON CONFLICT DO NOTHING`;
 }
 console.log('Demo accounts inserted (existing rows unchanged).');
} finally {await sql.end()}
