const {test,expect}=require('@playwright/test');
test('illustrated drill feedback, three-scene score, replay and study data isolation',async({page})=>{
 await page.goto('/weather-lab.html');
 await page.evaluate(()=>localStorage.setItem('flight107','{"0":{"correct":true}}'));
 await page.getByRole('link',{name:'Start the three-scene drill'}).click();
 await expect(page.getByRole('heading',{name:'Read the Scene'})).toBeVisible();
 await expect(page.getByRole('img',{name:'Sunny coast on a quiet afternoon'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Next scene'})).toBeDisabled();
 await page.getByRole('button',{name:'From the cooler water toward the land'}).click();
 await expect(page.locator('#why')).toContainText('Correct.');
 await expect(page.getByRole('button',{name:'Next scene'})).toBeFocused();
 await page.getByRole('button',{name:'Next scene'}).click();
 await expect(page.getByRole('img',{name:'Stable wind crossing a ridge'})).toBeVisible();
 await page.getByRole('button',{name:'A, the upwind slope'}).click();
 await expect(page.locator('#why')).toContainText('Not quite.');
 await expect(page.getByRole('button',{name:'Correct: B, the downwind slope'})).toBeDisabled();
 await page.getByRole('button',{name:'Next scene'}).click();
 await expect(page.getByRole('img',{name:'A low field just before sunrise'})).toBeVisible();
 await page.getByRole('button',{name:'Nighttime cooling brought moist air near the ground to saturation'}).click();
 await page.getByRole('button',{name:'See results'}).click();
 await expect(page.getByRole('heading',{name:'2 of 3 correct'})).toBeFocused();
 await page.getByRole('button',{name:'Play again'}).click();
 await expect(page.locator('#score')).toHaveText('0 correct');
 await expect(page.locator('#round')).toHaveText('Scene 1 of 3');
 await expect(page.locator('#feedback')).toBeHidden();
 expect(await page.evaluate(()=>localStorage.getItem('flight107'))).toBe('{"0":{"correct":true}}');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(await page.evaluate(()=>window.innerWidth));
});

test('the illustrated drill and its answer feedback work offline after install',async({page,context,browserName})=>{
 test.skip(browserName==='webkit','Installed iOS PWA offline behavior requires physical-device verification');
 await page.goto('/');
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true);
 try{
  await page.goto('/weather-field-drill.html');
  await expect(page.getByRole('img',{name:'Sunny coast on a quiet afternoon'})).toBeVisible();
  await page.getByRole('button',{name:'From the cooler water toward the land'}).click();
  await expect(page.locator('#why')).toContainText('Correct.');
 }finally{await context.setOffline(false)}
});
