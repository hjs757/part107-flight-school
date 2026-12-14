'use strict';
(() => {
 const scenes=[
  {art:'sea-art',question:'Which way does the daytime sea breeze blow at the surface?',choices:['From the warm land toward the water','From the cooler water toward the land','Parallel to the shoreline'],correct:1,why:'Land heats faster. Warm air rises over land and cooler air moves in from the water near the surface. The onshore breeze is the low-level part of that circulation.',source:'https://forecast.weather.gov/glossary.php?word=Sea+Breeze'},
  {art:'ridge-art',question:'Which side is more likely to have low-level rotor turbulence in this mountain-wave setup?',choices:['A, the upwind slope','Both slopes equally','B, the downwind slope'],correct:2,why:'B is on the lee side. When stable air with strong cross-ridge wind sets up a mountain wave, a turbulent rotor can form at low levels in its lee. The absence of a visible rotor cloud does not rule it out.',source:'https://www.weather.gov/source/zhu/ZHU_Training_Page/turbulence_stuff/turbulence/turbulence.htm'},
  {art:'fog-art',question:'Which process best explains the fog in this scene?',choices:['Nighttime cooling brought moist air near the ground to saturation','Warm, moist air moved over cold ocean water','Surface heating at sunrise produced a thunderstorm'],correct:0,why:'This setup favors radiation fog. In clear, light-wind conditions, the ground loses heat overnight and cools nearby moist air. When that air reaches its dew point, a shallow layer of fog can form.',source:'https://www.weather.gov/safety/fog-radiation'}
 ];
 const el=id=>document.getElementById(id);
 let round=0,score=0,answered=false;
 function show(focus){
  const scene=scenes[round];
  answered=false;
  el('playing').hidden=!scene;
  el('done').hidden=!!scene;
  el('meter').value=round;
  el('score').textContent=score+' correct';
  if(!scene){
   el('round').textContent='Drill complete';
   el('result').textContent=score+' of '+scenes.length+' correct';
   el('result').focus();
   return;
  }
  for(const item of scenes)el(item.art).hidden=item!==scene;
  el('round').textContent='Scene '+(round+1)+' of '+scenes.length;
  el('question').textContent=scene.question;
  el('feedback').hidden=true;
  el('next').disabled=true;
  el('next').textContent=round===scenes.length-1?'See results':'Next scene';
  const choices=el('choices');
  choices.replaceChildren();
  for(const [i,text] of scene.choices.entries()){
   const button=document.createElement('button');
   button.type='button';button.textContent=text;
   button.onclick=()=>{
    if(answered)return;
    answered=true;
    const correct=i===scene.correct;
    score+=Number(correct);
    Array.from(choices.children).forEach((choice,j)=>{
     choice.disabled=true;
     if(j===scene.correct){choice.classList.add('correct');choice.textContent='Correct: '+scene.choices[j]}
     else if(j===i){choice.classList.add('picked-wrong');choice.textContent='Your answer: '+text}
    });
    el('meter').value=round+1;
    el('score').textContent=score+' correct';
    el('why').textContent=(correct?'Correct. ':'Not quite. ')+scene.why;
    el('source').href=scene.source;
    el('feedback').hidden=false;
    el('next').disabled=false;
    el('next').focus();
   };
   choices.append(button);
  }
  if(focus)el('question').focus();
 }
 el('next').onclick=()=>{if(answered){round++;show(true)}};
 el('replay').onclick=()=>{round=0;score=0;show(true)};
 show(false);
})();
