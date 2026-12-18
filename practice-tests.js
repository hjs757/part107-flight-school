'use strict';
// Scoped to the fixed study forms. The curated/timed curriculum and its review signatures stay unchanged.
const PRACTICE_EDITS={
  "REG-REC-001": {
    "rationales": [
      "Under §107.65, an applicable initial or recurrent qualification must have been completed within the preceding 24 calendar months. This is a recency rule, not an expiration date for the certificate.",
      "The ordinary recency rule is not annual.",
      "36 calendar months exceeds the ordinary recency window."
    ],
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://www.ecfr.gov/current/title-14/section-107.65",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  },
  "AIR-SHELF-001": {
    "stem": "Refer to the Norfolk sectional excerpt. What is the lower limit of the Class C shelf labeled over the Chesapeake Bay, north of Norfolk International?",
    "choices": [
      "1,200 ft MSL",
      "1,200 ft AGL",
      "4,000 ft MSL"
    ],
    "rationales": [
      "The chart shows 40 over 12. The lower number is the shelf floor in hundreds of feet MSL.",
      "The chart numbers here use MSL, not height above the local ground or water.",
      "4,000 ft MSL is the upper limit, not the floor."
    ],
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=16",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=16",
      "scope": "Updated wording, answer and rationale; independent review pending"
    },
    "exhibit": "norfolk-north"
  },
  "WX-CEIL-001": {
    "stem": "A METAR includes SCT005 BKN012 OVC030. What ceiling is reported above the reporting airport?",
    "choices": [
      "1,200 ft",
      "500 ft",
      "3,000 ft"
    ],
    "rationales": [
      "BKN012 is the lowest broken or overcast layer, giving a ceiling 1,200 feet above the reporting airport.",
      "SCT005 reports scattered clouds; a scattered layer does not set the ceiling.",
      "OVC030 is an overcast layer, but BKN012 is already the lower qualifying layer."
    ],
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://aviationweather.gov/help/data/",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  },
  "OPS-LOST-001": {
    "rationales": [
      "Check the aircraft manufacturer’s lost-link behavior. FAA preflight guidance calls for verifying the control links and considering foreseeable contingencies; the correct response depends on the aircraft, its setup and the site.",
      "A return path cannot be assumed from the outbound track.",
      "A programmed altitude never substitutes for airspace authorization."
    ],
    "source": "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_107-2A.pdf#page=20",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_107-2A.pdf#page=20",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  },
  "AIR-SYM-003": {
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=17"
  },
  "AIR-SHELF-002": {
    "stem": "Refer to the Norfolk sectional excerpt. In the Class C shelf sector labeled 40/20 near Willoughby Spit, assume terrain is 30 ft MSL and you fly 350 ft AGL. Consider only that shelf. Where are you relative to its floor?",
    "choices": [
      "Below the shelf; the aircraft is at 380 ft MSL",
      "At the shelf floor; the aircraft is at 2,000 ft MSL",
      "In the shelf; its floor is 200 ft MSL"
    ],
    "rationales": [
      "30 + 350 = 380 ft MSL. The lower chart number 20 means 2,000 ft MSL, so the stated flight is below this shelf. Other airspace and restrictions are not evaluated.",
      "2,000 ft MSL is the charted floor, not the aircraft altitude in this scenario.",
      "Charted shelf numbers are in hundreds of feet MSL. The 20 marks 2,000 feet."
    ],
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=16",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=16",
      "scope": "Updated wording, answer and rationale; independent review pending"
    },
    "exhibit": "norfolk-spit"
  },
  "AIR-OBS-001": {
    "stem": "Refer to the Norfolk sectional excerpt. Just west of the Buckroe Beach shoreline, locate the obstacle marked 524 (516). How high is the top above the ground at that obstacle?",
    "choices": [
      "516 ft",
      "524 ft",
      "8 ft"
    ],
    "rationales": [
      "516 feet is the parenthetical height above ground at the obstacle.",
      "524 feet is the top elevation above mean sea level.",
      "Subtracting gives an implied base elevation of 8 feet MSL, not the obstacle height."
    ],
    "source": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=11",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://aeronav.faa.gov/user_guide/cug-complete_20260709.pdf#page=11",
      "scope": "Updated wording, answer and rationale; independent review pending"
    },
    "exhibit": "norfolk-buckroe"
  },
  "OPS-TOWER-001": {
    "rationales": [
      "Use the current Chart Supplement and NOTAMs to check the tower schedule and applicable advisory frequency, and verify the effective airspace designation for the actual time. Don’t assume every part-time tower leaves the same class of airspace.",
      "The daytime tower frequency alone does not establish the off-hours airspace or applicable frequency.",
      "The sectional airport color by itself does not establish effective hours."
    ],
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://www.faa.gov/air_traffic/publications/aim_html/chap4_section_1.html",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  },
  "OPS-ABORT-001": {
    "rationales": [
      "If the alternate is safe and viable, use the contingency rather than forcing a recovery into the new hazard. The FAA discusses having a safe emergency landing area as a mitigation.",
      "A planned site does not remain acceptable after it becomes unsafe.",
      "Waiting for the failsafe can consume the power margin you already have for the viable alternate."
    ],
    "source": "https://www.faa.gov/sites/faa.gov/files/2021-08/OOP_Final%20Rule.pdf#page=35",
    "sourceReview": {
      "date": "2026-12-18",
      "state": "targeted-editorial-check",
      "reference": "https://www.faa.gov/sites/faa.gov/files/2021-08/OOP_Final%20Rule.pdf#page=35",
      "scope": "Updated wording, answer and rationale; independent review pending"
    }
  }
};

(() => {
 const FORM_IDS=['a','b','c'];
 // Every listed item has already had its answer and explanation checked against its linked source.
 // These forms are fixed, original practice sets, not replicas of official exam forms.
 const ITEM_IDS=[
  ['REG-ALT-001','REG-REPORT-001','REG-CERT-001','REG-VIS-001','REG-NIGHT-001','REG-RID-001','REG-REG-001','REG-OOP-001','AIR-AUTH-001','AIR-CLASS-001','AIR-SHELF-001','AIR-ALT-001','AIR-MEF-001','AIR-TFR-001','AIR-SYM-001','WX-CLOUD-001','WX-WIND-001','PER-MASS-001','OPS-YIELD-001','OPS-PIC-001','OPS-INSPECT-001','OPS-VO-001','OPS-FATIGUE-001','OPS-CTAF-001','OPS-PREFLIGHT-001'],
  ['REG-SPEED-001','REG-REC-001','REG-HAZ-001','REG-RID-002','REG-REG-002','REG-OOP-002','REG-VEH-001','REG-NIGHT-002','AIR-SYM-002','AIR-SYM-003','AIR-SHELF-002','AIR-E-001','AIR-E-002','AIR-GRID-001','AIR-GRID-002','WX-HORIZ-001','WX-CEIL-001','PER-CG-001','OPS-EMERG-001','OPS-PAVE-001','OPS-LOST-001','OPS-RADIO-001','OPS-TOWER-001','OPS-PATTERN-001','OPS-IMSAFE-001'],
  ['REG-OOP-003','REG-SUP-001','REG-MOVE-001','REG-MULTI-001','REG-NIGHT-003','REG-REPORT-002','REG-EMERG-001','REG-DROP-001','AIR-AUTH-002','AIR-AUTH-003','AIR-MEF-002','AIR-OBS-001','AIR-SUA-001','AIR-TFR-002','AIR-CS-001','WX-TAF-001','WX-DA-001','PER-RESERVE-001','OPS-RADIO-002','OPS-AIRPORT-001','OPS-VO-002','OPS-VLOS-001','OPS-PAYLOAD-001','OPS-CRM-001','OPS-ABORT-001']
 ];
 const EXHIBITS=Object.freeze({
  'norfolk-north':{alt:'Norfolk chart excerpt. Norfolk Class C is labeled above a magenta boundary. In the bay sector the numeral 40 is stacked above 12.',caption:'Norfolk inset: Chesapeake Bay shelf'},
  'norfolk-spit':{alt:'Norfolk chart excerpt near Willoughby Spit and Chamberlin Hotel. A magenta shelf label shows 40 stacked above 20.',caption:'Norfolk inset: Willoughby Spit shelf'},
  'norfolk-buckroe':{alt:'Norfolk chart excerpt with Buckroe Beach shoreline. Just inland an obstacle symbol is labeled 524 with 516 in parentheses.',caption:'Norfolk inset: obstacle near Buckroe Beach'}
 });
 const exhibitKnown=id=>typeof id==='string'&&Object.prototype.hasOwnProperty.call(EXHIBITS,id);
 const ITEMS=new Map(curriculumV4.map(q=>[q.id,{...q,...PRACTICE_EDITS[q.id]}]));
 const el=id=>document.getElementById(id);
 const key=id=>'flight107-untimed-form-'+id;
 const title=id=>'Practice Test '+id.toUpperCase();
 const naturalDate=new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short'});
 const count=record=>record.answers.filter(a=>a!==null).length;
 const score=record=>record.questions.reduce((n,q,i)=>n+Number(q.correct===record.answers[i]),0);
 let active=null,record=null;
 function block(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e}
 function btn(label,action,cls){const b=block('button',label,cls);b.type='button';b.onclick=action;return b}
 function snapshot(id){
  const ids=ITEM_IDS[FORM_IDS.indexOf(id)];
  return ids.map((_,i)=>{
   const q=ITEMS.get(ids[(i*9)%ids.length]);
   if(!q?.sourceReview||q.choices.length!==3||q.rationales.length!==3)throw Error('Question set unavailable');
   // Randomize choices once for each new attempt. The saved snapshot, never
   // this function, determines displayed choices and scoring on resume.
   const order=[0,1,2];
   for(let j=order.length-1;j>0;j--){
    const k=Math.floor(Math.random()*(j+1));
    [order[j],order[k]]=[order[k],order[j]];
   }
   return {id:q.id,topic:q.topic,stem:q.stem,choices:order.map(j=>q.choices[j]),correct:order.indexOf(q.correct),why:q.rationales[q.correct],source:q.source,...(exhibitKnown(q.exhibit)?{exhibit:q.exhibit}:{})};
  });
 }
 function valid(q){
  return q&&typeof q.id==='string'&&typeof q.topic==='string'&&typeof q.stem==='string'&&Array.isArray(q.choices)&&q.choices.length===3&&q.choices.every(c=>typeof c==='string')&&
   Number.isInteger(q.correct)&&q.correct>=0&&q.correct<3&&typeof q.why==='string'&&typeof q.source==='string'&&/^https:\/\//.test(q.source);
 }
 function read(id){
  const json=localStorage.getItem(key(id));if(json===null)return null;
  const x=JSON.parse(json);
  if(x?.v!==1||!Array.isArray(x.questions)||x.questions.length!==25||!x.questions.every(valid)||
    !Array.isArray(x.answers)||x.answers.length!==x.questions.length||!x.answers.every(a=>a===null||Number.isInteger(a)&&a>=0&&a<3)||
    !Number.isInteger(x.at)||x.at<0||x.at>=x.questions.length||!Number.isSafeInteger(x.rev)||x.rev<1||
    !Number.isFinite(x.updated)||Math.abs(x.updated)>8.64e15||typeof x.finished!=='boolean')throw Error('Unreadable saved progress');
  return x;
 }
 function save(id,current,next){
  try{
   const latest=read(id);
   if((latest?.rev??0)!==(current?.rev??0)){
    notice('This test changed in another tab. Reopen it from the library to continue without overwriting newer answers.');
    return null;
   }
   const saved={...next,v:1,rev:(latest?.rev??0)+1,updated:Date.now()};
   localStorage.setItem(key(id),JSON.stringify(saved));
   return saved;
  }catch{
   notice('Couldn’t save on this device. Your previously saved answers were not changed. Check that browser storage is available.');
   return null;
  }
 }
 function notice(message){el('status').textContent=message}
 function visibility(view){
  for(const id of ['library','attempt','results'])el(id).hidden=id!==view;
  el('confirm-submit').hidden=true;el('confirm-retake').hidden=true;
 }
 function showLibrary(focus=false){
  visibility('library');active=null;record=null;
  const shelf=el('shelf');shelf.replaceChildren();
  for(const id of FORM_IDS){
   const card=block('section',undefined,'tile');card.setAttribute('aria-label',title(id));
   card.append(block('small','25 QUESTIONS · NO TIMER','eyebrow'),block('h2',title(id)));
   try{
    const data=read(id);
    const state=!data?'Ready to start':data.finished?score(data)+' / 25 correct · Completed':count(data)+' / 25 answered · Resume question '+(data.at+1);
    card.append(block('p',state,'muted'));
    if(data)card.append(block('small','Saved '+naturalDate.format(data.updated),'muted'));
    card.append(btn(!data?'Start Test '+id.toUpperCase():data.finished?'Review Test '+id.toUpperCase():'Resume Test '+id.toUpperCase(),()=>open(id),'primary'));
   }catch{card.append(block('p','Saved progress could not be opened. It has not been overwritten.','status'))}
   shelf.append(card);
  }
  if(focus)el('library-title').focus();
 }
 function open(id,replace=false){
  try{
   const existing=read(id);
   if(replace&&active===id&&existing?.rev!==record?.rev){notice('This test changed in another tab. Reopen it from the library before starting over.');return}
   const resolved=existing&&!replace?existing:save(id,existing,{questions:snapshot(id),answers:Array(25).fill(null),at:0,finished:false});
   if(!resolved)return;
   active=id;record=resolved;
   if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);
   notice('');
   if(record.finished)showResults();else showQuestion(true);
  }catch{notice('This test could not be opened. Existing answers have not been overwritten.')}
 }
 function leave(){
  history.replaceState(null,'',location.pathname+location.search);
  notice('');showLibrary(true);
 }
 function change(patch,focus=false){
  const saved=save(active,record,{...record,...patch});
  if(!saved)return;
  record=saved;notice('');
  if(record.finished)showResults();else showQuestion(focus);
 }
 function exhibit(q){
  if(!exhibitKnown(q.exhibit))return null;
  const data=EXHIBITS[q.exhibit];
  const fig=block('figure',undefined,'exam-exhibit'),a=block('a'),img=block('img');
  img.src='assets/charts/exam-'+q.exhibit+'.png';img.alt=data.alt;
  a.href=img.src;a.target='_blank';a.rel='noopener noreferrer';
  a.setAttribute('aria-label','Open larger '+data.caption);a.append(img);
  fig.append(a,block('figcaption',data.caption+' · FAA Washington Sectional, Oct 29, 2026. Study only, not for navigation.'));
  return fig;
 }
 function showQuestion(focus){
  visibility('attempt');
  const {at,answers,questions}=record,q=questions[at];
  el('test-title').textContent=title(active);
  el('counter').textContent='Question '+(at+1)+' of '+questions.length+' · '+count(record)+' answered · '+q.topic;
  el('progress').value=count(record);el('stem').textContent=q.stem;
  const exhibitView=el('exhibit'),figure=exhibit(q);exhibitView.replaceChildren(...(figure?[figure]:[]));
  const choices=el('choices');choices.replaceChildren();
  q.choices.forEach((text,i)=>{
   const b=btn(text,()=>{
    const edited=[...record.answers];edited[at]=i;change({answers:edited});
    choices.children[i]?.focus();
   });
   b.setAttribute('aria-pressed',String(answers[at]===i));choices.append(b);
  });
  el('prev').disabled=at===0;el('next').disabled=at===questions.length-1;
  const jump=el('jump');jump.replaceChildren();
  questions.forEach((_,i)=>{
   const answered=answers[i]!==null;
   const b=btn(String(i+1),()=>change({at:i},true));
   b.setAttribute('aria-label','Question '+(i+1)+(answered?', answered':', unanswered'));
   b.dataset.answered=String(answered);
   if(i===at)b.setAttribute('aria-current','step');
   jump.append(b);
  });
  if(focus)el('stem').focus();
 }
 function showResults(){
  visibility('results');
  el('result-title').textContent=title(active)+': '+score(record)+' of '+record.questions.length+' correct';
  el('result-note').textContent=(record.questions.length-count(record))+' unanswered. Open any question to review its explanation and source.';
  const review=el('review');review.replaceChildren();
  record.questions.forEach((q,i)=>{
   const li=block('li'),d=block('details'),a=record.answers[i],summary=block('summary',(a===q.correct?'Correct':a===null?'Unanswered':'Missed')+' · '+q.stem);
   const link=block('a','Source reference');link.href=q.source;link.target='_blank';link.rel='noopener noreferrer';
   d.append(summary);const figure=exhibit(q);if(figure)d.append(figure);
   d.append(block('p','Your answer: '+(a===null?'Unanswered':q.choices[a])),block('p','Correct answer: '+q.choices[q.correct]),block('p',q.why),link);li.append(d);review.append(li);
  });
  el('result-title').focus();
 }
 el('pause').onclick=leave;el('return').onclick=leave;
 el('prev').onclick=()=>{if(record.at>0)change({at:record.at-1},true)};
 el('next').onclick=()=>{if(record.at<record.questions.length-1)change({at:record.at+1},true)};
 el('finish').onclick=()=>{
  const remaining=record.questions.length-count(record);
  el('submit-summary').textContent=remaining?remaining+' unanswered. They’ll count as incorrect if you submit now.':'All 25 questions answered. Submit when you’re ready.';
  el('confirm-submit').hidden=false;el('cancel-submit').focus();
 };
 el('cancel-submit').onclick=()=>{el('confirm-submit').hidden=true;el('finish').focus()};
 el('submit-now').onclick=()=>change({finished:true});
 el('retake').onclick=()=>{el('confirm-retake').hidden=false;el('cancel-retake').focus()};
 el('cancel-retake').onclick=()=>{el('confirm-retake').hidden=true;el('retake').focus()};
 el('retake-now').onclick=()=>open(active,true);
 window.addEventListener('storage',e=>{
  if(!e.key||!e.key.startsWith('flight107-untimed-form-'))return;
  if(!active)showLibrary();
  else if(e.key===key(active))notice('This test changed in another tab. Reopen it from the library for the latest saved answers.');
 });
 showLibrary();
 const id=location.hash.slice(1);
 if(FORM_IDS.includes(id)){
  try{if(read(id))open(id)}catch{notice('Saved progress could not be opened. It has not been overwritten.')}
 }
})();
