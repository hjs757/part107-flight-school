const {test,expect}=require('@playwright/test');
const keys=['a','b','c'].map(id=>'flight107-untimed-form-'+id);
test('three unique forms resume independently eight days later without altering timed exam state',async({page,context})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Exam',exact:true}).click();
 await page.getByRole('link',{name:'Open practice tests'}).click();
 await page.evaluate(()=>{localStorage.setItem('flight107','{"0":{"correct":true}}');localStorage.setItem('flight107-active-exam-v1','timed exam marker')});
 await page.getByRole('button',{name:'Start Test A'}).click();
 const firstA=await page.locator('#stem').textContent();
 await page.locator('#choices button').nth(1).click();
 await page.getByRole('button',{name:'Next question'}).click();
 const secondA=await page.locator('#stem').textContent();
 await page.getByRole('button',{name:'Save & return to library'}).click();
 await page.getByRole('button',{name:'Start Test B'}).click();
 expect(await page.locator('#stem').textContent()).not.toBe(firstA);
 await page.locator('#choices button').nth(2).click();
 await page.getByRole('button',{name:'Save & return to library'}).click();
 await page.getByRole('button',{name:'Start Test C'}).click();
 await page.getByRole('button',{name:'Save & return to library'}).click();
 const sets=await page.evaluate(keys=>keys.map(k=>JSON.parse(localStorage.getItem(k)).questions),keys);
 expect(new Set(sets.flat().map(q=>q.id)).size).toBe(75);
 for(const questions of sets)expect(new Set(questions.map(q=>q.topic)).size).toBe(5);
 await page.close();
 const later=await context.newPage();
 await later.clock.setFixedTime(new Date(Date.now()+8*24*60*60*1000));
 await later.goto('/practice-tests.html');
 await later.getByRole('button',{name:'Resume Test A'}).click();
 await expect(later.locator('#stem')).toHaveText(secondA);
 await expect(later.locator('#counter')).toContainText('Question 2 of 25 · 1 answered');
 await later.getByRole('button',{name:'Previous',exact:true}).click();
 await expect(later.locator('#choices button').nth(1)).toHaveAttribute('aria-pressed','true');
 await later.reload();
 await expect(later.locator('#test-title')).toHaveText('Practice Test A');
 await expect(later.locator('#choices button').nth(1)).toHaveAttribute('aria-pressed','true');
 await later.getByRole('button',{name:'Save & return to library'}).click();
 await later.getByRole('button',{name:'Resume Test B'}).click();
 await expect(later.locator('#choices button').nth(2)).toHaveAttribute('aria-pressed','true');
 expect(await later.evaluate(()=>localStorage.getItem('flight107'))).toBe('{"0":{"correct":true}}');
 expect(await later.evaluate(()=>localStorage.getItem('flight107-active-exam-v1'))).toBe('timed exam marker');
 expect(await later.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(await later.evaluate(()=>window.innerWidth));
});
test('submission and retake require confirmation and leave the other test intact',async({page})=>{
 await page.goto('/practice-tests.html');
 await page.getByRole('button',{name:'Start Test B'}).click();
 await page.locator('#choices button').first().click();
 await page.getByRole('button',{name:'Save & return to library'}).click();
 await page.getByRole('button',{name:'Start Test A'}).click();
 await page.getByRole('button',{name:'Submit test',exact:true}).click();
 await expect(page.locator('#submit-summary')).toContainText('25 unanswered');
 await page.getByRole('button',{name:'Keep working'}).click();
 await expect(page.locator('#confirm-submit')).toBeHidden();
 await page.getByRole('button',{name:'Submit test',exact:true}).click();
 await page.getByRole('button',{name:'Submit and see results'}).click();
 await expect(page.getByRole('heading',{name:'Practice Test A: 0 of 25 correct'})).toBeVisible();
 await expect(page.locator('#review details')).toHaveCount(25);
 await page.getByRole('button',{name:'Start a fresh attempt'}).click();
 await page.getByRole('button',{name:'Keep this result'}).click();
 await expect(page.getByRole('heading',{name:'Practice Test A: 0 of 25 correct'})).toBeVisible();
 await page.getByRole('button',{name:'Start a fresh attempt'}).click();
 await page.getByRole('button',{name:'Start fresh',exact:true}).click();
 await expect(page.locator('#counter')).toContainText('0 answered');
 await page.getByRole('button',{name:'Save & return to library'}).click();
 await page.getByRole('button',{name:'Resume Test B'}).click();
 await expect(page.locator('#choices button').first()).toHaveAttribute('aria-pressed','true');
});
test('an older tab cannot overwrite a newer answer on the same test',async({page,context})=>{
 await page.goto('/practice-tests.html');
 await page.getByRole('button',{name:'Start Test A'}).click();
 const stale=await context.newPage();
 await stale.goto('/practice-tests.html#a');
 await page.locator('#choices button').nth(0).click();
 await stale.locator('#choices button').nth(1).click();
 await expect(stale.locator('#status')).toContainText('changed in another tab');
 await stale.reload();
 await expect(stale.locator('#choices button').nth(0)).toHaveAttribute('aria-pressed','true');
});
test('the installed test library resumes while offline',async({page,context,browserName})=>{
 test.skip(browserName==='webkit','Installed iOS PWA offline behavior requires physical-device verification');
 await page.goto('/');
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.goto('/practice-tests.html');
 await page.getByRole('button',{name:'Start Test C'}).click();
 await page.locator('#choices button').nth(0).click();
 await context.setOffline(true);
 try{
  await page.reload();
  await expect(page.locator('#test-title')).toHaveText('Practice Test C');
  // Some static hosts redirect the .html URL to this clean path.
  await page.goto('/practice-tests#c');
  await expect(page.locator('#test-title')).toHaveText('Practice Test C');
  await expect(page.locator('#choices button').first()).toHaveAttribute('aria-pressed','true');
  await page.getByRole('button',{name:'Next question'}).click();
  await page.goto('/weather-field-drill');
  await expect(page.getByRole('heading',{name:'Read the Scene',exact:true})).toBeVisible();
  await page.locator('#choices button').first().click();
  await expect(page.locator('#feedback')).toBeVisible();
  await page.goto('/practice-tests#c');
  await expect(page.locator('#counter')).toContainText('Question 2 of 25');
 }finally{await context.setOffline(false)}
});

test('choice shuffle keeps the keyed text and existing attempts stable, and changes only on retake',async({page})=>{
 await page.addInitScript(()=>{
  let seed=0x863302;
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 });
 await page.goto('/practice-tests.html');
 const key=keys[0];
 const snapshot=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 // Seed a legacy attempt first (the old A B C rotation).
 await page.getByRole('button',{name:'Start Test A'}).click();
 const started=await snapshot();
 const originals=await page.evaluate(()=>Object.fromEntries(curriculumV4.map(q=>[q.id,{...q,...PRACTICE_EDITS[q.id]}])));
 const legacy=started.questions.map((q,i)=>{
  const source=originals[q.id],shift=(i*2)%3;
  return {...q,choices:source.choices.map((_,j)=>source.choices[(j+shift)%3]),correct:(source.correct-shift+3)%3};
 });
 await page.evaluate(({key,started,legacy})=>{
  started.questions=legacy;
  started.answers[0]=legacy[0].correct;started.at=1;started.rev+=5;
  localStorage.setItem(key,JSON.stringify(started));
 },{key,started,legacy});
 await page.reload();
 const resumed=await snapshot();
 expect(resumed.questions).toEqual(legacy);
 await expect(page.locator('#counter')).toContainText('Question 2 of 25 · 1 answered');
 await page.getByRole('button',{name:'Submit test',exact:true}).click();
 await page.getByRole('button',{name:'Submit and see results'}).click();
 await expect(page.getByRole('heading',{name:'Practice Test A: 1 of 25 correct'})).toBeVisible();
 await page.getByRole('button',{name:'Start a fresh attempt'}).click();
 await page.getByRole('button',{name:'Start fresh',exact:true}).click();
 const updated=await snapshot();
 expect(updated.questions.map(q=>q.id)).toEqual(legacy.map(q=>q.id));
 expect(updated.questions.map(q=>q.correct)).not.toEqual(legacy.map(q=>q.correct));
 expect(new Set(updated.questions.map(q=>q.correct)).size).toBe(3);
 for(const q of updated.questions){
  expect(q.choices[q.correct]).toBe(originals[q.id].choices[originals[q.id].correct]);
  expect([...q.choices].sort()).toEqual([...originals[q.id].choices].sort());
 }
 await page.reload();
 expect((await snapshot()).questions).toEqual(updated.questions);
});

test('each form carries a dated chart exhibit that stays with the saved question',async({page})=>{
 await page.goto('/practice-tests.html');
 for(const [i,id] of ['A','B','C'].entries()){
  await page.getByRole('button',{name:'Start Test '+id}).click();
  const data=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),keys[i]);
  const chartAt=data.questions.findIndex(q=>Boolean(q.exhibit));
  await page.locator("#jump-menu summary").click();
  expect(chartAt).toBeGreaterThanOrEqual(0);
  await page.getByRole('button',{name:'Question '+(chartAt+1)+', unanswered',exact:true}).click();
  await expect(page.locator('#exhibit img')).toBeVisible();
  await expect(page.locator('#exhibit figcaption')).toContainText('Study only, not for navigation');
  await expect.poll(()=>page.locator('#exhibit img').evaluate(img=>img.naturalWidth)).toBeGreaterThan(0);
  await page.reload();
  await expect(page.locator('#exhibit img')).toBeVisible();
  await page.getByRole('button',{name:'Save & return to library'}).click();
 }
});

 test('fixed-form edits do not mutate the review-ledger curriculum',async({page})=>{
 await page.goto('/practice-tests.html');
 const state=await page.evaluate(()=>({base:curriculumV4.find(q=>q.id==='AIR-SHELF-001'),overlay:PRACTICE_EDITS['AIR-SHELF-001']}));
 expect(state.base.stem).toContain('fictional Class B');
 expect(state.base.exhibit).toBeUndefined();
 expect(state.overlay.exhibit).toBe('norfolk-north');
 });
