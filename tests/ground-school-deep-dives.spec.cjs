const {test,expect}=require('@playwright/test');
test('Learn links all 16 chapters to their matching worked case and five topic groups',async({page})=>{
 await page.goto('/');
 await page.locator('#nav').getByRole('button',{name:'Learn',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Ground school · 16 chapters',exact:true})).toBeVisible();
 await expect(page.getByRole('link',{name:'Explore all 16 worked cases'})).toBeVisible();
 const chapterLinks=page.getByRole('main').locator('a[href^="ground-school-deep-dives.html#chapter-"]');
 await expect(chapterLinks).toHaveCount(16);
 const destinations=await chapterLinks.evaluateAll(ls=>ls.map(a=>a.hash));
 expect(destinations).toEqual(Array.from({length:16},(_,i)=>'#chapter-'+String(i+1).padStart(2,'0')));
 await page.getByText('04 / Sectional charts',{exact:true}).click();
 await chapterLinks.nth(3).click();
 await expect(page).toHaveURL(/#chapter-04$/);
 await expect(page.getByRole('heading',{name:'Ground School Deep Dives'})).toBeVisible();
 const nav=page.getByRole('navigation',{name:'Core topics'});
 for(const name of ['Regulations','Airspace','Weather','Loading & performance','Flight operations'])await expect(nav.getByRole('link',{name,exact:true})).toBeVisible();
 const articles=page.locator('article.case');
 await expect(articles).toHaveCount(16);
 expect(new Set(await articles.evaluateAll(as=>as.map(a=>a.id))).size).toBe(16);
 const chapter=page.locator('#chapter-04');
 await expect(chapter.getByText('248 feet AGL.',{exact:false})).toBeHidden();
 await chapter.getByText('Reveal the reasoning',{exact:true}).click();
 await expect(chapter.getByText('248 feet AGL.',{exact:false})).toBeVisible();
 await chapter.getByRole('link',{name:'Practice this topic'}).click();
 await expect(page.getByRole('heading',{name:'Sectional Chart Field Notes'})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('worked cases and reasoning stay available offline',async({page,context,browserName})=>{
 test.skip(browserName==='webkit','Offline iOS installation requires physical verification');
 await page.goto('/');
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await context.setOffline(true);
 try{
  await page.goto('/ground-school-deep-dives.html#chapter-11');
  const chapter=page.locator('#chapter-11');
  await expect(chapter.getByRole('heading',{name:'Connect the two checklists'})).toBeVisible();
  await chapter.getByText('Reveal the reasoning',{exact:true}).click();
  await expect(chapter.getByText('Lack of sleep is Fatigue',{exact:false})).toBeVisible();
  await chapter.getByRole('link',{name:'Practice this topic'}).click();
  await expect(page.getByRole('heading',{name:'Preflight Decisions'})).toBeVisible();
 }finally{await context.setOffline(false)}
});
