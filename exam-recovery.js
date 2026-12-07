/* Local-only recovery schema; no account, server, or security guarantee. */
const ExamRecovery = (function recoveryModule(){
 const key='flight107-active-exam-v1',duration=7200000;
 const quotas={Regulations:29,Airspace:12,Operations:15,Weather:3,Performance:1};
 function valid(s,bank,pool,now=Date.now()){
  try{
   if(!s||s.version!==1||!['legacy','curated'].includes(s.kind)||typeof s.id!=='string'||!/^[a-zA-Z0-9-]{8,100}$/.test(s.id)||!Number.isSafeInteger(s.started)||s.started<=0||s.started>now+60000||s.deadline!==s.started+duration||!Number.isSafeInteger(s.revision)||s.revision<1)return false;
   if(!Array.isArray(s.deck)||s.deck.length!==65||new Set(s.deck).size!==65||!Number.isInteger(s.index)||s.index<0||s.index>=65)return false;
   if(!Array.isArray(s.extra)||s.extra.length!==5||new Set(s.extra).size!==5||s.extra.some(id=>!s.deck.includes(id)))return false;
   const lookup=id=>s.kind==='legacy'?(Number.isInteger(id)?bank[id]:undefined):typeof id==='string'?pool.get(id):undefined;
   const items=s.deck.map(lookup);if(items.some(q=>!q))return false;
   if(!Array.isArray(s.signatures)||s.signatures.length!==65||items.some((q,j)=>JSON.stringify(q)!==s.signatures[j]))return false;
   if(s.kind==='curated'&&new Set(items.map(q=>q.concept)).size!==65)return false;
   const topic=q=>s.kind==='legacy'?q[0]:q.topic,choices=q=>s.kind==='legacy'?q[2]:q.choices;
   const counts={};for(let j=0;j<65;j++)if(!s.extra.includes(s.deck[j])){let t=topic(items[j]);counts[t]=(counts[t]||0)+1}
   if(Object.keys(counts).length!==5||Object.entries(quotas).some(([t,n])=>counts[t]!==n))return false;
   if(!Array.isArray(s.flags)||new Set(s.flags).size!==s.flags.length||s.flags.some(id=>!s.deck.includes(id)))return false;
   for(const k of ['answers','orders']){if(!Array.isArray(s[k])||s[k].some(pair=>!Array.isArray(pair)||pair.length!==2||!s.deck.includes(pair[0]))||new Set(s[k].map(p=>p[0])).size!==s[k].length)return false}
   const orders=new Map(s.orders);if(orders.size!==65)return false;
   for(const [id,order] of orders){const c=choices(lookup(id));if(!Array.isArray(order)||order.length!==3||new Set(order).size!==3||order.some(v=>!c.includes(v)))return false}
   for(const [id,answer] of s.answers)if(!orders.get(id).includes(answer))return false;
   return true;
  }catch{return false}
 }
 return {key,duration,valid};
})();
