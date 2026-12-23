// From the project root, run node preview/tests/bcs-demo.cjs with Playwright available.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch(),base=pathToFileURL(path.resolve(__dirname,'..')+'/').href,errors=[];
 try{
 for(const widths of [[390,1440],[320,768,1024,1280]]){
 await Promise.all(widths.map(async w=>{
 const page=await b.newPage({offline:true,viewport:{width:w,height:850}});page.setDefaultTimeout(6000);
 page.on('pageerror',e=>errors.push([w,e.stack.slice(0,320)]));
 const tap=x=>page.locator(`[data-do="${x}"]:visible`).first().click();
 let f;
 async function editor(){await page.waitForSelector('#editor');f=page.frames()[1];await f.waitForSelector('.demo-part')}
 async function check(ctx,id){
  const [ww,sw,back]=await ctx.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,[...document.querySelectorAll('img')].filter(el=>el.offsetWidth>0&&el.complete&&!el.naturalWidth).map(e=>e.getAttribute('src')?.slice(0,56)).slice(0,2)]);
  if(ww+2<sw||back.length)errors.push([w,id,ww,sw,back]);
 }
 const hit=k=>f.locator(k+':visible').first().click();
 const key=x=>hit(`[data-a=${x}]`),dec=x=>hit(`[data-demo=${x}]`);
 const state=()=>f.evaluate(()=>[flows().buy,flows().sell,balance(),S.dov,activeRecs().length,S.step]);
 try{
 await page.goto(process.argv[2]?pathToFileURL(process.argv[2]).href:base+'demo/index.html');await check(page,'portfolio');
 const ringGapPx=root=>{
  const cap=10/(2*Math.PI*52)*100,info=[...root.querySelectorAll('circle')].slice(0,2).map(el=>({d:Number(el.getAttribute('stroke-dasharray').split(/[ ,]+/)[0]),o:-Number(el.getAttribute('stroke-dashoffset')),w:el.ownerSVGElement.getBoundingClientRect().width}));
  return (info[1].o-cap/2-(info[0].o+info[0].d+cap/2))/100*(2*Math.PI*52)*(info[0].w/120);
 };
 const structGap=await page.locator('#work .structure .ring').evaluate(ringGapPx);
 assert(Math.abs(structGap-3)<0.6,'structure ring gap 3px: '+structGap);
 const height=()=>page.locator('.structure').evaluate(el=>el.offsetHeight);
 const initial=await height();
 for(const tab of [1,2,0]){
  await tap('structure:'+tab);assert.equal(await height(),initial,'stable chart height '+w);
  if(tab===1)assert(await page.locator('.structure .fill').evaluate(el=>el.scrollHeight>el.clientHeight));
 }
 await tap('menu');assert.equal(await page.locator('#action-popover [data-do^="go:"]').count(),0);
 await page.keyboard.press('Escape');
 if(w<=900){
  await tap('sections');assert.equal(await page.locator('.system-choice').count(),9);await tap('close');
 }
 const caseBack=page.locator('#casebar .case-back');
 await caseBack.waitFor();
 assert((await caseBack.textContent()).includes('К кейсу'));
 assert((await caseBack.getAttribute('href')).endsWith('/bcs.html'));
 if(w>900){
  const railBtns=page.locator('#work .rail .rail-btn');
  assert.equal(await railBtns.count(),9);
  assert((await railBtns.evaluateAll(els=>els.map(e=>e.dataset.do))).every(a=>a.startsWith('system:')));
  assert.equal(await page.locator('#work .rail [data-do="new"],#work .rail [data-do="contacts"],#work .rail [data-do="reset"],#work .rail [data-do^="go:"]').count(),0);
  await railBtns.first().hover();await page.waitForSelector('.rail-tip');
  assert((await page.locator('.rail-tip').textContent()).includes('Календарь'));
  const hov=await railBtns.first().evaluate(el=>({c:getComputedStyle(el).color,bg:getComputedStyle(el).backgroundColor}));
  assert.notEqual(hov.c,hov.bg);
  await railBtns.nth(3).click();await page.waitForSelector('#notice:not(:empty)');
  assert.equal(await page.locator('#notice').textContent(),'Раздел «Чаты» недоступен в рамках демо');
  await tap('go:list');await page.waitForSelector('.ftable');await check(page,'sidebar-list');
  await tap('go:portfolio');await page.waitForSelector('.pf-board');
 }
 if(w<=900)await tap('menu');
 await tap('contacts');assert.equal(await page.locator('#layer .fdialog [data-do="new"]').count(),0);await tap('close');
 await tap('go:list');await page.waitForSelector('.ftable');await check(page,'history');assert.equal(await page.locator('.ftable article').count(),3);
 const ticks=page.locator('article:has([data-do="open:8790116"]) .execution i');
 assert.deepEqual(await ticks.evaluateAll(a=>a.map(e=>e.style.getPropertyValue('--filled'))),['100%','0%']);
 const ticket=page.locator('[data-do="ticket:8812407"]').first();
 assert.equal(await ticket.getAttribute('aria-label'),'Заявка в Simple One');
 assert.equal(await ticket.getAttribute('title'),'Заявка в Simple One');
 assert.equal(await ticket.locator('svg').count(),1);
 assert.equal((await ticket.textContent()).trim(),'');
 await tap('period:2');await tap('group:1');
 const card=await page.evaluate(()=>{
  const p=document.querySelector('.profit').getBoundingClientRect(),e=document.querySelector('.earn').getBoundingClientRect(),sc=document.querySelector('.gain-scroll');
  const cs=[...document.querySelectorAll('.earn .ring circle')],cap=10/(2*Math.PI*52)*100,inf=cs.slice(0,2).map(el=>({d:Number(el.getAttribute('stroke-dasharray').split(/[ ,]+/)[0]),o:-Number(el.getAttribute('stroke-dashoffset')),w:el.ownerSVGElement.getBoundingClientRect().width}));
  return {ph:p.height,eh:e.height,pt:p.top,et:e.top,sum:document.querySelector('.earn .ring b').textContent,cap:getComputedStyle(cs[0]).strokeLinecap,gap:(inf[1].o-cap/2-(inf[0].o+inf[0].d+cap/2))/100*(2*Math.PI*52)*(inf[0].w/120),scroll:sc.scrollHeight>sc.clientHeight,oy:getComputedStyle(sc).overflowY,nowrap:getComputedStyle(document.querySelector('.gain-dates')).whiteSpace,act:document.querySelector('.gain-act').getAttribute('aria-label')};
 });
 if(w>900){assert(Math.abs(card.ph-card.eh)<2,'equal result/profit heights');assert(card.ph<=290);assert(Math.abs(card.pt-card.et)<2)}
 else{
  assert(card.et>card.pt+120,'mobile result/profit column');
  const centerOff=await page.evaluate(()=>{const r=document.querySelector('.earn .ring'),s=r.querySelector('svg').getBoundingClientRect(),d=r.querySelector('div').getBoundingClientRect();return Math.abs((s.top+s.bottom)/2-(d.top+d.bottom)/2)});
  assert(centerOff<16,'mobile ring label stays inside ring');
 }
 assert(card.ph>180);assert.equal(card.sum,'2,85 млн');assert.equal(card.cap,'round');if(card.gap>0)assert(Math.abs(card.gap-3)<0.6,'earn ring gap 3px: '+card.gap);assert.equal(card.oy,'auto');assert(card.scroll);assert.equal(card.nowrap,'nowrap');assert(card.act.startsWith('Предложить:'));
 await tap('period:0');await tap('group:0');
 const heights=await page.evaluate(()=>{const p=document.querySelector('.profit').getBoundingClientRect(),e=document.querySelector('.earn').getBoundingClientRect();return[Math.abs(p.height-e.height),p.height]});
 if(w>900){assert(heights[0]<2);assert.equal(await page.locator('.analyze').count(),0)}
 await tap('period:2');await tap('group:1');await tap('open:8812407');assert.equal(await page.locator('.fdetail .row').first().evaluate(el=>getComputedStyle(el).borderBottomWidth),'0px');await tap('open:8812407');
 await tap('period:0');await tap('group:0');
 await tap('new');await page.fill('#deposit','-100');assert(await page.isDisabled('[data-do=start]'));
 await page.locator('#deposit').focus();assert.equal(await page.locator('#deposit').evaluate(el=>getComputedStyle(el).outlineStyle),'none');
 await tap('amount:0');await tap('start');await editor();await check(f,'overview');
 assert.deepEqual(await state(),[4168000,4168000,0,0,16,'overview']);
 assert.equal(await f.locator('[data-demo="balance"]').count(),0);
 assert(await caseBack.isVisible());assert.equal(await page.evaluate(()=>document.querySelector('#work').inert),true);
 const edTop=await page.locator('#editor').evaluate(el=>el.getBoundingClientRect().top),cbBox=await caseBack.boundingBox();
 assert(edTop>=cbBox.y+cbBox.height-1,'editor does not cover casebar');
 const hero=await f.evaluate(()=>{const h=document.querySelector('.part-heading .x7-hsum'),el=h.querySelector('.was'),m=document.querySelector('.demo-score .meter').getBoundingClientRect(),t=document.querySelector('.demo-score>span').getBoundingClientRect(),l=document.querySelector('.meter-label').getBoundingClientRect();return{fd:getComputedStyle(h).flexDirection,hh:h.getBoundingClientRect().height,ws:getComputedStyle(el).whiteSpace,ml:Math.abs(m.left-t.left),mr:Math.abs(m.right-l.right)}});
 assert.equal(hero.fd,'row');assert(hero.hh<=26);assert.equal(hero.ws,'nowrap');assert(hero.ml<2&&hero.mr<2);
 await f.locator('.demo-score .meter').first().hover();await f.waitForSelector('.x8-tooltip');
 const tipText=await f.locator('.x8-tooltip').textContent();assert(tipText.includes('Было:')&&tipText.includes('Стало:'));
 await hit('.demo-score .meter');assert.equal(await f.locator('#ov').count(),0);
 await hit('.demo-score>span');await f.waitForSelector('#ov');await check(f,'health');await key('close');
 await key('dov');await f.locator('#dovIn').focus();
 const df=await f.evaluate(()=>{const i=document.querySelector('#dovIn'),wr=i.closest('.dv-f');return{io:getComputedStyle(i).outlineStyle,ib:getComputedStyle(i).boxShadow,wb:getComputedStyle(wr).boxShadow,br:getComputedStyle(wr).borderRadius}});
 assert.equal(df.io,'none');assert.equal(df.ib,'none');assert.notEqual(df.wb,'none');assert(parseFloat(df.br)>=6);await key('close');
 await key('catalog');await check(f,'catalog');
 await f.locator('#catQ').focus();
 const cf=await f.evaluate(()=>{const i=document.querySelector('#catQ'),wr=i.closest('.cat-search');return{io:getComputedStyle(i).outlineStyle,ib:getComputedStyle(i).boxShadow,wb:getComputedStyle(wr).boxShadow}});
 assert.equal(cf.io,'none');assert.equal(cf.ib,'none');assert.notEqual(cf.wb,'none');
 await hit('[data-c=open][data-cat="Облигации"]');
 await hit('[data-c=pick][data-id="7124"]');
 const catUi=await f.evaluate(()=>{const o=document.querySelector('.cat-bar .btn.o'),x=document.querySelector('.cat-bar .ch i'),svg=x?.querySelector('svg');return{oc:getComputedStyle(o).color,xw:x&&getComputedStyle(x).width,xh:x&&getComputedStyle(x).height,sw:svg&&getComputedStyle(svg).width}});
 assert.equal(catUi.oc,'rgb(255, 255, 255)');assert.equal(catUi.xw,'28px');assert.equal(catUi.xh,'28px');assert.equal(catUi.sw,'16px');
 await hit('[data-c=unpick][data-id="7124"]');
 await f.evaluate(()=>{document.querySelector('.catalog').scrollTop=140});
 await hit('[data-c=chip][data-k=ccy]');await f.waitForSelector('#fpop.show');
 const pop=await f.evaluate(()=>{const chip=document.querySelector('[data-c=chip][data-k=ccy]'),c=chip.getBoundingClientRect(),p=document.querySelector('#fpop').getBoundingClientRect(),h=[...document.querySelectorAll('.ct-h span')].map(s=>[getComputedStyle(s).whiteSpace,s.getBoundingClientRect().height]);return{ct:chip.getAttribute('aria-expanded'),gap:p.top-c.bottom,left:p.left,right:p.right,vw:innerWidth,h}});
 assert.equal(pop.ct,'true');if(w>640)assert(Math.abs(pop.gap-8)<3);assert(pop.left>=8&&pop.right<=pop.vw-8);assert(pop.h.every(([ws,hh])=>ws==='nowrap'&&hh<20));
 await hit('#fpop [data-fv="RUB"]');if(w>640)await hit('.cat-search');else await page.keyboard.press('Escape');assert.equal(await f.locator('#fpop.show').count(),0);assert(await f.locator('.catalog').isVisible());
 await hit('[data-c=close]');
 if(widths[0]===320){
  if(w===320){
   await hit('.demo-part');await hit('.x7-clrow');await page.waitForTimeout(360);await check(f,'parts-320');
   const m320=await f.evaluate(()=>{
    const g=document.querySelector('.x7-pbody2 .x-seg.x8-deal-tabs'),fld=document.querySelector('.x-prod .x-fields.x8-buy-fields');
    const p=[...document.querySelectorAll('.x-prod:not(.x8-final-product)')].find(el=>el.querySelector('.x-excl')&&el.querySelectorAll('.x-pacts .x-ib').length>=2);
    const pr=p?.getBoundingClientRect(),ex=p?.querySelector('.x-excl').getBoundingClientRect(),ics=p?[...p.querySelectorAll('.x-pacts .x-ib')].map(i=>i.getBoundingClientRect()):[];
    return{cols:getComputedStyle(g).gridTemplateColumns.split(' ').length,fcols:getComputedStyle(fld).gridTemplateColumns.split(' ').length,inside:ics.every(r=>r.left>=pr.left-1&&r.right<=pr.right+1),below:ex.top>=Math.max(...ics.map(r=>r.bottom))-1};
   });
   assert.equal(m320.cols,2);assert.equal(m320.fcols,1,'320px amounts single column');assert(m320.inside&&m320.below,'320px icons unclipped and exclude below');
  }
  await key('review');assert.equal(await f.locator('[data-a=x8reviewfinal]').count(),0);await check(f,'review');await key('rvok');await check(f,'letter');assert(await caseBack.isVisible());return
 }
 await hit('.demo-part[data-part=wallet]');
 await f.waitForSelector('.x8-wallet-groups .x-foldh');
 const wallet=await f.locator('.x8-wallet-groups').first().evaluate(e=>[getComputedStyle(e).borderWidth,getComputedStyle(e).rowGap,...Array.from(e.querySelectorAll('.x-fold'),x=>getComputedStyle(x).borderWidth)]);
 assert(wallet.length>3&&wallet[0]==='0px'&&parseFloat(wallet[1])>=8&&wallet.slice(2).every(v=>v==='0px'),JSON.stringify(wallet));
 await hit('.demo-part[data-part=wallet]');
 await hit('[data-k=tarOpen]');await f.waitForSelector('.service-item');
 assert.equal(await f.locator('.service-item .x7-attrs').count(),0);
 await hit('[data-k=tarOpen]');
 for(const part of ['strat','tact']){
  const toggle=()=>hit(`[data-a=partrecs][data-ccy=RUB][data-part=${part}]`);
  await toggle();
  const after=await state();
  console.log(w,part,after);
  assert(after[4]<16);assert.equal(after[2],0);
  await toggle();
  assert.deepEqual(await state(),[4168000,4168000,0,0,16,'overview']);
 }
 await hit('.demo-part');await hit('.x7-clrow');await page.waitForTimeout(360);await check(f,'parts');
 if(w<=760){
  const tabs=await f.evaluate(()=>{const g=document.querySelector('.x7-pbody2 .x-seg.x8-deal-tabs');return{cols:getComputedStyle(g).gridTemplateColumns.split(' ').length,items:[...g.querySelectorAll('button')].map(b=>{const s=b.querySelector('span').getBoundingClientRect(),v=b.querySelector('b').getBoundingClientRect();return{s:s.bottom<=v.top+1,fit:b.scrollWidth<=b.clientWidth+1}})}});
  assert.equal(tabs.cols,2);assert(tabs.items.every(i=>i.s&&i.fit),'2x2 deal tabs label above sum without clipping');
  const acts=await f.evaluate(()=>{const p=[...document.querySelectorAll('.x-prod:not(.x8-final-product)')].find(el=>el.querySelector('.x-excl')&&el.querySelectorAll('.x-pacts .x-ib').length>=2);if(!p)return null;const pr=p.getBoundingClientRect(),ex=p.querySelector('.x-excl').getBoundingClientRect(),ics=[...p.querySelectorAll('.x-pacts .x-ib')].map(i=>i.getBoundingClientRect());return{inside:ics.every(r=>r.left>=pr.left-1&&r.right<=pr.right+1),below:ex.top>=Math.max(...ics.map(r=>r.bottom))-1,full:ex.width>=pr.width-32}});
  if(acts){assert(acts.inside,'product action icons not clipped');assert(acts.below&&acts.full,'exclude button on own row below icons')}
 }
 if(w<=360){
  const cols=await f.evaluate(()=>{const g=document.querySelector('.x-prod .x-fields.x8-buy-fields');return g?getComputedStyle(g).gridTemplateColumns.split(' ').length:1});
  assert.equal(cols,1,'320px buy fields stacked in one column');
 }
 const tree=await f.evaluate(()=>{
  const cs=el=>el?getComputedStyle(el).borderTopWidth:null;
  const pr=document.querySelector('.x7-pr.sel'),cl=pr?.querySelector('.x-class'),pd=pr?.querySelector('.x-prod');
  const fw=[...document.querySelectorAll('.x7-pr.sel .x-title b,.x7-pr.sel .x7-clrow h3,.x7-pr.sel .part-amount b')].map(e=>parseFloat(getComputedStyle(e).fontWeight));
  const chev=getComputedStyle(document.querySelector('.x7-pr.sel .demo-part .chev,.x7-pr.sel .x7-pch')).color;
  return{pr:cs(pr),cl:cs(cl),pd:cs(pd),fw,chev};
 });
 assert.equal(tree.pr,'0px');assert.equal(tree.cl,'0px');assert.equal(tree.pd,'0px');assert(tree.fw.length>2&&tree.fw.every(n=>n<=500));assert.notEqual(tree.chev,'rgb(33, 117, 240)');
 await key('final');await check(f,'final');
 const fin=await f.evaluate(()=>({fw:[...document.querySelectorAll('#ov .x8-final-fold b,#ov .x7-fsum b')].map(e=>parseFloat(getComputedStyle(e).fontWeight)),chev:getComputedStyle(document.querySelector('#ov .x8-final-currency .x7-pch')).color}));
 assert(fin.fw.length>2&&fin.fw.every(n=>n<=500));assert.notEqual(fin.chev,'rgb(33, 117, 240)');
 const assetCols=await f.evaluate(()=>[...document.querySelectorAll('.x8-final-assets .x8-final-linear-track span')].map(s=>getComputedStyle(s).backgroundColor));
 assert(assetCols.length>2&&!assetCols.includes('rgb(33, 117, 240)'));await key('close');
 await key('review');assert.equal(await f.locator('[data-a=x8reviewfinal]').count(),0);
 const input=f.locator('.x7-rvb [data-f=amount]').first();await input.fill('2500000');await input.press('Tab');console.log(w,'change',await state());await key('rvok');assert.equal((await state())[5],'overview');await key('close');
 await dec('cover');await key('dovok');console.log(w,'cover',await state());assert.deepEqual(await state(),[4168000,4099000,0,69000,16,'overview']);
 await key('review');await key('rvok');assert.equal(await f.locator('.toast').count(),0);
 await key('submit');await f.waitForSelector('#ov [data-a=send]');assert.equal(await f.locator('.toast').count(),0);await key('close');await dec('back');
 assert.deepEqual(await state(),[4168000,4099000,0,69000,16,'overview']);
 const manualBuys=await f.evaluate(()=>S.recs.filter(r=>r.dir==='buy').map(r=>[r.id,r.amount]));
 await dec('save');await page.waitForSelector('[data-do=resume]');await page.reload();await tap('resume');await editor();
 assert.deepEqual(await state(),[4168000,4099000,0,69000,16,'overview']);
 assert.deepEqual(await f.evaluate(()=>S.recs.filter(r=>r.dir==='buy').map(r=>[r.id,r.amount])),manualBuys);
 await key('dov');await f.fill('#dovIn','569000');await key('dovok');console.log(w,'auto-dov',await state());
 assert.deepEqual(await state(),[4668000,4099000,0,569000,16,'overview']);
 assert.equal(await f.locator('#ov').count(),0);
 await dec('undo');assert.deepEqual(await state(),[4168000,4099000,0,69000,16,'overview']);
 assert(await f.locator('[data-demo=undo]').isDisabled());
 await key('review');await key('rvok');await check(f,'email');
 const mailUi=await f.evaluate(()=>{
  const em=document.querySelector('[data-m=email]').getBoundingClientRect(),pdf=document.querySelector('.x8-send-file').getBoundingClientRect();
  const lbl=document.querySelector('.x8-send-left .x8-send-field>label').getBoundingClientRect();
  const cnt=document.querySelector('#extracnt').getBoundingClientRect(),gen=document.querySelector('[data-a=aigen]').getBoundingClientRect();
  return{dt:Math.abs(em.top-pdf.top),stacked:pdf.top>em.bottom,gap:em.top-lbl.bottom,cntBottom:cnt.bottom,genTop:gen.top,stroke:document.querySelector('.x8-send-ai header svg')?.getAttribute('stroke'),empty:!!document.querySelector('.x8-attach-empty svg')};
 });
 if(w>640)assert(mailUi.dt<=1,'email and PDF tops aligned');else assert(mailUi.stacked,'mobile email/PDF stacked');assert(Math.abs(mailUi.gap-6)<=1,'6px label gap');assert(mailUi.cntBottom<=mailUi.genTop,'0/200 clear of button');assert.equal(mailUi.stroke,'#24666c');assert(mailUi.empty);
 assert.equal(await f.locator('[data-a=aigen] svg').getAttribute('stroke'),'#fff');
 await hit('[data-a=msw][data-k=call]');
 const calOff=await f.evaluate(()=>{const b=document.querySelector('.x8-call-fields .dpw').getBoundingClientRect(),s=document.querySelector('.x8-call-fields .dpw svg').getBoundingClientRect();return Math.abs((b.top+b.bottom)/2-(s.top+s.bottom)/2)});
 await hit('.x8-call-fields .dpw');
 const dateColor=await f.locator('.dp-d.sel').first().evaluate(e=>getComputedStyle(e).color);
 assert.equal(dateColor,'rgb(255, 255, 255)');
 await hit('.dp-d.sel');
 assert(calOff<=2,'calendar icon centered');
 await hit('[data-a=msw][data-k=call]');
 const bannerBg=await f.locator('.demo-banner').evaluate(el=>getComputedStyle(el).backgroundColor);assert.equal(bannerBg,'rgb(21, 62, 70)');
 await key('pdf');await f.waitForSelector('#pdf');await check(f,'pdf');assert(await caseBack.isVisible());await page.keyboard.press('Escape');
 await key('submit');await key('send');await page.waitForSelector('.newrow');
 assert.equal(await page.locator('.ftable article').count(),4);await tap('open:8920006');await tap('read:8920006');await tap('deal:8920006');await tap('part:8920006');
 console.log(w,'partial',await page.locator('.metric h2').allTextContents());
 await tap('done:8920006');await tap('replay:8920006');await tap('new');await tap('start');await editor();
 const hide=()=>hit('[data-a=hide][data-ccy=USD]');
 await hide();assert.equal(await f.evaluate(()=>finalData().total),8340000);
 await hide();assert.equal(await f.evaluate(()=>finalData().total),10340000);
 if(!await f.locator('[data-a=openccy][data-ccy=USD]').isVisible())await hit('[data-key=fxUSD]');
 await hit('[data-a=openccy][data-ccy=USD]');await f.waitForSelector('#x7cm');await hit('button[data-a=wsclose]');
 await key('catalog');await hit('[data-c=open][data-cat="Облигации"]');
 await hit('[data-c=pick][data-id="7124"]');await hit('[data-c=done]');
 assert.equal((await state())[2],-1000);assert.equal((await state())[0],4169000);
 assert((await f.locator('.demo-bar .deficit').textContent()).replace(/\s/g,' ').includes('1 000 ₽'));
 await key('review');await key('rvok');assert.equal(await f.locator('#ov').count(),1);await key('close');
 await dec('undo');assert.equal((await state())[2],0);
 await key('review');await hit('.x7-rvb [data-a=pres]:not([disabled])');await hit('.pop-pres [data-pres]:not(:disabled)');
 await key('presok');await key('rvok');await key('fileopen');await hit('#remove-attachment');
 assert.equal(await f.evaluate(()=>attList().length),0);
 await key('aigen');await key('aiok');
 await f.fill('[data-m=email]','test');await key('submit');assert.equal(await f.locator('#ov [data-a=send]').count(),0);
 await f.fill('[data-m=email]','demo@example.com');await key('submit');await key('send');await page.waitForSelector('[data-do="open:8920007"]');assert.equal(await page.locator('.ftable article').count(),5);
 await tap('new');await tap('start');await editor();
 const baseBuys=await f.evaluate(()=>S.recs.filter(r=>r.dir==='buy').map(r=>{ensure(r);return [r.id,r.amount,r.newN,r.oldN]}));
 await key('dov');await f.fill('#dovIn','5000000');await key('dovok');
 assert.deepEqual(await state(),[9168000,4168000,0,5000000,16,'overview']);
 await key('dov');await f.fill('#dovIn','0');await key('dovok');
 assert.deepEqual(await state(),[4168000,4168000,0,0,16,'overview']);
 assert.deepEqual(await f.evaluate(()=>S.recs.filter(r=>r.dir==='buy').map(r=>{ensure(r);return [r.id,r.amount,r.newN,r.oldN]})),baseBuys);
 await key('catalog');await hit('[data-c=open][data-cat="Облигации"]');await hit('[data-c=pick][data-id="7124"]');await hit('[data-c=done]');
 assert.equal((await state())[2],-1000);
 await key('dov');await f.fill('#dovIn','5001000');await key('dovok');
 assert.deepEqual(await state(),[9169000,4168000,0,5001000,17,'overview']);
 assert.equal(await f.evaluate(()=>S.recs.find(r=>r.pid==='7124').amount),1000);
 await key('review');
 const row=await f.evaluate(()=>S.recs.find(r=>r.dir==='buy'&&r.ccy==='RUB'&&!r.manual&&r.status==='active').id);
 const field=f.locator(`.x7-rvb [data-rid="${row}"][data-f=amount]`).first();
 await field.fill('2500000');await field.press('Tab');await key('close');
 await key('dov');await f.fill('#dovIn','4000000');await key('dovok');
 assert.equal(await f.evaluate(id=>recById(id).amount,row),2500000);
 assert.equal(await f.evaluate(()=>S.recs.find(r=>r.pid==='7124').amount),1000);
 assert.equal((await state())[2],0);
 await dec('undo');
 for(const mode of ['current','fact','plan']){
  await hit(`[data-a=x8mode][data-v=${mode}]`);
  const fit=await f.evaluate(()=>{const c=document.querySelector('.x8-chart').getBoundingClientRect(),tg=document.querySelector('.x8-toggle').getBoundingClientRect();return[...document.querySelectorAll('.x8-ring-tag')].map(t=>{const r=t.getBoundingClientRect();return r.left>=c.left+4&&r.right<=c.right-4&&r.top>=tg.bottom+4&&r.bottom<=c.bottom-4})});
  assert(fit.every(Boolean),'ring tags fit '+mode);
 }
 console.log(w,'PASS',await page.locator('.metric h2').allTextContents());
 }catch(e){errors.push([w,e.stack.slice(0,420)]);}finally{await page.close()}
 }));
 }
 try{
  const en=await b.newPage({offline:true,viewport:{width:1024,height:850}});
  await en.goto(base+'demo/index.html?example&en#list');
  await en.waitForSelector('.ftable');
  assert((await en.locator('#casebar .case-back').getAttribute('href')).endsWith('/bcs-en.html'));
  await en.locator('[data-do="new"]:visible').first().click();await en.locator('[data-do="start"]').click();
  await en.waitForSelector('#editor');await en.frames()[1].waitForSelector('.demo-part');
  assert.equal(await en.evaluate(()=>document.querySelector('#work').inert),true);
  await en.locator('#casebar .case-back').click();
  await en.waitForURL('**/bcs-en.html');
  await en.close();
  const tmp=path.join(os.tmpdir(),'bcs-standalone-check.html');
  execFileSync(process.execPath,[path.resolve(__dirname,'../demo/standalone.cjs'),tmp]);
  const sp=await b.newPage({offline:true,viewport:{width:390,height:844}});
  sp.on('pageerror',e=>errors.push(['standalone',e.stack.slice(0,320)]));
  await sp.addInitScript(()=>{window.__closed=false;window.opener={closed:false};window.close=()=>{window.__closed=true}});
  await sp.goto(pathToFileURL(tmp).href);
  await sp.locator('[data-do="new"]:visible').first().click();await sp.locator('[data-do="start"]').click();
  await sp.waitForSelector('#editor');const sf=sp.frames()[1];await sf.waitForSelector('.demo-part');
  await sf.locator('[data-a="review"]').click();await sf.locator('[data-a="rvok"]').click();
  await sf.waitForSelector('.x8-send-grid');
  assert(await sp.locator('#casebar .case-back').isVisible());
  await sp.locator('#casebar .case-back').click();
  await sp.waitForFunction(()=>window.__closed===true);
  await sp.close();fs.unlinkSync(tmp);
  console.log('en + standalone PASS');
 }catch(e){errors.push(['en/standalone',e.stack.slice(0,420)])}
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})()
