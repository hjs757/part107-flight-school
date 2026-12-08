/* Shared review policy. Local browser storage only. */
const StudyReview=(()=>{
 const key='flight107-spaced-v1',day=86400000;
 function valid(v,items){const ids=new Set(items.map(q=>q.id));return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([id,e])=>ids.has(id)&&e&&Number.isSafeInteger(e.attempts)&&e.attempts>0&&Number.isSafeInteger(e.correct)&&e.correct>=0&&e.correct<=e.attempts&&Number.isSafeInteger(e.streak)&&e.streak>=0&&e.streak<=e.correct&&Number.isFinite(e.due)&&e.due>=0&&Number.isFinite(e.last)&&e.last>=0)}
 function next(p,ok,now){p=p||{attempts:0,correct:0,streak:0};const streak=ok?p.streak+1:0;const delay=ok?[1,3,7,14,30][Math.min(streak-1,4)]*day:600000;return {attempts:p.attempts+1,correct:p.correct+Number(ok),streak,last:now,due:now+delay}}
 function saveAssessment(items,deck,answers,now=Date.now()){
  if(!deck.length||deck.length!==answers.length||new Set(deck.map(q=>q.id)).size!==deck.length||!deck.every((q,i)=>items.includes(q)&&Number.isInteger(answers[i])&&answers[i]>=0&&answers[i]<q.choices.length))throw Error('Incomplete or invalid assessment.');
  const data=JSON.parse(localStorage.getItem(key)||'{}');if(!valid(data,items))throw Error('Existing review data could not be validated. No changes made.');
  deck.forEach((q,i)=>{data[q.id]=next(data[q.id],answers[i]===q.correct,now)});
  localStorage.setItem(key,JSON.stringify(data));return data;
 }
 return {key,valid,next,saveAssessment};
})();
