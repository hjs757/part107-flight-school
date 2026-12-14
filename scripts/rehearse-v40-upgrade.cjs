const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const {chromium, devices} = require('playwright');

if (!process.argv[2]) throw Error('Usage: node scripts/rehearse-v40-upgrade.cjs /path/to/live-v4.0');
const original = path.resolve(process.argv[2]);
const candidate = path.resolve(__dirname, '..');
const subpath = '/part107-flight-school/';
const examKey = 'flight107-active-exam-v1';
const testKey = 'flight107-untimed-form-a';
const progress = {
  flight107:'{"0":{"correct":true},"39":{"correct":false}}',
  'flight107-bookmarks':'[0,39]',
  'flight107-exams':'[{"time":"2026-12-07T12:00:00Z","n":46,"total":60}]',
  'flight107-lessons':'[0]',
  'flight107-day-0':'1',
  'flight107-review-goal':'15'
};
const types = {'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.png':'image/png','.gif':'image/gif','.jpeg':'image/jpeg','.svg':'image/svg+xml'};

async function cacheName(dir) {
  const name = /const C='([^']+)'/.exec(await fs.readFile(path.join(dir,'sw.js'),'utf8'))?.[1];
  assert.ok(name, 'Missing cache ID: '+dir);
  return name;
}
const read = (page, key) => page.evaluate(k => localStorage.getItem(k), key);
async function checkProgress(page) {
  const values = await page.evaluate(keys => Object.fromEntries(keys.map(k => [k, localStorage.getItem(k)])), Object.keys(progress));
  assert.deepEqual(values, progress);
}
async function workerReady(page, cache) {
  await page.waitForFunction(async name => Boolean(navigator.serviceWorker.controller) && (await caches.keys()).filter(k => k.startsWith('flight107-')).join() === name, cache);
}
async function switchWorker(page, cache) {
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration();
    const replaced = new Promise((resolve,reject) => {
      const timer = setTimeout(() => reject(Error('New service worker did not take control')), 15000);
      navigator.serviceWorker.addEventListener('controllerchange', () => { clearTimeout(timer); resolve(); }, {once:true});
    });
    await Promise.all([registration.update(), replaced]);
  });
  await workerReady(page, cache);
  await page.reload();
}
async function navigate(page, name) {
  const button = page.getByRole('button', {name, exact:true});
  if (!(await button.isVisible())) await page.getByRole('button', {name:'More training tools'}).click();
  await button.click();
}
async function backup(page) {
  const result = page.waitForEvent('download');
  await page.getByRole('button', {name:'Export complete study backup',exact:true}).click();
  return fs.readFile(await (await result).path());
}
async function checkTimedResume(page) {
  await navigate(page, 'Exam');
  await page.getByRole('button', {name:/Resume unfinished exam/}).click();
  const previous = page.getByRole('button', {name:'Previous', exact:true});
  if (await previous.isEnabled()) await previous.click();
  await page.getByRole('button', {name:'Remove flag', exact:true}).waitFor();
  assert.equal(await page.locator('.answer').first().getAttribute('aria-pressed'), 'true');
}
async function checkTestResume(page) {
  await page.getByRole('button', {name:'Resume Test A', exact:true}).click();
  assert.match(await page.locator('#counter').innerText(), /Question 2 of 25 · 1 answered/);
  await page.getByRole('button', {name:'Previous', exact:true}).click();
  assert.equal(await page.locator('#choices button').first().getAttribute('aria-pressed'), 'true');
}
(async () => {
  const [v40, v41] = await Promise.all([cacheName(original), cacheName(candidate)]);
  assert.notEqual(v40, v41);
  let active = original;
  const server = http.createServer(async (req,res) => {
    try {
      const url = new URL(req.url, 'http://127.0.0.1');
      if (!url.pathname.startsWith(subpath)) return res.writeHead(404).end();
      const dir = active;
      const file = path.resolve(dir, decodeURIComponent(url.pathname.slice(subpath.length)) || 'index.html');
      if (!file.startsWith(dir+path.sep)) return res.writeHead(404).end();
      const body = await fs.readFile(file);
      res.writeHead(200, {'Content-Type':types[path.extname(file)] || 'application/octet-stream','Cache-Control':'no-store'}).end(body);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    const url = 'http://127.0.0.1:'+server.address().port+subpath;
    browser = await chromium.launch();
    for (const [device,settings] of [['Desktop Chromium',devices['Desktop Chrome']],['Android-sized Chromium',devices['Pixel 7']]]) {
      active = original;
      const context = await browser.newContext(settings);
      context.setDefaultTimeout(20000);
      const page = await context.newPage();
      let stage = "load v4.0";
      try {
        await page.goto(url);
        await workerReady(page, v40);
        assert.match(await page.locator('body').innerText(), /INDEPENDENT STUDY · V4\.0/i);
        await page.evaluate(data => Object.entries(data).forEach(([k,v]) => localStorage.setItem(k,v)), progress);
        await page.reload();
        await navigate(page,'Backup');
        stage = 'export v4.0 backup';
        const download = await backup(page);
        const data = JSON.parse(download);
        assert.equal(data.version,3);
        assert.deepEqual(data.stats,JSON.parse(progress.flight107));
        assert.equal(data.goal,15);
        await navigate(page,'Exam');
        await page.getByRole('button',{name:'Full exam · 120 minutes',exact:true}).click();
        await page.getByRole('button',{name:'Flag for review'}).click();
        await page.locator('.answer').first().click();
        assert.ok(await read(page,examKey), 'v4.0 timed session was not saved');
        stage = 'adopt v4.1 worker';
        active = candidate;
        await switchWorker(page,v41);
        assert.match(await page.locator('body').innerText(), /INDEPENDENT STUDY · V4\.1/i);
        await checkProgress(page);
        await checkTimedResume(page);
        const timed = await read(page,examKey);
        await page.reload();

        await navigate(page,'Backup');
        stage = 'restore the v4.0 backup';
        await page.getByLabel('Restore a backup file').setInputFiles({name:'from-v4.0.json',mimeType:'application/json',buffer:download});
        await page.getByRole('region',{name:'Review backup before restoring'}).waitFor();
        await page.getByRole('button',{name:'Restore this backup',exact:true}).click();
        await page.getByText('Backup restored successfully',{exact:false}).waitFor();
        await checkProgress(page);
        assert.equal(await read(page,examKey),timed);

        await navigate(page,'Exam');
        await page.getByRole('link',{name:'Open practice tests'}).click();
        await page.getByRole('button',{name:'Start Test A',exact:true}).click();
        await page.locator('#choices button').first().click();
        await page.getByRole('button',{name:'Next question',exact:true}).click();
        await page.getByRole('button',{name:'Save & return to library'}).click();
        assert.ok(await read(page,testKey), 'untimed session was not saved');

        stage = 'offline field drill and practice test';
        await context.setOffline(true);
        await page.goto(url+'weather-field-drill.html');
        await page.getByRole('heading',{name:'Read the Scene',exact:true}).waitFor();
        await page.locator('#choices button').first().click();
        await page.locator('#feedback').waitFor();
        await page.goto(url+'practice-tests.html');
        await checkTestResume(page);
        await page.getByRole('button',{name:'Next question',exact:true}).click();
        await page.getByRole('button',{name:'Save & return to library'}).click();
        const beforeRollback = await read(page,testKey);
        assert.ok(beforeRollback);
        await context.setOffline(false);

        await page.goto(url);
        stage = 'roll back to v4.0';
        active = original;
        await switchWorker(page,v40);
        assert.match(await page.locator('body').innerText(), /INDEPENDENT STUDY · V4\.0/i);
        await checkProgress(page);
        await checkTimedResume(page);
        assert.equal(await read(page,testKey),beforeRollback, 'rollback changed v4.1 practice data');

        stage = 'adopt v4.1 worker';
        active = candidate;
        await switchWorker(page,v41);
        await checkProgress(page);
        await navigate(page,'Exam');
        await page.getByRole('link',{name:'Open practice tests'}).click();
        await checkTestResume(page);
        console.log(device+': live v4.0 → v4.1 → v4.0 → v4.1; study data, v4.0 export/restore, timed exam, offline drill, and untimed resume passed.');
      } catch (error) {
        throw new Error(device+' during '+stage, {cause:error});
      } finally { await context.close(); }
    }
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => { console.error(error); process.exitCode=1; });
