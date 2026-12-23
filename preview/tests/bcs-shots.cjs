// Capture the current demo for both translations. Run from repository root.
const {chromium}=require('playwright'),path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const base=pathToFileURL(path.resolve('preview')+'/').href;
(async()=>{
 const b=await chromium.launch();
 try{
 for(const mobile of [false,true]){
  const width=mobile?420:1440;
  const p=await b.newPage({offline:true,viewport:{width,height:mobile?850:1014},deviceScaleFactor:1.5});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4500);
  const open=async hash=>{
   await p.goto(base+'demo/index.html'+hash);
   await p.addStyleTag({content:':root{--casebar-h:0px!important}#casebar,#notice{display:none!important}'});
  };
  const size=height=>p.setViewportSize({width,height:mobile?850:height});
  const tap=k=>p.locator('[data-do="'+k+'"]:visible').first().click();
  async function shot(id){
   await p.mouse.move(0,0);
   for(const f of p.frames())await f.evaluate(async()=>{await document.fonts.ready;document.activeElement?.blur()});
   await p.waitForTimeout(500);
   for(const f of p.frames())assert(await f.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),id);
   const name='bcs-'+(mobile?'mobile-':'')+id+'.png';
   await p.screenshot({path:'preview/'+name,animations:'disabled',caret:'hide'});console.log(name);
  }
  await open('#portfolio');await shot('portfolio');await tap('new');await shot('create');await tap('amount:0');await tap('start');
  await p.waitForSelector('#editor');const f=p.frames()[1];await f.waitForSelector('.demo-part');
  const hit=s=>f.locator(s+':visible').first().click(),key=k=>hit('[data-a='+k+']');
  await size(930);await shot('overview');await hit('.demo-score>span');await f.waitForSelector('#ov');await shot('health');await key('close');
  if(!mobile){
   await key('catalog');await hit('[data-c=open][data-cat="Облигации"]');await shot('catalog');await hit('[data-c=close]');
   if(!await f.locator('[data-a=openccy][data-ccy=USD]').isVisible())await hit('[data-key=fxUSD]');
   await hit('[data-a=openccy][data-ccy=USD]');await f.waitForSelector('#x7cm');await shot('currency');await hit('button[data-a=wsclose]');
   await hit('.demo-part');await hit('.x7-clrow');await f.waitForTimeout(450);
   await f.locator('.demo-part').first().evaluate(e=>e.scrollIntoView({block:'center'}));await shot('edit');
   await key('final');await f.waitForSelector('#ov');await shot('final');await key('close');
  }
  await key('review');await f.waitForSelector('.x7-rvb');
  const gas=f.locator('.x7-rvb .x7-r').filter({hasText:'Русский газ'}).first();
  if(await gas.isVisible())await gas.evaluate(e=>e.scrollIntoView({block:'center'}));
  await shot('deal');await key('rvok');await f.waitForSelector('.x8-send-grid');if(mobile)await f.locator('.x8-send-preview').evaluate(el=>el.scrollIntoView({block:'center'}));
  await shot('send');
  await size(1164);await open('?example#list');await p.waitForSelector('.ftable');assert.equal(await p.locator('.ftable article').count(),4);await shot('list');
  if(!mobile){await size(1299);await tap('expand');await shot('metrics')}
  assert.deepEqual(errors,[]);await p.close();
 }
 for(const file of ['bcs.html','bcs-en.html']){
  const p=await b.newPage({offline:true});await p.goto(base+file);
  for(const btn of await p.locator('.case-views button').all()){
   await btn.click();assert(await btn.evaluate(async el=>{const img=el.closest('.case-views').querySelector('img');await img.decode();return img.src.endsWith('bcs-'+el.dataset.id+'.png')&&img.src===img.closest('a').href}));
  }
  const phones=p.locator('.mobile-strip img');assert.equal(await phones.count(),7);
  for(const img of await phones.all())await img.evaluate(el=>{el.loading='eager';return el.decode()});
  console.log(file,'OK');await p.close();
 }
 }finally{await b.close()}
})()
