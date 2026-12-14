'use strict';
const checks={
 imsafe:{
  categories:['Illness','Medication','Stress','Alcohol','Fatigue','Emotion'],
  prompts:[
   ['You wake up dizzy and feverish before a mapping job.',0,'Illness can impair judgment and coordination. Postpone or have another qualified, fit pilot take over.'],
   ['You feel fine but took a new cold remedy. The label warns it can cause drowsiness.',1,'The side effect and uncertainty are the risk, even if the illness seems minor. Don’t launch until you know the medication will not impair you.'],
   ['You are juggling two deadlines and keep forgetting steps during the briefing.',2,'Workload and distraction point to stress. Pause, make a realistic plan, and postpone if you cannot focus consistently.'],
   ['The morning after drinking, you feel unsteady and have trouble concentrating.',3,'The risk is alcohol-related impairment. Don’t launch; elapsed time alone does not make an impaired pilot fit.'],
   ['After very little sleep, you catch yourself repeatedly losing track of the checklist.',4,'Loss of alertness after insufficient sleep points to fatigue. Rest before flying or hand off to a qualified, fit pilot.'],
   ['An argument just before launch leaves you angry. You notice you’re rushing checks to get away.',5,'Anger affecting judgment is an emotional readiness issue. Step back and do not fly until you can make calm decisions.']
  ]
 },
 pave:{
  categories:['Pilot','Aircraft','Environment','External pressures'],
  prompts:[
   ['The drone is ready and the site is clear, but you’ve never practiced its automated return mode.',0,'The clearest risk is pilot proficiency. Review the manual and practice in a suitable setting before relying on that mode.'],
   ['A spare battery has a deformed case. The pilot and site are otherwise ready.',1,'Battery condition is an aircraft risk. Don’t use the damaged battery; follow its manufacturer’s handling guidance.'],
   ['Gusts at the site rise above the personal limit you established before leaving.',2,'Wind is an environment risk. Delay, relocate, or cancel rather than raising the limit on the spot.'],
   ['A client insists you launch now because the crew is on the clock, even though your safety review is still underway.',3,'The client’s schedule is external pressure. Keep your criteria, finish the review, and say no if the flight cannot be done safely.']
  ]
 }
};
const el=id=>document.getElementById(id);
let mode='imsafe',position=0,correct=0,locked=false;
function setMode(value,focus){
 mode=value;position=0;correct=0;locked=false;
 for(const id of Object.keys(checks))el(id).setAttribute('aria-pressed',String(id===mode));
 render(focus);
}
function render(focus){
 const {categories,prompts}=checks[mode];
 el('done').hidden=true;el('in-play').hidden=false;
 locked=false;el('progress').max=prompts.length;el('progress').value=position;
 el('counter').textContent='Scenario '+(position+1)+' of '+prompts.length;el('score').textContent=correct+' correct';
 el('feedback').hidden=true;el('why').textContent='';el('next').hidden=true;
 const [title,key,explanation]=prompts[position];
 el('question').textContent=title;
 el('prompt').textContent='Which '+mode.toUpperCase()+' category is the clearest concern?';
 el('answers').replaceChildren();
 for(let n=0;n<categories.length;n++){
  const i=(n+position*2)%categories.length;
  const b=document.createElement('button');b.type='button';b.textContent=categories[i];
  b.dataset.index=i;b.addEventListener('click',()=>{
   if(locked)return;locked=true;const isRight=i===key;if(isRight)correct++;
   for(const item of el('answers').children){item.classList.toggle('right',Number(item.dataset.index)===key);item.classList.toggle('wrong',item===b&&!isRight);item.setAttribute('aria-disabled','true')}
   el('why').textContent=(isRight?'Correct. ':'Best answer: '+categories[key]+'. ')+explanation;
   el('feedback').hidden=false;el('score').textContent=correct+' correct';el('progress').value=position+1;
   el('next').textContent=position===prompts.length-1?'See results':'Next scenario';el('next').hidden=false;
  });el('answers').append(b);
 }
 if(focus)el('question').focus();
}
el('next').addEventListener('click',()=>{
 if(!locked)return;
 if(++position<checks[mode].prompts.length){render(true);return}
 el('in-play').hidden=true;el('done').hidden=false;
 el('result').textContent=mode.toUpperCase()+': '+correct+' of '+position+' correct';
 el('summary').textContent=mode==='imsafe'?'You checked the pilot. Switch to PAVE to look at the whole flight.':'You checked the whole flight. Switch to IMSAFE to focus on the pilot.';
 el('result').focus();
});
for(const id of Object.keys(checks))el(id).addEventListener('click',()=>setMode(id,true));
el('replay').addEventListener('click',()=>setMode(mode,true));
setMode('imsafe',false);
