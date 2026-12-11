const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const http = require('node:http');
const { chromium, devices } = require('playwright');

// Pass a local Git archive of the live v3 build. This server only binds to loopback.
if(!process.argv[2]) throw Error('Usage: node scripts/rehearse-v3-upgrade.cjs /path/to/v3-release');
const mounts={v3:path.resolve(process.argv[2]),v4:path.resolve(__dirname,'..')};
const cacheName=async dir=>{
 const sw=await fs.readFile(path.join(dir,'sw.js'),'utf8');
 const name=/const C='([^']+)'/.exec(sw)?.[1];
 if(!name)throw Error('Missing cache version in '+dir);
 return name;
};
const types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.jpeg':'image/jpeg','.gif':'image/gif'};
const seed={'flight107':JSON.stringify({0:{correct:true},39:{correct:false}}),'flight107-bookmarks':'[0,39]','flight107-exams':'[{"time":"2026-12-07T12:00:00Z","n":46,"total":60}]','flight107-lessons':'[0]','flight107-day-0':'1'};
const install=async (page,cache)=>{await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(async c=>!!navigator.serviceWorker.controller&&(await caches.keys()).includes(c),cache);};
const update=async page=>page.evaluate(async()=>{
 const done=new Promise((resolve,reject)=>{
  const t=setTimeout(()=>reject(Error('Service worker did not take control')),15000);
  navigator.serviceWorker.addEventListener('controllerchange',()=>{clearTimeout(t);resolve()},{once:true});
 });
 await Promise.all([done,navigator.serviceWorker.getRegistration().then(r=>r.update())]);
});
const getProgress=async page=>page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(seed));
const nav=async (page,name)=>{let btn=page.getByRole('button',{name,exact:true});if(!(await btn.isVisible()))await page.getByRole('button',{name:'More training tools'}).click();await btn.click();};
(async()=>{
 const [oldCache,newCache]=await Promise.all([cacheName(mounts.v3),cacheName(mounts.v4)]);
 assert.notEqual(oldCache,newCache);
 let active='v3';
 const server=http.createServer(async (req,res)=>{
  let pathname=new URL(req.url,'http://localhost').pathname;
  const rel=decodeURIComponent(pathname).replace(/^\/flight-school\//,'')||'index.html';
  const dir=mounts[active],file=path.resolve(dir,rel);
  if(!file.startsWith(dir+path.sep)){res.writeHead(404).end();return;}
  try{const body=await fs.readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'}).end(body);}catch{res.writeHead(404).end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const url='http://127.0.0.1:'+server.address().port+'/flight-school/';
 const browser=await chromium.launch();
 try{
  for(const [name,settings] of [['desktop',devices['Desktop Chrome']],['Android emulation',devices['Pixel 7']]]){
   active='v3';
   const context=await browser.newContext(settings);
   try{
    const page=await context.newPage();
    await page.goto(url);
    await install(page,oldCache);
    await page.evaluate(data=>Object.entries(data).forEach(([k,v])=>localStorage.setItem(k,v)),seed);
    await page.reload();
    await nav(page,'Backup');
    const downloadPromise=page.waitForEvent('download');
    await page.getByRole('button',{name:'Export progress',exact:true}).click();
    const backup=await fs.readFile(await (await downloadPromise).path());
    assert.deepEqual(JSON.parse(backup),JSON.parse(seed.flight107));
    active='v4';
    await update(page);
    await install(page,newCache);
    await page.reload();
    assert.match(await page.locator('body').innerText(),/INDEPENDENT STUDY.*V4\.[01]/i);
    assert.deepEqual(await getProgress(page),seed);
    await nav(page,'Exam');
    await page.getByRole('button',{name:'Full exam · 120 minutes',exact:true}).click();
    await page.getByRole('button',{name:'Flag for review'}).click();
    await page.locator('.answer').first().click();
    await page.reload();
    await nav(page,'Exam');
    await page.getByRole('button',{name:/Resume unfinished exam/}).click();
    await page.getByRole('button',{name:'Previous',exact:true}).click();
    await page.getByRole('button',{name:'Remove flag',exact:true}).waitFor();
    assert.equal(await page.locator('.answer').first().getAttribute('aria-pressed'),'true');
    await context.setOffline(true);
    await page.goto(url+'regulations-lab.html');
    await page.getByRole('heading',{name:'Know the rules. Apply them.'}).waitFor();
    await context.setOffline(false);
    assert.deepEqual(await getProgress(page),seed);
    const clean=await browser.newContext(settings);
    try{
     const importer=await clean.newPage();
     await importer.goto(url);
     await nav(importer,'Backup');
     await importer.locator('input[type=file]').setInputFiles({name:'flight-school-progress.json',mimeType:'application/json',buffer:backup});
     await importer.getByRole('button',{name:'Restore this backup',exact:true}).click();
     await importer.waitForFunction(expected=>localStorage.getItem('flight107')===expected,seed.flight107);
    }finally{await clean.close();}
    active='v3';
    await update(page);
    await install(page,oldCache);
    await page.goto(url);
    assert.doesNotMatch(await page.locator('body').innerText(),/INDEPENDENT STUDY.*V4\.[01]/i);
    assert.deepEqual(await getProgress(page),seed);
    console.log(name+': production v3 export, v4 upgrade and progress retention, exam resume, offline academy, legacy import, and rollback passed.');
   }finally{await context.close();}
  }
 }finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1;});
