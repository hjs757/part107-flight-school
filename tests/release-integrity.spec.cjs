const {test,expect}=require('@playwright/test');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const pages=['index.html','regulations-lab.html','airspace-lab.html','weather-lab.html','performance-lab.html','operations-lab.html','chart-training.html','calculation-lab.html','illustrated-lessons.html'];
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
