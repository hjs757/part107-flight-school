const {test,expect}=require('@playwright/test');
test('preflight drill teaches all ten categories and does not change study history',async({page})=>{
 await page.goto('/operations-lab.html');
 await page.getByRole('link',{name:'Practice IMSAFE and PAVE with 10 scenarios'}).click();
 await expect(page.getByRole('heading',{name:'Preflight Decisions'})).toBeVisible();
 const photos=page.locator('figure img');
 await expect(photos).toHaveCount(2);
 for(const im of await photos.all()){await im.scrollIntoViewIfNeeded();await expect.poll(()=>im.evaluate(x=>x.naturalWidth)).toBeGreaterThan(400)}
 await page.evaluate(()=>localStorage.setItem('flight107','{"0":{"correct":true}}'));
 const answer=async(name,last=false)=>{
  const answers=page.getByRole('group',{name:await page.locator('#question').innerText()});
  await answers.getByRole('button',{name,exact:true}).click();
  await expect(page.getByRole('status')).toBeVisible();
  await page.getByRole('button',{name:last?'See results':'Next scenario',exact:true}).click();
 };
 for(const [i,name] of ['Illness','Medication','Stress','Alcohol','Fatigue','Emotion'].entries())await answer(name,i===5);
 await expect(page.getByRole('heading',{name:'IMSAFE: 6 of 6 correct'})).toBeFocused();
 await page.getByRole('button',{name:/PAVE · 4 scenarios/}).click();
 for(const [i,name] of ['Pilot','Aircraft','Environment','External pressures'].entries())await answer(name,i===3);
 await expect(page.getByRole('heading',{name:'PAVE: 4 of 4 correct'})).toBeVisible();
 await page.getByRole('button',{name:'Practice again'}).click();
 await page.locator('#answers').getByRole('button',{name:'Aircraft',exact:true}).click();
 await expect(page.getByRole('status')).toContainText('Best answer: Pilot.');
 await page.locator('#next').click();
 await page.getByRole('button',{name:/^IMSAFE ·/}).click();
 await expect(page.locator('#counter')).toHaveText('Scenario 1 of 6');
 expect(await page.evaluate(()=>localStorage.getItem('flight107'))).toBe('{"0":{"correct":true}}');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('both Virginia crops load and reveal independently sourced chart answers',async({page})=>{
 await page.goto('/chart-training.html');
 await page.getByRole('link',{name:'Start the Richmond and Charlottesville chart drills'}).click();
 await expect(page.getByRole('heading',{name:'Sectional Chart Field Notes'})).toBeVisible();
 for(const im of await page.locator('figure img').all())await expect.poll(()=>im.evaluate(x=>x.naturalWidth)).toBe(880);
 await page.getByText('Find 42 over 14. How does this shelf differ?',{exact:true}).click();
 await expect(page.getByText('Its floor is 1,400 feet MSL',{exact:true})).toBeVisible();
 await page.getByText('What does the boxed 31 indicate?',{exact:true}).click();
 await expect(page.getByText('A charted ceiling of 3,100 feet MSL.',{exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('new photo and sectional modules load offline',async({page,context,browserName})=>{
 test.skip(browserName==='webkit','Installed iOS offline behavior requires physical verification');
 await page.goto('/');
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true);
 try{
  await page.goto('/preflight-drill');
  await expect(page.getByRole('heading',{name:'Preflight Decisions'})).toBeVisible();
  await expect.poll(()=>page.locator('figure img').first().evaluate(x=>x.naturalWidth)).toBeGreaterThan(400);
  await page.getByRole('button',{name:'Illness',exact:true}).click();
  await expect(page.getByRole('status')).toContainText('Correct.');
  await page.goto('/sectional-drill');
  await expect(page.getByRole('heading',{name:'Sectional Chart Field Notes'})).toBeVisible();
  await expect.poll(()=>page.locator('figure img').last().evaluate(x=>x.naturalWidth)).toBe(880);
 }finally{await context.setOffline(false)}
});
