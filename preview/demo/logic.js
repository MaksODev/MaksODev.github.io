
// The 1.0.4 editor owns positions, product catalog, service cards, PDF and email.
// Only a snapshot of the draft and normalized trade lines leave the editor.
const roundRub=n=>Math.round(n*100)/100;
let lastSaved='',ready=false,finished=false,scheduled,initialDeposit=0;
function safeLetter(html){
 if(!html)return null;
 const template=document.createElement('template');template.innerHTML=html;
 for(const el of [...template.content.querySelectorAll('*')]){
  if(!['B','STRONG','I','EM','U','BR','DIV','P','OL','UL','LI','S'].includes(el.tagName))el.replaceWith(...el.childNodes);
  else for(const a of [...el.attributes])el.removeAttribute(a.name);
 }
 return template.innerHTML;
}
function stateCopy(){
 const data=JSON.parse(JSON.stringify(S));
 data.ws=null;data.edit=null;data.cat.open=false;data.ovSel=null;data.x8reviewFinal=false;
 data.mail.bodyHtml=safeLetter(data.mail.bodyHtml);
 return data;
}
function report(step){
 if(!ready||finished||parent===window)return;
 const items=activeRecs().map(r=>{
  const value=roundRub(RATE[r.ccy]*r.amount);
  const title=pv(r.pid).name+(r.ccy==='RUB'?'':` · ${money(r.amount,r.ccy)}`);
  return [title,r.dir==='buy'?value:0,0,r.dir==='sell'?value:0];
 });
 const data={step,items,deposit:S.dov,state:stateCopy(),note:S.mail.call?'Звонок '+S.mail.callDate+' · '+S.mail.callTopic:''};
 if(step==='auto'){
  const str=JSON.stringify(data);if(lastSaved===str)return;lastSaved=str;
 }else finished=true;
 parent.postMessage(data,'*');
}
function autoSave(){
 clearTimeout(scheduled);scheduled=setTimeout(()=>report('auto'),180);
}
function problem(){
 const list=activeRecs();
 if(!list.length)return 'Добавьте хотя бы одну сделку.';
 if(unfilled().length)return 'Проверьте суммы и распределение активов в отмеченных сделках.';
 if(list.some(x=>conflictFor(x.pid,x.dir)))return 'Нельзя одновременно купить и продать один инструмент.';
 if(balance()<0)return 'Не хватает '+rub(-balance())+'. Уменьшите покупки, добавьте продажу или увеличьте довнесение.';
 return '';
}
function validateMail(){
 if(problem())return problem();
 const m=S.mail;
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.email))return 'Проверьте адрес получателя';
 if(!m.subject.trim()||!mailBody().trim())return 'Укажите тему и текст письма';
 if(m.call&&(!m.callTopic.trim()||!m.callDate||m.callDate<TODAY))return 'Проверьте дату и тему звонка';
 return '';
}
function finishProposal(){
 const error=validateMail();if(error)return toast(error);
 report('sent');
}
const originalReviewDone=reviewDone;
reviewDone=function(){
 const error=problem();
 if(error){if(unfilled().length)originalReviewDone();toast(error);return}
 originalReviewDone();autoSave();
};
submit=function(){
 const error=validateMail();if(error)return toast(error);
 const f=flows();
 openModal(`<h3>Отправить предложение?</h3><div class="summary-send">
 <p>Получатель <b>${esc(S.mail.email)}</b></p>
 <p>Валюты <b>${visible().join(' · ')}</b></p>
 <p>Купить <b>${rub(f.buy)}</b></p><p>Продать <b>${rub(f.sell)}</b></p>
 <p>Довнесение <b>${rub(S.dov)}</b></p><p>Остаток <b>${rub(balance())}</b></p></div>
 <div class="demo-hint">Демо · Письмо и поручения останутся в браузере.</div>${ft(cancelB(),okB('Отправить','send'))}`);
};
dovApply=function(){
 const field=$('#dovIn'),str=field.value.replace(/[₽\s]/g,'').replace(',','.');
 if(!/^\d{1,13}(\.\d{1,2})?$/.test(str)||Number(str)>1e12)return toast('Введите сумму от 0 до 1 000 000 000 000 ₽');
 const next=Number(str);
 if(next===S.dov)return closeModal();
 applyDeposit(next);
};
const iconPaths={heart:'M2 12h5l3-9 4 17 3-8h5',rise:'M2 18l7-7 4 4 8-10m-7 0h7v7',shield:'M12 2l9 4v6q-1 7-9 10-8-3-9-10V6z M8 12l3 3 5-6',back:'M20 12H4l7-7M4 12l7 7',undo:'M4 10a8 8 0 1 1 1 8M4 4v6h6',pencil:'M4 16L17 3l4 4L8 20l-5 1Z',arr:'M3 12h18l-6-6m6 6-6 6'};
const glyph=k=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths[k]}"/></svg>`;
topbar=function(){
 const mail=S.step==='send';
 return `<header class="workspace"><div class="toolbar">
 <button class="demo-back" data-demo="${mail?'back':'save'}">${glyph('back')}${mail?'К предложению':'К портфелю'}</button>
 <div class="path"><span class="${mail?'':'here'}">1　Ребалансировка</span><span>2　Сделки</span><span class="${mail?'here':''}">3　Письмо</span></div>
 <button class="btn" data-demo="save">Сохранить черновик</button></div></header>`;
};
clientStrip=function(){
 return `<div class="demo-heading"><div><h1>Ребалансировка</h1><p>Екатерина А.　 /　 10 340 000 ₽　 /　 Риск до 35%</p></div>
 <div class="demo-tools"><button class="btn" data-a="dov">${glyph('pencil')} Довнесение ${rub(S.dov)}</button><button class="btn solid-blue" data-a="catalog">＋ Из каталога</button></div></div>`;
};
function demoHealth(){
 const h=health('RUB'),c=CUR.RUB;
 const tile=(icon,title,old,value,max,unit,foot,desc)=>{
  const tip=`${title}. ${desc}\nБыло: ${num1(old)}${unit} → Стало: ${num1(value)}${unit}`;
  return `<div class="demo-score" data-a="hm" data-ccy="RUB" role="button" tabindex="0" aria-label="${esc(title)}: было ${num1(old)}${unit}, стало ${num1(value)}${unit}. Открыть деталку">
  <span>${glyph(icon)}${title}<span>↗</span></span>
  <strong>${num1(value)}${unit}${icon==='heart'?'<small> / 10</small>':''}</strong>
  <span class="meter" data-demo="metertip" data-x8-tip="${esc(tip)}" tabindex="0" role="img" aria-label="${esc(tip)}" style="--before:${Math.min(100,old/max*100)}%;--now:${Math.min(100,value/max*100)}%"><i></i></span>
  <span class="meter-label"><span>Было ${num1(old)}${unit}</span><b>${foot}</b></span></div>`;
 };
 return `<div class="demo-health">${tile('heart','Здоровье портфеля',c.h[0],h.score,10,'',grade(h.score)[0],'Оценка структуры, доходности и риска по шкале от 1 до 10.')}${tile('rise','Ожидаемая доходность',c.y[0],h.y,30,'%','За год','Прогноз годовой доходности с учётом текущих позиций и сделок.')}${tile('shield','Риск портфеля · VaR',c.r[0],h.r,40,'%','Лимит 35%','Снижение стоимости за 12 месяцев, которое не превысит 95% сценариев.')}</div>`;
}
clickHTML=function(p,c){
 const open=!!S.x8open?.[p.k],goal=PART_SHARE[p.k],n=recsOf(c,p.k).length;
 return `<div class="x7-pclick demo-part" data-part="${p.k}" data-a="selpart" tabindex="0" role="button" aria-expanded="${open}">
 <div class="part-name"><i></i><div><b>${p.P.n}</b><small>${n?n+' '+plural(n,'сделка','сделки','сделок'):'Без сделок'}</small></div></div>
 <div class="part-share"><div>${num1(p.pb)}% → <b>${num1(p.pa)}%</b> · цель ${goal}%</div><div class="share-track" style="--actual:${p.pa}%;--goal:${goal}%"></div></div>
 <div class="part-amount"><b>${rub(p.after)}</b><small>Было ${rub(p.before)}</small></div>
 ${x8PartSwitch(c,p.k)}<span class="chev">${IC.down()}</span></div>`;
};
rubHero=function(){
 const st=breakdownRub();
 const rows=x8PartsByPlan(st).map(p=>`<article class="x7-pr ${S.x8open?.[p.k]?'sel':''}" data-p="${p.k}" style="--c:${p.P.col}">${clickHTML(p,'RUB')}${S.x8open?.[p.k]?wsBodyHTML(p.k):''}</article>`).join('');
 return `<section class="x-box x7-hero x8-hero">
 <div class="part-heading"><h2>Рублёвая часть</h2><strong class="x7-hsum">${was(total('RUB'),baseAfter('RUB'),'RUB')}</strong></div>
 <div class="x7-merge x8-merge" data-sel="${S.ovSel||''}"><div class="mix-view">${sbHTML(st,'RUB')}
 <div class="demo-legend">${x8PartsByPlan(st).map(p=>`<button data-a="selpart" data-part="${p.k}" data-p="${p.k}"><i style="background:${p.P.col}"></i>${p.P.n}<b>${num1(p.pa)}%</b></button>`).join('')}
 <button class="more-info" data-a="hm" data-ccy="RUB">Здоровье и соответствие анкете ↗</button>
 <button class="more-info" data-a="healthinfo" data-kind="how">Как считаем оценку</button></div></div>
 <div class="x7-prs">${rows}</div></div></section>`;
};
const overviewBase=overviewHTML;
overviewHTML=function(){return overviewBase().replace('<div class="x7-ov">',()=>demoHealth()+'<div class="x7-ov">')};
barHTML=function(){
 const f=flows(),bal=balance(),n=activeRecs().length;
 return `<footer class="x-bar demo-bar"><div class="toolbar">
 <div class="money-strip"><div>Покупка<b>${rub(f.buy)}</b></div><div>Продажа<b>${rub(f.sell)}</b></div><div>Довнесение<b>${rub(S.dov)}</b></div><div class="${bal<0?'deficit':''}">${bal<0?'Не хватает':'Остаток'}<b>${rub(Math.abs(bal))}</b></div></div>
 <div class="demo-tools">${bal<-.005?`<button class="btn" data-demo="cover">Довнести ${rub(-bal)}</button>`:''}
 <button class="btn" data-demo="undo" aria-label="Отменить действие" title="Отменить действие" ${HIST.length?'':'disabled'}>${glyph('undo')}</button>
 <button class="btn" data-demo="reset">Сбросить</button>
 <button class="btn solid-blue" data-a="review">Проверить сделки · ${n} ${glyph('arr')}</button></div></div></footer>`;
};
const soft=softEffect;
softEffect=function(){
 soft();
 const orig=$('.demo-health');if(orig)orig.outerHTML=demoHealth();
 const legend=$('.demo-legend');if(legend)x8PartsByPlan(breakdownRub()).forEach((p,i)=>legend.querySelectorAll('b')[i].textContent=num1(p.pa)+'%');
};
const reviewBase=reviewHTML;
reviewHTML=function(){
 return reviewBase().replace('<div class="x7-rvf">',()=>`<div class="x7-rvf"><div class="review-stats"></div>`).replace('<span class="x-sp"></span><button class="btn b40 ghost" data-a="close">Вернуться к предложению</button>','<button class="btn b40 ghost" data-a="close">Назад к предложению</button>');
};
function updateStats(){
 const el=$('.review-stats');if(!el)return;
 for(const node of document.querySelectorAll('.x8-deal-direction[data-ids]')){
  const rows=node.dataset.ids.split(',').map(recById).filter(Boolean);
  if(rows.length)node.querySelector('b').textContent=money(rows.reduce((n,r)=>n+r.amount,0),rows[0].ccy);
 }
 const f=flows(),err=problem(),bal=balance();
 el.innerHTML=`<div class="money-strip"><div>Покупка<b>${rub(f.buy)}</b></div><div>Продажа<b>${rub(f.sell)}</b></div><div>Довнесение<b>${rub(S.dov)}</b></div><div class="${bal<-.005?'deficit':''}">${bal<-.005?'Не хватает':'Остаток'}<b>${rub(Math.abs(bal))}</b></div></div>${err?`<p class="deficit">${esc(err)}${bal<-.005?' <button type="button" class="btn link" data-demo="cover">Довнести '+rub(-bal)+'</button>':''}</p>`:''}`;
}
const reviewRenderBase=renderReview,reviewSyncBase=syncReview;
renderReview=function(){reviewRenderBase();updateStats()};
syncReview=function(){reviewSyncBase();updateStats()};


// Track auto-allocated contribution additions per rec id so recalculation strips
// them first and leaves manual catalog buys and manually edited rows untouched.
function stripDepositAlloc(){
 const alloc=S.x8DovAlloc||{};
 for(const r of S.recs){
  const a=alloc[r.id];if(!a)continue;
  r.amount=roundRub(Math.max(0,(Number(r.amount)||0)-a.amount));
  r.newN=roundRub(Math.max(0,(Number(r.newN)||0)-a.newN));
  r.oldN=roundRub(Math.max(0,(Number(r.oldN)||0)-a.oldN));
  if(a.had===false){delete r.newN;delete r.oldN;}
 }
 S.x8DovAlloc={};
}
function distributeDeposit(delta){
 if(!(delta>.004))return false;
 S.x8ManualRecs=S.x8ManualRecs||{};S.x8DovAlloc=S.x8DovAlloc||{};
 const buys=recsOf('RUB',null,'buy').filter(r=>!r.manual&&!S.x8ManualRecs[r.id]);
 if(!buys.length)return false;
 const next=baseAfter('RUB')+delta;
 const distribute=(items,by,amount,needs,callback)=>{
  const keys=[...new Set(items.map(by))];
  const weights=keys.map(k=>Math.max(0,needs(k)));
  const totals=split100(weights.some(Boolean)?weights:keys.map(k=>items.filter(x=>by(x)===k).reduce((a,r)=>a+r.amount,0)||1),amount,2);
  keys.forEach((key,i)=>callback(items.filter(x=>by(x)===key),key,totals[i]));
 };
 const add=new Map(),sections=breakdownRub(),section=k=>sections.find(p=>p.k===k);
 distribute(buys,r=>r.part,delta,k=>Math.max(0,next*PART_SHARE[k]/100-section(k).after),(items,key,value)=>{
  const p=section(key),by=r=>pv(r.pid).need;
  distribute(items,by,value,k=>Math.max(0,(p.after+value)*(PART_TG[key][k]||0)/100-(p.groups.find(g=>g.n===k)?.after||0)),(rows,_,amount)=>{
   const pieces=split100(rows.map(x=>x.amount||1),amount,2);
   rows.forEach((r,i)=>add.set(r,pieces[i]));
  });
 });
 for(const r of buys){
  const inc=add.get(r)||0;if(!(inc>0))continue;
  const had=Object.hasOwn(r,'newN')&&Object.hasOwn(r,'oldN');
  ensure(r);
  const ratio=r.amount>0?Math.max(0,Math.min(1,(Number(r.newN)||0)/r.amount)):1;
  const newN=roundRub(inc*ratio),oldN=roundRub(inc-newN);
  r.amount=roundRub(r.amount+inc);r.newN=roundRub((Number(r.newN)||0)+newN);r.oldN=roundRub((Number(r.oldN)||0)+oldN);
  S.x8DovAlloc[r.id]={amount:inc,newN,oldN,had};
 }
 return true;
}
function applyDeposit(next){
 snap();
 stripDepositAlloc();
 S.dov=next;
 const rem=balance();
 if(rem>.004)distributeDeposit(rem);
 markDirty();closeModal();render();autoSave();
 const bal=balance();
 if(bal<-.005)toast('Не хватает '+rub(-bal)+'. Скорректируйте покупки или довнесение');
 else toast(rem>.004?'Довнесение распределено по покупкам':'Взнос пересчитан, ручные сделки сохранены',true);
}
// Keep the chart, text legend and hover labels on the same basis.
function syncLegend(){
 const legend=$('.demo-legend');if(!legend)return;
 x8PartsByPlan(breakdownRub()).forEach((p,i)=>{
  const v=S.x8mode==='current'?p.pb:S.x8mode==='plan'?PART_SHARE[p.k]:p.pa;
  legend.querySelectorAll('b')[i].textContent=num1(v)+'%';
 });
}
const reRender=render;
render=function(){reRender();syncLegend();autoSave()};
const previousSoft=softEffect;
softEffect=function(){previousSoft();syncLegend()};
const baseReallocate=x8ReallocateParts;
x8ReallocateParts=function(){
 if(S.manualPool){
  for(const r of S.recs){
   const key=x8PartKey(r.ccy,x8RecommendationPart(r));
   if(S.x8DisabledParts?.[key]&&r.status==='active'){r.status='excluded';r._x8PartExcluded=key}
   if(r._x8PartExcluded&&!S.x8DisabledParts?.[key]){r.status='active';delete r._x8PartExcluded}
  }
 }else baseReallocate();
};
document.addEventListener('focusin',e=>{
 if(e.target.matches('[data-f=amount],[data-f=newN],[data-f=oldN]'))e.target._previous=JSON.stringify(S);
});
document.addEventListener('input',e=>{
 const field=e.target;
 if(field.matches('[data-rid][data-f=amount],[data-rid][data-f=newN],[data-rid][data-f=oldN]')){
  const id=field.dataset.rid;
  S.x8ManualRecs=S.x8ManualRecs||{};S.x8ManualRecs[id]=true;
  if(S.x8DovAlloc)delete S.x8DovAlloc[id];
  if(field.dataset.f==='amount'&&S.x8AutoAlloc?.[id]){S.x8AutoAlloc={};S.manualPool=true;}
 }
 if(field.matches('[data-m=bodyRich]'))field.dataset.edited='1';
 autoSave();
},true);
document.addEventListener('change',e=>{
 if(e.target._previous&&HIST.length)HIST[HIST.length-1]=e.target._previous;
 autoSave();
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-demo]'),a=el?.dataset.demo;
 if(!el)return;
 e.preventDefault();e.stopImmediatePropagation();
 switch(a){
 case 'save':report('draft');break;
 case 'back':go('overview');break;
 case 'metertip':if(x8Tip&&x8Tip._src===el)x8HideTip();else{x8ShowTip(el);if(x8Tip)x8Tip._src=el;}break;
 case 'cover':openDov();if(balance()<-.005){const i=$('#dovIn');if(i){i.value=fmt(roundRub(S.dov-balance()));i.focus();i.select();}}break;
 case 'undo':if(HIST.length){
  S=JSON.parse(HIST.pop());S.cat.open=false;S.ws=null;closeModal();closePop();x8HideTip();render();toast('Последнее изменение отменено')
 }break;
 case 'reset':openModal(`<h3>Вернуть исходный подбор?</h3><div class="demo-hint">Условия, сделки и письмо вернутся к первому варианту. Довнесение составит ${rub(initialDeposit)}.</div>${ft(cancelB(),'<button class="btn solid-blue" data-demo="restart">Сбросить</button>')}`);break;
 case 'restart':snap();S=initialState();S.x8DovAlloc={};S.x8ManualRecs={};S.initialDeposit=S.dov=initialDeposit;if(S.dov>0)distributeDeposit(balance());closeModal();render();scrollTo(0,0);break;
 }
},true);
window.addEventListener('click',()=>{autoSave();setTimeout(syncLegend,0)},true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  x8HideTip();
  if(S.cat?.open&&S.cat.fpop){e.preventDefault();e.stopImmediatePropagation();S.cat.fpop=null;renderCatalog();return;}
 }
 if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.demo-score')){e.preventDefault();openHealth('RUB');return;}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.meter[data-demo="metertip"]')){e.preventDefault();e.stopImmediatePropagation();x8ShowTip(e.target);if(x8Tip)x8Tip._src=e.target;return;}
 if((e.key==='Enter'||e.key===' ')&&S.cat.open&&e.target.matches?.('.ck[role="checkbox"],.ex[role="button"],.cat-bar .ch i[role="button"]')){e.preventDefault();e.target.click();return;}
 if(e.key==='Escape'&&!document.querySelector('#pdf,#ov,.menu,.dp-pop,.pop-pres,#x7cm')&&!S.cat.open&&!e.target.matches('input,textarea,select,[contenteditable]')){
  if(S.step==='send')go('overview');else report('draft');
 }
},true);
window.addEventListener('resize',()=>{if(S.cat?.fpop)placeFilterPop();});
document.addEventListener('paste',e=>{
 if(e.target.closest('[data-m=bodyRich]')){
  e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'));
 }
});
function loadProposal(data){
 if(ready)return;
 ready=true;
 if(data.state){
  S=data.state;S.mail.bodyHtml=safeLetter(S.mail.bodyHtml);
  S.x8DovAlloc=S.x8DovAlloc||{};S.x8ManualRecs=S.x8ManualRecs||{};
 }else{
  S.dov=data.amount||0;S.x8DovAlloc={};S.x8ManualRecs={};
  if(S.dov>0)distributeDeposit(balance());
 }
 for(const r of S.recs)if(r.manual)S.x8ManualRecs[r.id]=true;
 initialDeposit=S.initialDeposit??S.dov;S.initialDeposit=initialDeposit;
 Object.assign(PARTS.strat,{col:'#44818a'});PARTS.tact.col='#93ccc0';PARTS.wallet.col='#f1c195';
 render();initArrows();
 if(data.category){
  openCatalog();
  const cat={'Структурные продукты':'ИСП','Доверительное управление':'Стратегии ДУ','Автоследование':'Стратегии автоследования'}[data.category]||data.category;
  [...document.querySelectorAll('[data-c=open]')].find(el=>el.dataset.cat===cat)?.click();
 }
 report('auto');
}
window.addEventListener('message',e=>{
 if(e.source===parent&&e.data?.type==='init')loadProposal(e.data);
});
if(parent===window)location.replace('index.html');


// No client files are loaded in this demo. Show the related trade or service.
function viewAttachment(name){
 const owners=[...activeRecs(),...S.services].filter(r=>r.files.includes(name));
 const lines=owners.map(r=>r.pid?
  `<p>${esc(pv(r.pid).name)}<b>${r.dir==='buy'?'Купить':'Продать'} · ${money(r.amount,r.ccy)}</b></p>`:
  `<p>Услуга<b>${esc(r.name)}</b></p>`).join('');
 openModal(`<h3 style="overflow-wrap:anywhere">${esc(name)}</h3>
 <div class="summary-send">${lines}</div>
 <div class="demo-hint">Демо · Здесь показано, к чему относится вложение. Исходный документ не загружается.</div>
 ${ft('<button class="btn" id="remove-attachment">Убрать из письма</button>',okB('Закрыть','close'))}`);
 $('#remove-attachment').onclick=()=>{
  snap();for(const r of owners)r.files=r.files.filter(t=>t!==name);
  closeModal();render();toast('Вложение удалено');
 };
}


const baseSbHTML=sbHTML;
sbHTML=function(st,c){
 const tpl=document.createElement('template');tpl.innerHTML=baseSbHTML(st,c);
 tpl.content.querySelectorAll('.x8-ring-tag').forEach(tag=>{
  tag.style.left=(parseFloat(tag.style.left)/180*100).toFixed(2)+'%';
  tag.style.top=(parseFloat(tag.style.top)/180*100).toFixed(2)+'%';
 });
 return tpl.innerHTML;
};
const DEMO_ASSET_COLORS=['#3d7d78','#7faea6','#9db3c4','#d9b48c','#6c8b94','#b8c5c0','#a89787'];
x8FinalAssetLinear=function(F){
 const groups=new Map();
 for(const o of F.rows){const n=KIND[pv(o.pid).type]||pv(o.pid).type;groups.set(n,(groups.get(n)||0)+o.after*(RATE[o.c]||0));}
 if(F.free>0.5)groups.set('Свободные средства',F.free);
 return x8FinalLinearSummary([...groups].sort((a,b)=>b[1]-a[1]).map(([name,value],i)=>({name,value,color:DEMO_ASSET_COLORS[i%DEMO_ASSET_COLORS.length]})),F.total);
};
const baseX8SendScreen=x8SendScreen;
x8SendScreen=function(){
 const banner=X8_SEND_ASSETS.imgClipboard24202413561,foot=X8_SEND_ASSETS.imgClipboard24202413573;
 return baseX8SendScreen()
  .replace(`<div class="x8-send-banner"><img src="${banner}" alt="БКС Мир инвестиций"></div>`,'<div class="x8-send-banner demo-banner"><span class="demo-banner-brand">БКС <small>МИР ИНВЕСТИЦИЙ</small></span><span class="demo-banner-sub">Персональное финансовое предложение</span></div>')
  .replace(`<div class="x8-send-banner foot"><img src="${foot}" alt="Контакты БКС Мир инвестиций"></div>`,'<div class="x8-send-banner foot demo-banner-foot"><span>8 800 100-55-44 · звонки по России бесплатно</span><b>bcs.ru</b></div>');
};
