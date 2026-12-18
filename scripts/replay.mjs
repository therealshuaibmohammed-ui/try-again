// Basic client load generator; no correctness or latency checks yet.
const base=process.env.BASE_URL||'http://localhost:3000';
const n=Number(process.env.CALLS||1000), seconds=Number(process.env.SECONDS||30), accounts=Number(process.env.ACCOUNTS||20);
const run=Date.now();
await Promise.all(Array.from({length:n},(_,i)=>new Promise(resolve=>setTimeout(resolve,i*seconds*1000/n)).then(async()=>{
 try {await fetch(base+'/api/meter',{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+process.env.DEMO_TOKEN},body:JSON.stringify({accountId:'acct-'+String(i%accounts+1).padStart(2,'0'),callId:'baseline-'+run+'-'+i,cost:1})})}catch(e){console.error(e.message)}
})));
console.log('Replay finished:',n,'requests');
