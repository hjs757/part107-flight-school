/* Development-only quota feasibility audit. No application selection or approval. */
const fs = require('node:fs');
const path = require('node:path');
const TARGET = Object.freeze({Regulations:29, Airspace:12, Weather:3, Performance:1, Operations:15});
function loadSnapshot(file=path.join(__dirname,'..','exam-eligibility-review.js')){
  const source=fs.readFileSync(file,'utf8');
  const match=source.match(/const examEligibilityReview\s*=\s*(\[[\s\S]*\]);\s*$/);
  if(!match)throw Error('Unexpected eligibility snapshot format');
  return JSON.parse(match[1]);
}
function audit(rows,target=TARGET){
  if(!Array.isArray(rows)||new Set(rows.map(r=>r.id)).size!==rows.length)throw Error('Invalid or duplicate candidate IDs');
  const provisional=rows.filter(r=>r.disposition==='candidate-pending-independent-review'&&r.approval==='pending'&&r.eligible===false);
  const areas=Object.keys(target);
  if(!areas.every(a=>Number.isInteger(target[a])&&target[a]>=0))throw Error('Invalid target counts');
  if(provisional.some(r=>typeof r.concept!=='string'||!r.concept.trim()||!areas.includes(r.examArea)))throw Error('Missing concept or area');
  const groups=new Map();
  for(const r of provisional){if(!groups.has(r.concept))groups.set(r.concept,[]);groups.get(r.concept).push(r)}
  const slots=areas.flatMap(area=>Array.from({length:target[area]},()=>area));
  const options=slots.map(area=>[...groups].filter(([_,v])=>v.some(r=>r.examArea===area)).map(([key])=>key));
  const matched=new Map();
  function augment(slot,visited){
    for(const key of options[slot]){
      if(visited.has(key))continue;
      visited.add(key);
      if(!matched.has(key)||augment(matched.get(key),visited)){matched.set(key,slot);return true}
    }
    return false;
  }
  for(let i=0;i<slots.length;i++)augment(i,new Set());
  const allocation=[...matched].map(([concept,slot])=>{const r=groups.get(concept).find(r=>r.examArea===slots[slot]);return {id:r.id,concept,area:slots[slot]}});
  const counts=Object.fromEntries(areas.map(a=>[a,allocation.filter(r=>r.area===a).length]));
  const collisions=[...groups].filter(([_,v])=>v.length>1);
  return {provisional:provisional.length,conceptGroups:groups.size,duplicateGroups:collisions.length,extraVariants:provisional.length-groups.size,crossAreaGroups:collisions.filter(([_,v])=>new Set(v.map(r=>r.examArea)).size>1).map(([key])=>key),target:{...target},counts,filled:allocation.length,required:slots.length,feasible:allocation.length===slots.length,unusedConcepts:groups.size-allocation.length,approved:rows.filter(r=>r.eligible===true).length,allocation};
}
if(require.main===module)console.log(JSON.stringify(audit(loadSnapshot()),null,2));
module.exports={audit,loadSnapshot,TARGET};
