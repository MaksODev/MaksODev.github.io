function createFlow(){

 const s={period:0,loss:0,group:0,filter:'all',expanded:new Set(),metrics:new Set(),scope:0,unit:0,time:0,structure:0,detail:0,amount:0,from:'portfolio',menu:false,modal:null,category:'',draft:null,sent:null};
 const FX={RUB:[1,'Рубли','₽','5,1','16,28','10,2'],USD:[100,'Доллары','$','6,4','4,1','12'],CNY:[11,'Юани','¥','6,9','3,2','8,4'],EUR:[80,'Евро','€','5,8','2,4','11,3']};
 const money=v=>v.toLocaleString('ru-RU',{maximumFractionDigits:2}), rub=v=>money(v)+' ₽', signed=v=>(v>0?'+':'')+rub(v),pct=v=>money(Math.round(v*10)/10)+'%', date=v=>v.split('-').reverse().join('.');
 const sum=(a,f)=>a.reduce((n,x)=>n+f(x),0);
 const group=(a,f)=>{const m=new Map();for(const x of a){const key=f(x);if(!m.has(key))m.set(key,[]);m.get(key).push(x)}return [...m]};
 const action=(act,label,cl='',attrs='')=>`<button type="button" class="${cl}" data-do="${act}" ${attrs}>${label}</button>`;
 const select=(key,a,i=s[key])=>`<div class="switch">${a.map((n,j)=>action(`${key}:${j}`,n,j===i?'on':'',`aria-pressed="${i===j}"`)).join('')}</div>`;
 const newButton=()=>action('new',I('plus')+'Создать предложение','btn black');
 const idBtn=(key,val)=>action('copy:'+val,key+' '+val+I('copy',13),'identifier','title="Скопировать"');
 const statuses={draft:'Черновик',sent:'Отправлено',deal:'Сделка создана',part:'Частично реализовано',done:'Реализовано',fail:'Не реализовано'};
 const status=k=>badge(dot()+statuses[k],'st-'+k);
 const current=()=>location.hash.replace(/^#(mobile-)?/,'');
 const mobile=()=>location.hash.startsWith('#mobile-');
 const go=id=>{s.menu=false;s.modal=null;location.hash=(mobile()&&Object.hasOwn(mob,id)?'mobile-':'')+id};
 const amountAt=x=>x[5]*FX[x[4]][0];
 const holdings=demopositions.filter(x=>x[5]);
 // Each trade stores instrument, planned purchases, filled purchases and sales in RUB.
 const initialTrades=demopositions.filter(x=>x[6]||x[7]).map(x=>[x[0],x[6],0,x[7]]);
 const offer=(items=initialTrades,st='sent',deposit=0)=>['8920006','55-21883','2026-12-18',sum(items,x=>x[1]),0,st,null,'Ребалансировка',items,deposit];
 // Normalize each historical plan using the line items, never the deposit.
 const prior=demohistory.map(x=>{const a=x.slice();a[3]=sum(x[8],v=>v[1]);a[4]=sum(x[8],v=>v[2]);return a});
 const offers=()=>[...(s.draft?[s.draft]:[]),...(s.sent?[s.sent]:[]),...prior];
 function period(d){return s.period===2||(s.period===0?d>='2026-10-01'&&d<'2027-01-01':d>='2026-07-01'&&d<'2026-10-01')}
 function sidebar(list){
  return `<aside class="client col">${line('users','Карточка клиента')}<div class="flex"><span class="avatar">ЕА</span><div><h2>Екатерина А.</h2><small>Клиент с 2021 года</small></div></div>
   <div class="flex">${badge(dot()+'Активен','mint')}${badge('4 валюты','lime')}</div>
   ${panel(row('<small>Активы</small>','<b>10 340 000 ₽</b>')+row('<small>Лимит риска</small>','<b>35%</b>')+row('<small>Профиль</small>','<b>Умеренно<br>агрессивный</b>'),'info')}
   <div class="eyebrow">Работа с клиентом</div><div class="col flinks">
   ${action('go:portfolio',line('wallet','Текущий портфель'),list?'':'on')}
   ${action('go:list',line('file','Предложения и сделки'),list?'on':'')}
   </div><div class="col bottom">${idBtn('PFP ID','2398729')}${idBtn('CRM ID','55-20832')}${action('contacts',line('mail','Контакты клиента'),'btn')}</div></aside>`;
 }
 const head=(list,m)=>m?row(action('go:'+(list?'portfolio':'list'),I(list?'back':'file',21),'','aria-label="Сменить раздел"'),`<h2>${list?'Предложения и сделки':'Текущий портфель'}</h2>`+action('menu',I('dots',22),'','aria-label="Действия"')):
 header(list?'Предложения и сделки':'Текущий портфель',list?['Октябрь — декабрь 2026','Июль — сентябрь 2026','Вся история клиента'][s.period]+'　 /　 Екатерина А.':'Екатерина А.　 /　 18 декабря 2026', (list?action('export',I('download')+'Скачать историю','btn'):'')+newButton()+action('menu',I('dots'),'btn','aria-label="Действия"'));
 const menu=()=>s.menu?`<div class="fmenu card col">${newButton()}${action('go:portfolio','Текущий портфель')}${action('go:list','Предложения и сделки')}${action('contacts','Контакты клиента')}${current()==='list'?action('export','Скачать историю'):''}${action('menu','Закрыть','grey')}</div>`:'';

 function portfolio(m){
  const cc=Object.keys(FX), currency=cc[s.scope-1], items=holdings.filter(x=>!currency||x[4]===currency), total=sum(items,amountAt);
  const scope=select('scope',['Весь портфель',...cc]);
  const shown=v=>s.unit?money(v/100)+' $':rub(v);
  const balance=panel(row(line('wallet','Стоимость активов'),select('unit',['₽','$']))+`<div class="big">${shown(total)}</div>`+row(badge('+'+shown(Math.round(total*(s.time ? .0012 : .0731))),'lime'),select('time',['За всё время','Сегодня'])),'dark kpi');
  const free=panel(line('chart','Свободные средства')+[['В банке',790807],['У брокера',60000]].map(([l,v])=>row(`<small>${l}</small>`,`<h2>${rub(v)}</h2>`)).join('')+'<small>Доступно в рублях</small>','kpi');
  const health=panel(row(line('pulse','Здоровье портфеля'),badge('Из 10','mint'))+`<div class="healthline">${cc.map(k=>action('ccy:'+k,`<small>${k}</small><b>${FX[k][3]}</b>${mini(Number(FX[k][3].replace(',','.'))*10,k==='RUB'?'#dca366':'#679999')}`)).join('')}</div>`+action('ccy:'+(currency||'RUB'),line('next','Риск и доходность'),'flink'),'kpi');
  const keys=[x=>x[2],x=>({'Счет':'Счета','ПИФ':'Фонды','СП: прочее':'Структурные продукты','ИСЖ':'Страхование','НСЖ':'Страхование'}[x[1]]||x[1]),x=>x[4]];
  const breakdown=fn=>group(items,fn).map(([name,arr])=>({name,arr,val:sum(arr,amountAt)})).sort((a,b)=>b.val-a.val);
  const data=breakdown(keys[s.structure]);
  const structure=panel(row('<h2>Структура портфеля</h2>',select('structure',['По потребностям','По активам','По валютам']))+
   `<div class="flex fchart">${ring(data.map(x=>100*x.val/total),money(total/1e6),'млн ₽',m?110:170)}<div class="fill">${data.map(({name,val},i)=>`<div class="allocrow"><span>${dot(colors[i])} ${name}</span><b>${pct(100*val/total)}</b><span>${rub(val)}</span></div>`).join('')}</div></div>`,'structure');
  const advice=panel(row(line('stars','Что стоит проверить'),I('trend'))+`<h2>Стратегия ниже цели на 9 п. п.</h2><small>В рублях на стратегию приходится 36%. По анкете клиента цель — 45%.</small>${row('Сейчас','2 520 000 ₽')}${mini(80)}${row('Цель','3 150 000 ₽')}${mini(100,'#20484d')}`+action('new',line('arrow','Перераспределить 630 000 ₽'),'flink'),'col advice-flow');
  const detail=panel(row('<h2>Детализация портфеля</h2>',select('detail',['Потребности','Активы','Счета и договоры','Валюты']))+
   `<div class="drow grey"><span>Группа</span><span>Позиций</span><span>Доля</span><span>Сумма в ₽</span></div>`+
   breakdown([keys[0],keys[1],x=>x[3],keys[2]][s.detail]).map(({name,arr,val})=>`<details><summary class="drow">${line('next',name)}<span>${arr.length}</span><span>${pct(100*val/total)}</span><b>${rub(val)}</b></summary>${arr.map(x=>row(`<span>${x[0]}</span>`,`<b>${money(x[5])} ${FX[x[4]][2]}</b>`)).join('')}</details>`).join(''),'detailflow');
  const draft=s.draft?panel(row('Незавершённое предложение',action('resume','Продолжить','flink'))):'';
  return draft+scope+(m?balance+health+structure+advice+free+detail:`<div class="grid kpis">${balance+free+health}</div><div class="grid split">${structure+advice}</div>${detail}`);
 }

 function earnings(m){
  const data=democlosed.filter(x=>period(x[5])), net=a=>sum(a,x=>x[2]), avg=a=>pct(sum(a,x=>x[3])/a.length);
  const positive=data.filter(x=>x[2]>0), negative=data.filter(x=>x[2]<0);
  const rows=s.loss?negative:positive,total=net(rows), prev=net(democlosed.filter(x=>x[5]>='2026-07-01'&&x[5]<'2026-10-01'));
  const groups=group(rows,x=>x[s.group?0:1]).sort((a,b)=>Math.abs(net(b[1]))-Math.abs(net(a[1])));
  const title=select('group',['По типам','По позициям']);
  const summary=panel(row(line('trend','Результат клиента'),!s.period?badge('+'+pct(100*(net(data)-prev)/prev)+' к III кв.','lime'):'')+`<div class="big">${signed(net(data))}</div><small>По закрытым позициям · ${data.length}</small>`+
   [positive,negative].map((a,i)=>action('loss:'+i,row((i?'Убыток':'Прибыль')+' · '+a.length,`<b>${signed(net(a))}</b>`),'net '+(s.loss===i?'on':''))).join('')+row('<small>Среднее по позициям¹</small>',`<b>${avg(data)}</b>`),'dark col profit');
  const chart=ring(groups.slice(0,7).map(([,g],i)=>i===6?sum(groups.slice(6),v=>net(v[1]))/total*100:net(g)/total*100),money(total/1000)+' тыс.',s.loss?'убыток, ₽':'прибыль, ₽',m?122:142);
  const split=panel(row(`<h2>${s.loss?'Убыток':'Прибыль'} по ${s.group?'позициям':'типам продуктов'}</h2>`,title)+`<div class="flex decomposition">${chart}<div class="fill">
   <div class="gainrow grey"><span>${s.group?'Инструмент':'Тип · позиций'}</span><span>${s.group?'Период':'Доля'}</span><span>Сумма</span><span>${s.group?'Итог':'Среднее'}</span></div>
   ${groups.map(([k,a],i)=>`<div class="gainrow"><span title="${a.map(x=>x[0]).join(', ')}">${dot(colors[Math.min(6,i)])} ${k}${s.group?'':' · '+a.length}</span><span>${s.group?date(a[0][4]).slice(0,5)+' – '+date(a[0][5]).slice(0,5):pct(net(a)*100/total)+mini(net(a)*100/total,colors[Math.min(i,6)])}</span><b>${signed(net(a))}</b><span>${avg(a)}</span>${s.loss?'<small>Обсудить риск</small>':action('again:'+a[0][1],'Предложить','flink')}</div>`).join('')}</div></div>
   <div class="tastes"><small>Часто покупает</small>${badge('Облигации','mint')}${badge('Структурные продукты','mint')}<small>Пропускает</small>${badge('ДСЖ / НСЖ')}${badge('PRE-IPO')}</div>`,'col earn');
  return m?summary+`<details class="analyze"><summary>Разобрать результат ${I('down')}</summary>${split}</details>`:`<div class="grid gain">${summary+split}</div>`;
 }
 function metrics(all,m){
  const a=all.filter(x=>x[5]!=='draft'),n=a.length,read=a.filter(x=>x[6]),deals=a.filter(x=>['part','done','deal'].includes(x[5])).length,done=a.filter(x=>x[5]==='done').length;
  const plan=sum(a,x=>x[3]),fact=sum(a,x=>x[4]),last=read.map(x=>x[6]).sort().pop();
  const avg=read.length?money(sum(read,x=>(Date.parse(x[6])-Date.parse(x[2]))/86400000)/read.length)+' дн.':'—';
  const values=[
   ['chart','Дошли до сделки',deals/n,`${deals} из ${n}`,['Отправлено','Прочитано','Создана сделка','Куплено всё'].map((l,i)=>row(l,`<b>${[n,read.length,deals,done][i]}</b>`)).join(''),'deals','Показать сделки'],
   ['wallet','Куплено от плана',fact/plan,`${money(fact/1e6)} из ${money(Math.round(plan/10000)/100)} млн ₽`,row('План покупок',rub(plan))+row('Куплено',rub(fact))+row('Разница',rub(plan-fact)),'open','Сделки с остатком'],
   ['eye','Прочитано в МИ',read.length/n,`${n-read.length} не прочитано`,row('В среднем до открытия',avg)+row('Последнее открытие',last?date(last):'—')+row('Не прочитано',String(n-read.length)),'unread','Показать непрочитанные']
  ];
  return row('<h3>Работа с предложениями</h3>',action('expand',s.metrics.size===3?'Свернуть всё':'Развернуть всё','flink'))+`<div class="metricgrid">${values.map(([k,label,r,hint,more,filter,link],i)=>{
    const open=s.metrics.has(String(i)),val=i===2?`${read.length} из ${n}`:Math.round(100*r)+'%';
    return panel(action('metric:'+i,row(line(k,label),I('down',16))+row(`<h2>${val}</h2>`,`<small>${hint}</small>`)+mini(100*r,['#76a3a6','#a2cbbf','#eaae79'][i]),'metric',`aria-expanded="${open}"`)+(open?`<div class="extra col">${more}${action('filter:'+filter,link,'flink')}</div>`:''),'metriccard')
   }).join('')}</div>`;
 }
 const matches=(a,k)=>a.filter(x=>({all:true,deals:['deal','part','done'].includes(x[5]),unread:!x[6]&&x[5]!=='draft',open:x[4]<x[3]&&['part','deal'].includes(x[5])}[k]??(x[5]===k)));
 const titleOf=x=>x[7]==='Ребалансировка'?x[7]+' · '+x[8].length+' сделок':x[8].map(v=>v[0]).join(', ');
 function details(x){
  return `<div class="col fdetail">${row('<b>'+x[7]+'</b>',date(x[2]))}<div class="flex">${idBtn('PFP',x[0])}${idBtn('CRM',x[1])}</div>${x[7]==='Ребалансировка'?row('Довнесение',rub(x[9]))+row('Продать',rub(sum(x[8],v=>v[3]||0)))+row('План покупок',rub(x[3]))+row('Остаток после сделок',rub(x[9]+sum(x[8],v=>v[3]||0)-x[3])):''}${x[8].map(([name,buy,fact,sell])=>row(`<span>${name}</span>`,`<b>${sell?'Продать '+rub(sell):'Куплено '+rub(fact)+' из '+rub(buy)}</b>`)).join('')}</div>`;
 }
 function list(m){
  const all=offers().filter(x=>period(x[2])), rows=matches(all,s.filter);
  const filters=Object.entries({all:'Все',...statuses,deals:'Со сделкой',open:'С остатком',unread:'Непрочитанные'}).filter(([k])=>k==='all'||statuses[k]||s.filter===k);
  const controls=`<div class="filters">${filters.map(([k,name])=>action('filter:'+k,`${k==='all'?'':dot()}${name} <b>${matches(all,k).length}</b>`,'st-'+k+(s.filter===k?' active':''))).join('')}</div>`;
  const table=rows.map(x=>{
    const [pid,crm,d,plan,fact,k,read]=x, open=s.expanded.has(pid),draft=k==='draft';
    const tools=draft?action('resume','Продолжить','flink')+action('drop','Удалить','flink'):action('ticket:'+pid,'Simple One','btn')+action('pdf:'+pid,I('file',16),'btn','title="PDF" aria-label="PDF"');
    return `<article class="${x===s.sent?'newrow':''}"><div class="frow"><div>${action('open:'+pid,titleOf(x),'titleoffer')}${x===s.sent?badge('Новое','lime'):''}<div class="flex">${idBtn('PFP',pid)}${idBtn('CRM',crm)}</div></div>
     <span>${date(d)}</span><div><b>${rub(plan)}</b><small class="block">Факт ${rub(fact)}</small></div><div>${status(k)}${mini(plan?100*fact/plan:0)}</div>
     <small>${read?'Прочитано '+date(read).slice(0,5):draft?'—':'Не прочитано'}</small><div class="flex">${tools}${action('open:'+pid,I('down',17),'btn',`aria-expanded="${open}" aria-label="Состав предложения"`)}</div></div>${open?details(x):''}</article>`;
  }).join('')||'<p class="empty">За выбранный период таких предложений нет</p>';
  const content=panel('<h2>Предложения</h2>'+controls+`<div class="frow grey"><span>Предложение</span><span>Дата</span><span>План / факт</span><span>Статус</span><span>В приложении</span></div>`+table,'ftable');
  return select('period',m?['IV кв. 2026','III кв. 2026','Всё время']:['IV квартал 2026','III квартал 2026','Всё время'])+
   (m?content+metrics(all,m)+earnings(m):earnings(m)+metrics(all,m)+content)+'<small>¹ Без взвешивания по сумме позиции. МИ — «Мир инвестиций». Демо на 18 декабря 2026 года.</small>';
 }

 paths.copy='M8 8h12v13H8zM4 16V4h11';
 paths.dots='M5 11h.5v.5H5zM12 11h.5v.5H12zM19 11h.5v.5H19z';
 function dialog(title,content,close='close'){
  return `<div class="fshade"><section role="dialog" aria-modal="true" aria-label="${title}" class="card col fdialog">${row(`<h2>${title}</h2>`,action(close,I('cross',22),'','aria-label="Закрыть"'))}${content}</section></div>`;
 }
 function create(){
  return dialog('Создать предложение',`<p class="grey">Екатерина А. · Ребалансировка портфеля</p>${s.category?badge(s.category,'mint'):''}
   <label>Сумма довнесения, ₽<input id="deposit" inputmode="numeric" autocomplete="off" value="${s.amount===null?'':money(s.amount)}" maxlength="18"></label>
   <div class="presets">${[0,500000,1000000,5000000].map(v=>action('amount:'+v,v?rub(v):'Без довнесения',v===s.amount?'on':'')).join('')}</div>
   <div class="totals col">${row('Текущий портфель',rub(10340000))}${row('После довнесения','<b id="ftotal">'+rub(10340000+s.amount)+'</b>')}<small id="fhint">При нулевом довнесении покупки оплачиваются из продаж.</small></div>
   <div class="flex fbuttons">${action('cancel','Отмена','btn')}${action('start','К ребалансировке'+I('arrow'),'btn black')}</div>`,'cancel');
 }
 function draw(id,m){
  const creating=id==='create',isList=id==='list'||creating&&s.from==='list';
  // Opening the list directly shows the post-send example. Client navigation uses pre-send history.
  if(isList&&!s.sent&&s.preview!==false&&!s.draft)s.sent=offer();
  const body=(isList?list:portfolio)(m), overlay=creating?create():s.modal||menu();
  const main=m?phone(head(isList,m)+`<div class="fscroll col">${body}</div>`,newButton()).replace('</section>',overlay+'</section>'):app(head(isList,m)+body,0,sidebar(isList),isList?2:1).replace('</main>',overlay+'</main>');
  return `<div class="flow">${main}</div>`;
 }
 function showCurrency(k){
  const [,name,sign,score,y,risk]=FX[k], val=sum(holdings.filter(x=>x[4]===k),x=>x[5]);
  s.modal=dialog('Здоровье портфеля',`<div class="switch">${Object.keys(FX).map(c=>action('ccy:'+c,c,c===k?'on':'')).join('')}</div>`+
    panel(row(name,badge(score+' / 10','lime'))+`<div class="big">${money(val)} ${sign}</div>${mini(+score.replace(',','.')*10,'var(--lime)')}`,'dark col')+
    row('Ожидаемая доходность',y+'%')+row('Риск портфеля · VaR',risk+'%')+row('Стоимость в рублях',rub(FX[k][0]*val))+newButton());
 }
 function download(){
  const csv=[['PFP ID','CRM ID','Дата','План','Факт','Статус','Открыто','Тип','Инструменты'],...offers().filter(x=>period(x[2])).map(([p,c,d,v,f,k,r,t,a])=>[p,c,d,v,f,statuses[k],r||'',t,a.map(z=>z[0]).join(', ')])].map(a=>a.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n');
  const a=document.createElement('a');a.download='proposals-2026.csv';a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 }
 function calc(){
  const input=document.querySelector('#deposit');if(!input)return;
  const v=input.value.replace(/\s/g,''),valid=/^\d+$/.test(v)&&Number(v)<=1e12;
  s.amount=valid?Number(v):null;
  if(valid)input.value=money(s.amount);
  document.querySelector('#ftotal').textContent=valid?rub(10340000+s.amount):'—';
  document.querySelector('#fhint').textContent=valid?(s.amount?'Новые деньги останутся в свободном остатке, пока вы не распределите их по сделкам.':'При нулевом довнесении покупки оплачиваются из продаж.'):'Введите целую сумму от 0 до 1 000 000 000 000 ₽';
  document.querySelectorAll('.presets button').forEach(b=>b.classList.toggle('on',valid&&+b.dataset.do.split(':')[1]===s.amount));
  document.querySelector('[data-do=start]').disabled=!valid;
 }
 function send(items,deposit){
  if(s.sent)prior.unshift(s.sent);
  s.sent=offer(items,'sent',deposit);
  const number=prior.length-demohistory.length;
  s.sent[0]=String(8920006+number);s.sent[1]='55-'+(21883+number);
  s.draft=null;s.period=0;s.filter='all';s.metrics.clear();s.expanded.clear();s.loss=0;s.group=0;s.preview=true;go('list');
 }
 function fresh(){
  const scroll=document.querySelector('.fscroll')?.scrollTop||0, focus=document.activeElement?.dataset.do;
  const opened=[...document.querySelectorAll('details')].map(e=>e.open);
  render();
  document.querySelectorAll('details').forEach((e,i)=>e.open=!!opened[i]);
  if(document.querySelector('.fscroll'))document.querySelector('.fscroll').scrollTop=scroll;
  const filter=document.querySelector('.filters .active');
  if(filter)filter.closest('.filters').scrollLeft=Math.max(0,filter.offsetLeft-140);
  fitBoard();if(focus)document.querySelector(`[data-do="${CSS.escape(focus)}"]`)?.focus({preventScroll:true});
 }
 function live(){
  if(s.saved){s.saved.showModal();return}
  const host=document.createElement('dialog');host.className='fwork';
  host.innerHTML=`<div class="row"><b>Ребалансировка · 1.0.4</b>${action('finish','Сохранить черновик и выйти','btn')}</div><iframe title="Ребалансировка 1.0.4" src="local-only/rebalance.html?entry=${s.amount}&category=${encodeURIComponent(s.category)}"></iframe>`;
  document.body.append(host);host.showModal();
  const frame=host.querySelector('iframe');
  function receive(e){
   if(e.source!==frame.contentWindow||!['sent','draft'].includes(e.data?.step))return;
   const items=e.data.items;
   if(!Array.isArray(items)||!items.every(x=>Array.isArray(x)&&x.length===4&&typeof x[0]==='string'&&!/[<>]/.test(x[0])&&x.slice(1).every(Number.isFinite)))return;
   s.modal=null;if(e.data.step==='draft')s.saved=host;else s.saved=null;
   host.close();
   if(e.data.step==='sent')send(items,Number(e.data.deposit)||0);
   else{s.draft=offer(items,'draft',Number(e.data.deposit)||0);s.draft[0]='Черновик';s.draft[1]='—';s.preview=false;go('portfolio');fresh()}
  }
  window.addEventListener('message',receive);
  host.dispose=()=>{window.removeEventListener('message',receive);host.remove()};host.onclose=()=>{if(s.saved!==host)host.dispose()};
  host.querySelector('button').onclick=()=>frame.contentWindow.postMessage('draft','*');
  host.oncancel=e=>{e.preventDefault();host.querySelector('button').click()};
 }
 document.addEventListener('input',e=>{if(e.target.id==='deposit')calc()});
 document.addEventListener('keydown',e=>{
  if(document.querySelector('.fwork[open]'))return;
  if(e.key==='Escape'){if(current()==='create')go(s.from);else if(s.menu||s.modal){s.menu=false;s.modal=null;fresh()}}
  if(e.key==='Enter'&&e.target.id==='deposit')document.querySelector('[data-do=start]').click();
 });
 document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-do]');if(!b||b.closest('.fwork'))return;
  const [k,v]=b.dataset.do.split(/:(.*)/),x=offers().find(a=>a[0]===v);
  const flip=set=>set.has(v)?set.delete(v):set.add(v);
  if(k!=='menu')s.menu=false;
  switch(k){
   case 'close':s.modal=null;break;
   case 'menu':s.menu=!s.menu;break;
   case 'contacts':s.modal=dialog('Контакты клиента',row('Екатерина А.',idBtn('',email))+newButton());break;
   case 'ccy':showCurrency(v);break;
   case 'go':if(v==='list'&&current()==='portfolio')s.preview=false;if(v===current()){fresh();return}go(v);return;
   case 'new':case 'again':if(s.saved){s.modal=dialog('Есть черновик','<p>Можно продолжить работу или удалить черновик и начать заново.</p>'+action('resume','Продолжить','btn black')+action('drop','Удалить черновик','btn'));break} s.from=current()==='list'?'list':'portfolio';s.category=v||'';s.amount=0;go('create');return;
   case 'cancel':go(s.from);return;
   case 'amount':document.querySelector('#deposit').value=v;calc();return;
   case 'start':if(s.amount===null)return;if(s.saved)return live();if(s.amount||s.category||!location.search.includes('slides'))return live();go('overview');return;
   case 'resume':s.modal=null;return live();
   case 'drop':s.modal=null;s.draft=null;s.saved?.dispose();s.saved=null;break;
   case 'open':flip(s.expanded);break;
   case 'metric':flip(s.metrics);break;
   case 'expand':s.metrics=s.metrics.size===3?new Set():new Set(['0','1','2']);break;
   case 'period':s.period=+v;s.filter='all';break;
   case 'filter':s.filter=v;break;
   case 'pdf':s.modal=dialog('Предложение · PDF',details(x)+action('print','Печать / Сохранить PDF','btn black'));break;
   case 'print':window.print();return;
   case 'ticket':s.modal=dialog('Заявка в Simple One',details(x)+'<small>Предпросмотр заявки. Внешняя система не подключена.</small>');break;
   case 'export':download();break;
   case 'copy':try{await navigator.clipboard.writeText(v);b.textContent='Скопировано';setTimeout(fresh,1000)}catch{const r=document.createRange();r.selectNodeContents(b);getSelection().removeAllRanges();getSelection().addRange(r)}return;
   case 'sent':return send();
   case 'finish':return;
   default:s[k]=+v;
  }
  fresh();
  if(k==='filter')document.querySelector('.filters').scrollIntoView({block:'center'});
 });
 function connect(id){
  const key=id.replace('mobile-','');
  if(['portfolio','create','list'].includes(key)){
   if(document.querySelector('.fshade')){for(const child of stage.querySelectorAll('.flow main>*, .flow .phone>*, .flow aside'))if(!child.matches('.fshade'))child.inert=true}if(key==='create'){calc();document.getElementById('deposit').focus({preventScroll:true})}
   return;
  }
  const route={'К проверке':'deal','К письму':'send','К обзору':'overview','Из каталога':'catalog','Проверить 16 сделок':'deal','Отправить':'sent','Отправить предложение':'sent','Сохранить':key==='deal'?'send':'overview','Назад':'deal','Изменить сумму':'create','Здоровье':'health','Обзор':'overview','Валюты 3':'currency','Итоговый портфельПосле сделок':'final','Изменить распределение':'overview'};
  for(const el of stage.querySelectorAll('.btn,.tabs>div,.bottom,.phone .card,.steps .step')){
   const t=el.textContent.trim(),v=route[t]||(el.matches('.step')?['overview','deal','send'][[...el.parentElement.children].indexOf(el)]:t.startsWith('Здоровье портфеля')?'health':'');
   if(!v||v===key)continue;
   el.dataset.do=v==='sent'?'sent':'go:'+v;el.tabIndex=0;el.role='button';el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}};
  }
 }
 return {draw,connect,reset:()=>{s.menu=false;s.modal=null}};
}

