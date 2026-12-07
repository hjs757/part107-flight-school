/* Experimental curated examination engine. No storage, DOM, or official exam questions. */
const CuratedExam = (function makeCuratedEngine(){
 const quotas=Object.freeze({Regulations:29,Airspace:12,Operations:15,Weather:3,Performance:1});
 const shuffle=(xs,rng)=>{let a=[...xs];for(let j=a.length-1;j>0;j--){const u=rng();if(!Number.isFinite(u)||u<0||u>=1)throw Error('Invalid random source');const k=Math.floor(u*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a};
 function inventory(bank,audit,drafts,mapping){
  const entries=[],draftIds=new Set(),ids=new Set();
  for(const e of audit){if(e.disposition!=='exam-candidate')continue;const q=bank[e.id];if(!Number.isInteger(e.id)||!q||q[0]!==e.topic)throw Error('Invalid legacy candidate '+e.id);entries.push({id:'legacy:'+e.id,topic:e.topic,stem:q[1],choices:[...q[2]],correct:0,explanation:q[3],source:e.source,origin:'legacy'})}
  for(const q of drafts){if(draftIds.has(q.id))throw Error('Duplicate reconstructed ID');draftIds.add(q.id);if(q.status!=='draft-review'||!q.sourceReview)throw Error('Missing draft review '+q.id);entries.push({id:'draft:'+q.id,topic:q.topic,stem:q.stem,choices:[...q.choices],correct:q.correct,explanation:q.rationales[q.correct],rationales:[...q.rationales],source:q.source,origin:'draft'})}
  for(const e of entries){e.concept=mapping[e.id];if(ids.has(e.id)||!Object.hasOwn(quotas,e.topic)||typeof e.concept!=='string'||!e.concept.trim()||!e.stem||e.choices.length!==3||new Set(e.choices).size!==3||!Number.isInteger(e.correct)||e.correct<0||e.correct>=3||!e.explanation||typeof e.source!=='string'||!e.source.startsWith('https://'))throw Error('Invalid candidate '+e.id);ids.add(e.id)}
  if(Object.keys(mapping).length!==entries.length||Object.keys(mapping).some(k=>!ids.has(k)))throw Error('Concept inventory mismatch');
  return entries;
 }
 function select(entries,rng=Math.random,requested=quotas,validationCount=5){
  if(!Number.isInteger(validationCount)||validationCount<0||Object.entries(requested).some(([t,n])=>!Object.hasOwn(quotas,t)||!Number.isInteger(n)||n<0))throw Error('Invalid exam specification');
  const byTopic=new Map(),byConcept=new Map(),ids=new Set();
  for(const e of entries){if(!e.id||ids.has(e.id)||!e.concept)throw Error('Invalid or duplicate candidate');ids.add(e.id);if(!byTopic.has(e.topic))byTopic.set(e.topic,new Map());const m=byTopic.get(e.topic);if(!m.has(e.concept))m.set(e.concept,[]);m.get(e.concept).push(e);if(!byConcept.has(e.concept))byConcept.set(e.concept,[]);byConcept.get(e.concept).push(e)}
  const slots=shuffle(Object.entries(requested).flatMap(([topic,n])=>Array.from({length:n},()=>({topic,options:shuffle([...(byTopic.get(topic)||new Map()).keys()],rng)}))),rng);
  if(byConcept.size<slots.length+validationCount)throw Error('Insufficient unique concepts for scored and validation items');
  // Bipartite matching: reassign earlier slots if a shared concept is needed by another topic.
  const owner=new Map(),assigned=new Map();
  function match(slot,seen){for(const g of slot.options){if(seen.has(g))continue;seen.add(g);const prev=owner.get(g);if(!prev||match(prev,seen)){owner.set(g,slot);assigned.set(slot,g);return true}}return false}
  for(const slot of slots)if(!match(slot,new Set()))throw Error('Insufficient distinct concepts for subject quotas');
  const pick=a=>shuffle(a,rng)[0],scored=slots.map(s=>pick(byTopic.get(s.topic).get(assigned.get(s))));
  const extraGroups=shuffle([...byConcept.keys()].filter(g=>!owner.has(g)),rng).slice(0,validationCount);
  if(extraGroups.length!==validationCount)throw Error('Insufficient distinct validation concepts');
  const validation=extraGroups.map(g=>pick(byConcept.get(g)));
  return {items:shuffle([...scored,...validation],rng),validationIds:validation.map(e=>e.id)};
 }
 return {quotas,inventory,select};
})();
