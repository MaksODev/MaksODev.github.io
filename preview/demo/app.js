
'use strict';
const plural=n=>n%10===1&&n%100!==11?'сделка':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'сделки':'сделок';
const query=matchMedia('(max-width: 900px)'), work=document.querySelector('#work'), layer=document.querySelector('#layer');
const current=()=>location.hash==='#list'?'list':'portfolio';
const storeKey='advisorDemo.2'+(new URLSearchParams(location.search).has('example')?'.example':'');
let sent=[],draftState=null,editor=null,timer;
let actionPop=null,actionPopAnchor=null;
const escapeText=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function notify(text){
 const node=document.getElementById('notice');
 node.textContent=text; clearTimeout(timer);timer=setTimeout(()=>node.textContent='',3600);
}
function save(){
 try{sessionStorage.setItem(storeKey,JSON.stringify({sent,draftState,draft:s.draft}))}
 catch{notify('Данные доступны только до перезагрузки этой страницы')}
}
try{
 const cache=JSON.parse(sessionStorage.getItem(storeKey));
 if(cache){sent=cache.sent;draftState=cache.draftState;s.draft=cache.draft}
 else if(new URLSearchParams(location.search).has('example')&&current()==='list'){sent.push(offer());save()}
}catch{}
function draftCard(){return panel(row(line('edit','Черновик ребалансировки'),action('resume','Продолжить','flink')+action('drop','Удалить','flink')),'draftbar')}
function simulation(x){
 if(!sent.includes(x))return '';
 const menu=[], add=(key,t)=>menu.push(action(key+':'+x[0],t,'btn'));
 if(!x[6])add('read','Клиент открыл');
 else if(x[5]==='sent'){add('deal','Создать сделку');add('fail','Клиент отказался')}
 else if(['deal','part'].includes(x[5])){
  if(x[5]==='deal'&&x[3]>0)add('part','Исполнить часть');
  add('done','Исполнить всё');
 }
 if(x[6])add('replay','Сбросить статус');
 return `<section class="simulate"><small>Демо · Действия клиента</small><div class="flex">${menu.join('')}</div>${x[10]?`<p>${escapeText(x[10])}</p>`:''}</section>`;
}
function transition(x,k){
 if(!sent.includes(x))return;
 if(k==='replay'){x[6]=null;x[5]='sent'}
 else if(k==='read')x[6]=x[2];
 else if(x[6]&&['deal','part','done','fail'].includes(k))x[5]=k;
 let left=k==='part'?Math.floor(x[3]*50)/100:k==='done'?x[3]:0;
 for(const v of x[8]){v[2]=Math.min(left,v[1]);left=Math.max(0,Math.round((left-v[2])*100)/100)}
 x[4]=sum(x[8],v=>v[2]);
 s.filter='all';save();notify('Статус и показатели обновлены');
}
function modal(markup){
 closeActionMenu(false);
 layer.className='flow'+(query.matches?' phone':'');
 layer.innerHTML=markup||'';work.inert=!!markup;
 document.body.classList.toggle('locked',!!markup||!!editor);
 if(markup)layer.querySelector('#deposit,button')?.focus({preventScroll:true});
 if(layer.querySelector('#deposit')){calc();layer.querySelector('#deposit').focus();layer.querySelector('#deposit').select()}
}
function overview(){
 closeActionMenu(false);
 const m=query.matches,listMode=current()==='list';
 const body=head(listMode,m)+(m?`<div class="row mobileid">${action('sections',line('users','Екатерина А.')+I('next',14),'flink mobile-client','aria-label="Клиент и разделы платформы"')}${action(listMode?'export':'go:list',listMode?'Скачать историю':'Предложения и сделки','flink')}</div>`:'')+(listMode?list(m):portfolio(m));
 const footer=`<div class="demo-info"><span>${dot()} Демо · 18 декабря 2026</span>${action('reset','Начать заново','flink')}</div>`;
 work.innerHTML=`<div class="flow"><div class="window">${m?'':sidebar(listMode)}<main class="col ${m?'phone':''}">${body}${footer}${m?`<div class="sticky-create">${newButton()}</div>`:''}</main></div></div>`;
 syncRings();syncRail();requestAnimationFrame(syncRail);
}
function refresh(){
 closeActionMenu(false);
 const focused=document.activeElement?.dataset.do;
 const states=[...work.querySelectorAll('details')].map(e=>e.open);
 const filter=work.querySelector('.filters')?.scrollLeft;
 overview();
 work.querySelectorAll('details').forEach((el,i)=>el.open=states[i]||false);
 if(filter)work.querySelector('.filters').scrollLeft=filter;
 if(focused)work.querySelector(`[data-do="${CSS.escape(focused)}"]`)?.focus({preventScroll:true});
}
function route(){
 if(editor){editor.remove();editor=null}
 modal();overview();window.scrollTo(0,0);
}
function go(id){if(id===current())route();else location.hash=id}
function edit(resume){
 modal();
 const frame=document.createElement('iframe');editor=frame;
 frame.title='Ребалансировка';frame.id='editor';
 document.body.classList.add('locked');work.inert=true;

 frame.onload=()=>frame.contentWindow?.postMessage({type:'init',state:resume?draftState:null,amount:s.amount,category:s.category,search:location.search},'*');
 frame.src='editor.html'+location.search;document.body.append(frame);frame.focus();
}
function leaveToCase(e){
 if(!window.__STANDALONE__)return;
 e.preventDefault();
 try{if(window.opener&&!window.opener.closed){window.close();return}}catch{}
 if(history.length>1){history.back();return}
 window.close();
 setTimeout(()=>notify('Автономное демо: закройте вкладку, чтобы вернуться к кейсу'),60);
}
let railTip;
function showRailTip(el){
 hideRailTip();
 const tip=document.createElement('div');tip.className='rail-tip';tip.textContent=el.dataset.tip;
 document.body.append(tip);railTip=tip;
 const r=el.getBoundingClientRect(),t=tip.getBoundingClientRect();
 tip.style.left=Math.round(r.right+10)+'px';
 tip.style.top=Math.round(Math.max(8,Math.min(r.top+r.height/2-t.height/2,innerHeight-t.height-8)))+'px';
}
function hideRailTip(){railTip?.remove();railTip=null}
function closeActionMenu(restoreFocus=false){
 if(!actionPop)return;
 const anchor=actionPopAnchor;
 actionPop.remove();actionPop=null;actionPopAnchor=null;
 document.querySelectorAll('[data-do="menu"][aria-expanded="true"]').forEach(b=>b.setAttribute('aria-expanded','false'));
 if(restoreFocus&&anchor?.isConnected)anchor.focus({preventScroll:true});
}
function positionActionMenu(){
 if(!actionPop)return;
 if(!actionPopAnchor?.isConnected)return closeActionMenu(false);
 const r=actionPopAnchor.getBoundingClientRect();
 if(r.bottom<-20||r.top>innerHeight+20)return closeActionMenu(false);
 actionPop.style.maxHeight=Math.min(620,innerHeight-24)+'px';
 const pw=actionPop.offsetWidth,ph=actionPop.offsetHeight,gap=8;
 let left=innerWidth<=520?12:r.right-pw;
 left=Math.max(12,Math.min(innerWidth-pw-12,left));
 const belowTop=r.bottom+gap,belowSpace=innerHeight-12-belowTop,aboveSpace=r.top-gap-12;
 const above=belowSpace<Math.min(ph,360)&&aboveSpace>belowSpace,space=above?aboveSpace:belowSpace;
 actionPop.style.maxHeight=Math.max(220,Math.min(620,space))+'px';
 const h=actionPop.offsetHeight;
 let top=above?r.top-gap-h:belowTop;
 top=Math.max(12,Math.min(top,innerHeight-12-h,innerHeight-12));
 actionPop.style.left=Math.round(left)+'px';actionPop.style.top=Math.round(top)+'px';
}
function openActionMenu(anchor,focusFirst=false){
 if(actionPop)closeActionMenu(false);
 if(!anchor)return;
 anchor.setAttribute('aria-expanded','true');anchor.setAttribute('aria-controls','action-popover');
 const pop=document.createElement('div');
 pop.id='action-popover';pop.className='apop';pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','false');pop.setAttribute('aria-label','Действия');
 pop.innerHTML=actionMenuMarkup(current()==='list');
 document.body.append(pop);actionPop=pop;actionPopAnchor=anchor;
 positionActionMenu();
 (focusFirst?pop.querySelector('.apop-item'):pop.querySelector('#apop-search'))?.focus({preventScroll:true});
}
function filterActionMenu(value){
 if(!actionPop)return;
 const tokens=value.trim().toLowerCase().replaceAll('ё','е').split(/\s+/).filter(Boolean);
 let shown=0;
 actionPop.querySelectorAll('[data-apop-item]').forEach(b=>{
  const hit=!tokens.length||tokens.every(t=>b.dataset.filter.includes(t));
  b.hidden=!hit;if(hit)shown++;
 });
 actionPop.querySelectorAll('[data-apop-group]').forEach(g=>{
  g.hidden=![...g.querySelectorAll('[data-apop-item]')].some(b=>!b.hidden);
 });
 const reset=actionPop.querySelector('.apop-reset'),foot=actionPop.querySelector('[data-apop-foot]'),empty=actionPop.querySelector('[data-apop-empty]');
 if(foot)foot.hidden=!!reset?.hidden;
 if(empty)empty.hidden=shown>0;
 positionActionMenu();
}
function syncRail(){
 const sys=work.querySelector('.rail-sys'),h2=work.querySelector('.client h2');
 if(!sys||!h2)return;
 sys.style.marginTop='0px';
 const icon=sys.querySelector('.rail-btn svg');if(!icon)return;
 const delta=h2.getBoundingClientRect().top-icon.getBoundingClientRect().top;
 sys.style.marginTop=Math.max(-14,Math.min(240,delta))+'px';
}
window.addEventListener('message',e=>{
 if(!editor||e.source!==editor.contentWindow)return;
 const {step,items,state,deposit,note}=e.data||{};
 if(!['auto','draft','sent','exit'].includes(step))return;
 if(step==='exit'){route();return}
 if(!Array.isArray(items)||!items.every(t=>Array.isArray(t)&&t.length===4&&typeof t[0]==='string'&&!/[<>]/.test(t[0])&&t.slice(1).every(v=>Number.isFinite(v)&&v>=0)))return;
 if(step==='sent'){
  const x=offer(items,'sent',deposit);
  x[0]=String(8920006+sent.length);x[1]='55-'+(21883+sent.length);x[10]=note;
  sent.unshift(x);s.draft=null;draftState=null;
  Object.assign(s,{period:0,loss:0,group:0,filter:'all'});s.expanded.clear();s.metrics.clear();
  save();go('list');notify('Демо · Предложение добавлено в историю');
 }else{
  s.draft=offer(items,'draft',deposit);s.draft[0]='Черновик';s.draft[1]='—';
  draftState=state;save();
  if(step==='draft'){go('portfolio');notify('Черновик сохранён в этой вкладке')}
 }
});
function createOffer(category){
 if(s.draft)return modal(dialog('Продолжить черновик?',`<p>Ребалансировка · ${s.draft[8].length} ${plural(s.draft[8].length)}</p>`+action('resume','Продолжить','btn black')+action('drop','Удалить черновик','btn')));
 s.category=category||'';s.amount=0;modal(create());
}
document.addEventListener('input',e=>{if(e.target.id==='deposit')calc();if(e.target.id==='apop-search')filterActionMenu(e.target.value)});
document.addEventListener('keydown',e=>{
 if(actionPop){
  if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeActionMenu(true);return}
  const items=[...actionPop.querySelectorAll('.apop-item')].filter(b=>!b.hidden&&b.getClientRects().length);
  if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)&&items.length){
   e.preventDefault();const i=items.indexOf(document.activeElement);
   let n=e.key==='Home'?0:e.key==='End'?items.length-1:i<0?(e.key==='ArrowDown'?0:items.length-1):(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
   items[n].focus({preventScroll:true});return;
  }
  if(e.key==='Enter'&&e.target.id==='apop-search'){e.preventDefault();items[0]?.click();return}
 }else if(e.target.closest?.('[data-do="menu"]')&&e.key==='ArrowDown'){e.preventDefault();openActionMenu(e.target.closest('[data-do="menu"]'),true);return}
 if(editor||!layer.firstChild)return;
 if(e.key==='Escape')modal();
 if(e.key==='Enter'&&e.target.id==='deposit')layer.querySelector('[data-do=start]').click();
 if(e.key==='Tab'){
  const els=[...layer.querySelectorAll('button:enabled,input')];
  if(e.target===els.at(e.shiftKey?0:-1)){e.preventDefault();els.at(e.shiftKey?-1:0)?.focus()}
 }
});
document.addEventListener('focusin',e=>{if(actionPop&&!actionPop.contains(e.target)&&e.target!==actionPopAnchor)closeActionMenu(false)});
document.addEventListener('click',async e=>{
 if(actionPop){
  const inPop=e.target.closest('#action-popover');
  if(inPop&&e.target.closest('[data-apop-close]')){e.preventDefault();return closeActionMenu(true)}
  if(!inPop&&!e.target.closest('[data-do="menu"]'))closeActionMenu(false);
 }
 if(e.target.closest('[data-case-back]'))return leaveToCase(e);
 if(e.target.matches('.fshade')){modal();return}
 const b=e.target.closest('[data-do]');if(!b)return;
 const [k,v]=b.dataset.do.split(/:(.*)/),x=offers().find(a=>a[0]===v);
 if(actionPop&&k!=='menu')closeActionMenu(false);
 const flip=set=>set.has(v)?set.delete(v):set.add(v);
 switch(k){
 case 'sections':return modal(dialog('Разделы платформы',`<nav class="system-grid">${systemButtons('system-choice')}</nav>`));
 case 'system':if(layer.firstChild)modal();return notify(`Раздел «${v}» недоступен в рамках демо`);
 case 'menu':return actionPop?closeActionMenu(true):openActionMenu(b);
 case 'contacts':return modal(dialog('Контакты клиента',`<div class="contact-card">${row(line('users','Екатерина А.'),badge('Клиент с 2021 года','mint'))}${row('E-mail',idBtn('',email))}${row('Телефон',idBtn('','+7 900 000-00-00'))}${row('PFP ID',idBtn('','2398729'))}${row('CRM ID',idBtn('','55-20832'))}</div>`));
 case 'go':return go(v);
 case 'close':case 'cancel':return modal();
 case 'new':case 'again':return createOffer(v);
 case 'ccy':showCurrency(v);return modal(s.modal);
 case 'amount':layer.querySelector('#deposit').value=v;calc();return;
 case 'start':if(s.amount!==null)edit(false);return;
 case 'resume':return edit(true);
 case 'drop':return modal(dialog('Удалить черновик?',action('cancel','Отмена','btn')+action('erase','Удалить','btn black')));
 case 'erase':s.draft=null;draftState=null;s.filter='all';save();modal();break;
 case 'reset':return modal(dialog('Начать демо заново?','<span>Черновик и созданные в этой вкладке предложения будут удалены.</span>'+action('cancel','Отмена','btn')+action('restart','Начать заново','btn black')));
 case 'restart':sent=[];s.draft=null;draftState=null;save();modal();if(current()!=='portfolio')history.replaceState(null,'','#portfolio');location.reload();return;
 case 'open':flip(s.expanded);break;
 case 'metric':flip(s.metrics);break;
 case 'expand':s.metrics=s.metrics.size===3?new Set():new Set(['0','1','2']);break;
 case 'period':s.period=+v;s.filter='all';break;
 case 'filter':s.filter=v;break;
 case 'pdf':return modal(dialog('Предложение · PDF',details(x)+action('print','Печать / Сохранить PDF','btn black')));
 case 'print':window.print();return;
 case 'ticket':return modal(dialog('Заявка в Simple One',details(x)+'<small>Тестовая заявка. Данные не покидают браузер.</small>'+action('register:'+v,'Создать тестовую заявку','btn black')));
 case 'register':modal();notify('Демо · Заявка № '+v+' создана');return;
 case 'export':download();return;
 case 'copy':try{await navigator.clipboard.writeText(v);notify('Скопировано')}catch{const r=document.createRange();r.selectNodeContents(b);getSelection().removeAllRanges();getSelection().addRange(r)}return;
 case 'read':case 'deal':case 'part':case 'done':case 'fail':case 'replay':transition(x,k);break;
 default:if(['scope','unit','time','structure','detail','loss','group'].includes(k))s[k]=Number(v);
 }
 refresh();
 if(k==='filter')work.querySelector('.filters').scrollIntoView({block:'center'});
 if(k==='open'&&s.expanded.has(v))work.querySelector('[data-do="open:'+CSS.escape(v)+'"]')?.closest('article')?.scrollIntoView({block:'start'});
});
document.addEventListener('mouseover',e=>{const el=e.target.closest?.('.rail [data-tip]');if(el)showRailTip(el)});
document.addEventListener('focusin',e=>{const el=e.target.closest?.('.rail [data-tip]');if(el)showRailTip(el)});
document.addEventListener('mouseout',e=>{if(e.target.closest?.('.rail [data-tip]'))hideRailTip()});
document.addEventListener('focusout',e=>{if(e.target.closest?.('.rail [data-tip]'))hideRailTip()});
window.addEventListener('scroll',hideRailTip,{passive:true});
window.addEventListener('resize',()=>{syncRings();syncRail();positionActionMenu()},{passive:true});
window.addEventListener('scroll',e=>{if(actionPop&&!actionPop.contains(e.target))positionActionMenu();if(e.target?.classList?.contains('client'))syncRail()},{passive:true,capture:true});
document.fonts?.ready?.then(()=>syncRail());
window.onhashchange=route;
query.onchange=()=>{overview();layer.classList.toggle('phone',query.matches)};
document.getElementById('casebar').innerHTML=caseBar();
overview();

