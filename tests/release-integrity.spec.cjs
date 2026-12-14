const {test,expect}=require('@playwright/test');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pages=['index.html','regulations-lab.html','airspace-lab.html','weather-lab.html','weather-field-drill.html','practice-tests.html','preflight-drill.html','sectional-drill.html','ground-school-deep-dives.html','performance-lab.html','operations-lab.html','chart-training.html','calculation-lab.html','illustrated-lessons.html'];
test('release cache inventory contains existing unique assets and every academy',()=>{
 const sw=read('sw.js'),m=sw.match(/const FILES=(\[[^\n]+\]);/);
 expect(m).not.toBeNull();
 const files=JSON.parse(m[1].replaceAll("'",'"'));
 expect(new Set(files).size).toBe(files.length);
 for(const file of files)expect(fs.existsSync(path.resolve(root,file)),file).toBe(true);
 for(const page of pages)expect(files).toContain('./'+page);
 const manifest=JSON.parse(read('manifest.json'));
 for(const icon of manifest.icons||[])expect(fs.existsSync(path.resolve(root,icon.src)),icon.src).toBe(true);
});
test('academy pages load with no missing same-origin resources or uncaught errors',async({page})=>{
 const failures=[],errors=[];
 page.on('response',r=>{if(r.status()>=400&&new URL(r.url()).origin===new URL(page.url()).origin)failures.push(r.status()+' '+r.url())});
 page.on('pageerror',e=>errors.push(e.message));
 for(const file of pages){await page.goto('/'+file);await expect(page.locator('h1').first()).toBeVisible();await expect(page.locator('html')).toHaveAttribute('lang','en');}
 expect(failures).toEqual([]);expect(errors).toEqual([]);
});
test('all local academy links and referenced images resolve to repository files',()=>{
 for(const file of pages){const html=read(file);for(const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){const url=match[1];if(/^(?:https?:|#|data:|mailto:|javascript:|tel:|\/\/)/i.test(url))continue;const dest=url.split(/[?#]/)[0];if(!dest||dest.startsWith('/'))continue;expect(fs.existsSync(path.resolve(root,path.dirname(file),dest)),file+' → '+url).toBe(true);}}
});

test('read-only academy visits preserve existing study data byte for byte',async({page})=>{
 await page.goto('/');
 const seeded={'flight107':JSON.stringify({0:{correct:true}}),'flight107-bookmarks':'[0]','flight107-exams':JSON.stringify([{time:'2026-12-01T12:00:00Z',n:48,total:60}]),'flight107-lessons':'[0]'};
 await page.evaluate(data=>{for(const [key,value] of Object.entries(data))localStorage.setItem(key,value)},seeded);
 for(const file of pages.slice(1).filter(file=>!['weather-field-drill.html','practice-tests.html'].includes(file))){
  await page.goto('/'+file);
  await expect(page.locator('h1').first()).toBeVisible();
  expect(await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(seeded))).toEqual(seeded);
 }
 await page.goto('/');
 expect(await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(seeded))).toEqual(seeded);
});
test('all academy navigation links have accessible names',async({page})=>{
 for(const file of pages.slice(1).filter(file=>!['weather-field-drill.html','practice-tests.html','preflight-drill.html','sectional-drill.html','ground-school-deep-dives.html'].includes(file))){
  await page.goto('/'+file);
  const nav=page.getByRole('navigation',{name:'Academy navigation'});
  await expect(nav).toHaveCount(1);
  const summary=nav.locator('summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(nav.locator('details')).toHaveAttribute('open','');
  const links=nav.getByRole('link');
  await expect(links).toHaveCount(8);
  for(const link of await links.all())await expect(link).toHaveAccessibleName(/\S/);
  await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
 }
});

test('updated offline Regulations Academy replaces an old app cache without clearing study data',async({page,context,browserName})=>{
 test.skip(browserName==='webkit','Installed iOS PWA offline updates require physical-device verification');
 const worker=read('sw.js');
 const version=worker.match(/const C='([^']+)'/)[1];
 const oldVersion='flight107-v40-review29';
 expect(version).not.toBe(oldVersion);
 // Seed the prior cache before visiting the app and installing the new worker.
 await page.goto('/manifest.json');
 await page.evaluate(async old=>{
  const cache=await caches.open(old);
  await cache.put('/regulations-lab.html',new Response('Old Regulations Academy'));
  localStorage.setItem('flight107-bookmarks','[0]');
 },oldVersion);
 await page.goto('/');
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const cacheState=await page.evaluate(async({version,oldVersion})=>{
  const names=await caches.keys();
  const saved=await caches.match('/regulations-lab.html',{cacheName:version});
  return {priorCache:names.includes(oldVersion),html:await saved?.text()};
 },{version,oldVersion});
 expect(cacheState.priorCache).toBe(false);
 expect(cacheState.html).toContain('/part-107/subpart-A/section-107.1');
 await context.setOffline(true);
 try{
  await page.goto('/regulations-lab.html');
  await expect(page.getByRole('heading',{name:'Know the rules. Apply them.'})).toBeVisible();
  await expect(page.getByRole('link',{name:'§107.1',exact:true})).toHaveAttribute('href',/\/part-107\/subpart-A\/section-107\.1$/);
  expect(await page.evaluate(()=>localStorage.getItem('flight107-bookmarks'))).toBe('[0]');
 }finally{await context.setOffline(false);}
});
