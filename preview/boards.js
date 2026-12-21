
const paths={
 home:'M3 10 12 3l9 7-2 10H5z M9 15q3 2 6 0',
 apps:'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
 users:'M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M3 20c0-7 14-7 14 0zM17 5a3 3 0 0 1 0 6m1 4q4 1 3 4',
 chart:'M4 3h16q1 0 1 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 1-2 M7 17v-2m5 2v-5m5 5V9M7 10l5-3 3 1 3-2',
 file:'M14 3H5v18h14V8z M14 3v6h5 M9 12h6m-6 4h5',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',
 mail:'M3 5h18v14H3z M3 6l9 7 9-7',
 plus:'M4 12h16M12 4v16', cross:'M5 5l14 14M5 19 19 5',next:'m9 6 6 6-6 6',back:'m15 6-6 6 6 6',down:'m6 9 6 6 6-6',check:'m4 12 5 5 11-11',arrow:'M3 12h18m-6-6 6 6-6 6',trend:'m3 17 7-7 4 4 7-8M15 6h6v6',
 search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0m-2 6 5 5',
 filter:'M3 7h3m5 0h10M3 17h10m5 0h3M6 4h5v6H6zM13 14h5v6h-5z',
 send:'M3 10 21 3l-7 18-3-8zM11 13 21 3',
 edit:'m4 16 13-13 4 4L8 20l-5 1ZM14 6l4 4',
 shield:'M12 3 4 6v5q0 7 8 10 8-3 8-10V6z M8 12l3 3 5-6',
 pulse:'M2 12h5l3-8 4 16 3-8h5',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4M7 14h2m2 0h2m2 0h2M7 17h2m2 0h2',
 stars:'M10 4q0 9 8 9-8 0-8 9 0-9-8-9 8 0 8-9zM18 2v7m-3.5-3.5h7',
 pie:'M10 3a9 9 0 1 0 11 11H10zM14 3v7h7a8 8 0 0 0-7-7Z',
 wallet:'M20 9V6H5a2 2 0 0 0-2 2v10q0 2 2 2h15v-5M3 8V5l13-3v4m5 4h-5a2.5 2.5 0 0 0 0 5h5z',
 clip:'m20 11-9 9a5.5 5.5 0 0 1-8-8l9-9a4 4 0 0 1 6 6L9 18a2.5 2.5 0 0 1-3-4l8-8',
 eye:'M2 12q10-16 20 0-10 16-20 0M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 reset:'M4 11a8 8 0 1 1 1 6M4 5v6h6', download:'M4 16v5h16v-5M12 3v12l5-5m-5 5-5-5'
};
const I=(k,w=18)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
const icon=k=>`<span class="icon">${I(k)}</span>`, dot=(c='var(--sea)')=>`<i class="dot" style="background:${c}"></i>`;
const badge=(s,c='')=>`<span class="pill ${c}">${s}</span>`;
const btn=(k,label,c='')=>`<span class="btn ${c}">${I(k,17)}${label}</span>`;
const tabs=(a,j=0)=>`<div class="tabs">${a.map((s,i)=>`<div class="${i===j?'on':''}">${s}</div>`).join('')}</div>`;
const row=(a,b,c='')=>`<div class="row ${c}">${[a,b].map(x=>x.startsWith("<")?x:`<span>${x}</span>`).join("")}</div>`;
const line=(k,s)=>`<span class="line">${I(k)}${s}</span>`;
const panel=(s,c='')=>`<div class="card ${c}">${s}</div>`;
const header=(name,sub,actions)=>`<div class="top"><div><h1>${name}</h1><p>${sub}</p></div><div class="flex">${actions}</div></div>`;
const rail=(sel=2)=>`<div class="rail col"><i><svg width="30" height="30" viewBox="0 0 30 30" stroke="white" fill="white"><path fill="none" stroke-width="1.7" d="M5 22 15 14 8 6M15 14l9-9M15 14l10 4M15 14l2 11"/>${[[5,22],[15,14],[8,6],[24,5],[25,18],[17,25]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===1?4:2.2}"/>`).join('')}</svg></i>${['home','users','file','apps','calendar','chart','filter'].map((k,i)=>`<i class="${sel===i?'active':''}">${I(k,22)}</i>`).join('')}<span class="avatar">МО</span></div>`;
const steps=['Обзор предложения','Проверка сделок','Письмо клиенту'];
const client=(stage)=>`<aside class="client col">
 <div class="flex grey">${I('back',15)}Клиенты</div>
 <div class="flex"><span class="avatar">ЕА</span><div><h2>Екатерина А.</h2><small>Профиль клиента</small></div></div>
 <div class="flex g6">${badge(dot()+'Активен','mint')}${badge('4 валюты','lime')}</div>
 ${panel([['Активы','10 340 000 ₽'],['В банке','790 807 ₽'],['У брокера','60 000 ₽'],['Лимит риска','35%']].map(([l,v])=>row(`<small>${l}</small>`,`<b>${v}</b>`)).join(''),'info')}
 <div><small>Инвестпрофиль</small><p style="font-size:14px;margin-top:5px">Умеренно агрессивный</p></div>
 <div class="eyebrow">Ребалансировка</div>
 <div class="steps">${steps.map((s,i)=>`<div class="step ${i<stage?'past':i===stage?'now':''}"><i>${i<stage?I('check',13):''}</i><div>${s}<small>${['7 000 000 ₽','16 рекомендаций','Предложение и PDF'][i]}</small></div></div>`).join('')}</div>
 ${panel(`${icon('pie')}<div>Итоговый портфель<small class="block">После сделок</small></div>${I('next',14)}`,'flex bottom')}</aside>`;
const app=(body,n=0,aside=client(n),sel=2)=>`<div class="window">${rail(sel)}${aside}<main class="col">${body}</main></div>`;
const gauge=(a,b,c,left,right)=>`<div><div class="gauge"><div style="width:${b}%"></div>${c?`<u style="left:${c}%"></u>`:''}<b style="left:${a}%"></b><i style="left:${b}%"></i></div>${row(`<span>${left}</span>`,`<span>${right}</span>`)}</div>`;
const kpis=()=>`<div class="grid kpis">${panel(`${row(line('pulse','Здоровье портфеля'),badge('+4,1','lime'))}<div class="big">9,2 <small>/ 10</small></div>${gauge(51,92,0,'Было 5,1','Хорошо')}`,'dark kpi')}
 ${panel(`${line('trend','Доходность за год')}<div class="big">20,3% <small>ожид.</small></div>${gauge(54.3,67.7,60,'Было 16,3%','Цель от 18%')}`,'kpi')}
 ${panel(`${line('shield','Риск портфеля · VaR')}<div class="big">5,2%</div>${gauge(25.5,13,87.5,'Было 10,2%','Лимит 35%')}`,'kpi')}</div>`;
const colors=['#62969b','#b0dcd2','#f4c394','#41646e','#aac1d9','#ecad9b','#bbc6bf'];
function ring(values,label,sub,w=132){
 let x=0;
 const arcs=values.map((n,i)=>{const a=`<circle cx="60" cy="60" r="52" pathLength="100" stroke="${colors[i]}" stroke-width="10" stroke-dasharray="${Math.max(.05,n-.75)} 100" stroke-dashoffset="${-x}" transform="rotate(-90 60 60)"/>`;x+=n;return a}).join('');
 return `<div class="ring"><svg width="${w}" height="${w}" viewBox="0 0 120 120" fill="none">${arcs}</svg><div><b>${label}</b><small>${sub}</small></div></div>`;
}
const parts=['Стратегия','Тактика','Кошелёк'],old=[36,49,15],after=[45,40,15];
const legend=(labels,nums)=>`<div class="col fill" style="gap:12px">${labels.map((v,i)=>row(`<span class="flex g6">${dot(colors[i])}${v}</span>`,`<b>${nums[i]}%</b>`)).join('')}</div>`;
const toggle=(on=true)=>`<i class="toggle ${on?'on':''}"></i>`;
const mini=(p,color='var(--sea)')=>`<div class="mini"><div style="width:${p}%;background:${color}"></div></div>`;
const foot=()=>panel(`<div><small>Покупка</small><b class="block">4 168 000 ₽</b></div><div><small>Продажа</small><b class="block">4 168 000 ₽</b></div><div><small>Остаток</small><b class="block">0 ₽</b></div><div class="flex">${btn('reset','Сбросить')}${btn('arrow','К проверке','black')}</div>`,'cta');


const navTabs=(i)=>tabs(['Обзор','Здоровье','Валюты <em>3</em>','Тарифы и услуги <em>3</em>','Описание','Рекомендации'],i);
const board={};
const amount=['2 520 000','3 430 000','1 050 000'],proposed=['3 150 000','2 800 000','1 050 000'];
board.overview=app(header('Ребалансировка','Рублёвая часть · 7 000 000 ₽　 /　 Довнесение 0 ₽',btn('edit','Изменить сумму')+btn('plus','Из каталога','black'))+navTabs(0)+kpis()+`<div class="grid split fill">
${panel(`${row('<h2>Состав портфеля</h2>',badge('RUB　⌄'))}
<div class="tbl alloc th"><span>Часть</span><span>Сейчас, ₽</span><span>После, ₽</span><span>Разница, ₽</span></div>
${parts.map((n,i)=>`<div class="tbl alloc"><span class="flex g6">${I('next',14)}${n}</span><span>${amount[i]}${mini(old[i],'#bdcdce')}</span><b>${proposed[i]}${mini(after[i])}</b><span class="${['positive','debit',''][i]}">${['+630 000','−630 000','0'][i]}</span></div>`).join('')}
${row('<small>Всего в рублях</small>','<b>7 000 000 ₽</b>')}`,'col between compact')}
${panel(`${row('<h2>Доли активов</h2>',I('pie'))}${tabs(['Сейчас','После','План'],1)}<div class="flex">${ring(after,'7 млн','рублей',121)}${legend(parts,after)}</div><div class="advice">${icon('check')}<div>Соответствует анкете<small>Все три части в пределах цели</small></div></div>`,'col between compact')}
</div>`+foot());
function classChart(name,prev,post,target){
 const names=['Инвестиции','Сбережения','Эксперименты'];
 return panel(`${row(`<h2>${name}</h2>`,badge(`${name==='Стратегия'?'36 → 45':'49 → 40'}%`,'mint'))}
 <div class="bars">${names.map((n,i)=>`<div><div class="pair"><b style="height:${prev[i]}%"><span>${String(prev[i]).replace('.',',')}%</span></b><b style="height:${post[i]}%"><span>${post[i]}%</span></b><i style="bottom:${target[i]}%"></i></div><small>${n}</small></div>`).join('')}</div>`,'col between');
}
board.health=app(header('Здоровье портфеля','Рублёвая часть · соответствие анкете клиента',btn('edit','Анкета клиента')+btn('back','К предложению','black'))+tabs(['Рубли','Доллары США','Юани','Евро'])+kpis()+row('<h2>Распределение внутри частей</h2>',`<div class="flex grey small">${dot('#cddcde')}Сейчас　${dot('#62969b')}После сделок　<span class="dash"></span>Анкета клиента</div>`)+`<div class="grid two fill">
 ${classChart('Стратегия',[17.9,82.1,0],[62,26,12],[62,26,12])}
 ${classChart('Тактика',[12,0,88],[64,20,16],[64,20,16])}</div>
 <div class="grid two">${panel(`${icon('wallet')}<div>Кошелёк<small class="block">1 050 000 ₽ · без изменений</small></div><span class="sp">${badge('15% из 15%','mint')}</span>`,'flex')}${panel(`${icon('pie')}<div>Диверсификация<small class="block">До сделок · недостаточная</small></div><span class="sp">${badge('Хорошая','lime')}</span>`,'flex')}</div>`);
const sale=[['Русский газ','2 569 000','448 000'],['БКС Дивидендные акции','21 000','279 000'],['Яндекс','8 000','102 000']];
const buy=[['ОФЗ X2','753 000','31 день'],['Энергия рынка','580 000','1 год'],['Защитный механизм','559 000','2 года'],['БКС Золото','76 000','3 года']];
const deals=(arr,isBuy=false)=>arr.map(([n,v,c],i)=>`<div class="tbl transaction ${!i&&!isBuy?'selected':''}"><span class="flex">${icon(isBuy?'plus':'trend')}<b>${n}</b></span><span>${v} ₽</span><small>${c}${isBuy?'':' ₽'}</small>${I('next',15)}</div>`).join('');
const field=(label,value,k='down')=>`<div><small>${label}</small>${row(`<span>${value}</span>`,k?I(k,15):'','input')}</div>`;
const editSale=()=>`${row('<h2>Русский газ</h2>',I('cross'))}
 ${field('Сумма продажи','2 569 000 ₽','edit')}
 ${row(`<div><small>Новые активы</small><h3>0 ₽</h3></div>`,`<div><small>Старые активы</small><h3>2 569 000 ₽</h3></div>`)}
 ${field('Вероятность сделки','Высокая','')}${field('Дата завода','18.12.2026','calendar')}
 <div class="caption col">${row('В портфеле','<b>3 017 000 ₽</b>')}${row('Останется','<b>448 000 ₽</b>')}</div>
 ${btn('check','Сохранить','black')}<div class="debit center">Исключить рекомендацию</div>`;
board.deal=app(header('Проверка сделок','Заполнено 16 из 16　 /　 Нераспределённый остаток 0 ₽',btn('back','К обзору')+btn('arrow','К письму','black'))+tabs(['Стратегия <em>9</em>','Тактика <em>7</em>','Кошелёк','Все сделки <em>16</em>'],1)+`<div class="grid split fill">${panel(`${row('<h2>Тактическая часть</h2>',badge('3 430 000 → 2 800 000 ₽','mint'))}
 <div>${row(badge('Продажа · 3','apricot'),'<small>2 598 000 ₽　 /　 Остаток</small>')}${deals(sale)}</div>
 <div>${row(badge('Покупка · 4','mint'),'<small>1 968 000 ₽　 /　 Срок</small>')}${deals(buy,true)}</div>
 <div class="advice">${line('clip','Презентации к покупкам')}${I('next')}</div>`,'col between')}
 ${panel(editSale(),'col between')}</div>`,1);
const mailBody=`<p>Здравствуйте, Екатерина Александровна!</p><p>Как и договаривались, отправляю предложение по ребалансировке вашего портфеля.</p><p>Предлагаю увеличить долю стратегии с 36% до 45% за счёт тактической части. В кошельке останется 1 050 000 ₽. Дополнительно вносить деньги не потребуется.</p><p>В приложении вы найдёте состав портфеля и список сделок. Готов обсудить их с вами по телефону.</p><p>С уважением,<br>ваш финансовый советник</p>`;
const email='e.aleksandrova@example.com',subject='Ребалансировка портфеля · 18 декабря';
const yesno=(label,on)=>row(`<span>${label}</span>`,toggle(on));
board.send=app(header('Отправка предложения','Екатерина А.　 /　 4 валюты · 16 сделок',btn('back','Назад')+btn('send','Отправить','black'))+
`<div class="grid fill" style="grid-template-columns:37% 1fr">
<div class="col">${panel(`${field('E-mail клиента',email,'edit')}${field('Шаблон письма','Ребалансировка портфеля')}`,'col')}
${panel(`${row(line('stars','ИИ-помощник'),toggle())}${row('Обращение',tabs(['На вы','На ты']))}${row('Уже обсуждали?',tabs(['Да','Нет']))}<div class="input grey">Что ещё учесть в письме?</div>${row('<small>0 / 200</small>',btn('stars','Сгенерировать'))}${line('reset','Вернуть исходный шаблон')}`,'col between fill settings')}
${panel(`${yesno('Запланировать звонок',true)}${row(line('calendar','21 дек, 11:00'),I('edit',15))}${row('Обсудить предложение',I('edit',15))}${yesno('Уведомлять о статусе в МИ',true)}`,'col settings')}</div>
${panel(`${row('<h2>Письмо клиенту</h2>',btn('eye','Просмотр'))}
${field('Тема',subject,'edit')}
<div class="flex format">${I('reset')}　<b>B</b>　<i>I</i>　<u>U</u>　${I('filter')}　≡　☷</div><div class="mailtext">${mailBody}</div>
${row(line('clip','Прикрепить файл'),`<small>${mailBody.replace(/<[^>]+>/g,'').length} / 4 000</small>`)}
<div class="advice">${icon('file')}<div>Ребалансировка.pdf<small>Предложение для клиента</small></div><span class="sp">${I('download')}</span></div>`,'col between')}</div>`,2);


const currencies=[['USD','Доллары США','20 000 $'],['CNY','Юани','100 000 ¥'],['EUR','Евро','3 000 €']];
board.currency=app(header('Валютная часть','В предложении 4 валюты из 4　 /　 ≈ 3 340 000 ₽ без рублей',btn('plus','Из каталога')+btn('back','К обзору','black'))+navTabs(2)+
`<div class="grid split fill">
${panel(`${row('<h2>Валюты предложения</h2>',badge('Все включены','mint'))}${currencies.map(([code,name,sum],i)=>`<div class="${!i?'chosen':''}" style="padding:14px;border-radius:12px">${row(`<div class="flex">${I(i?'next':'down')}<b>${name}</b></div>`,`<div class="flex">${sum}　${I('pulse')}${toggle()}</div>`)}
${!i?`<div class="grid two" style="margin:24px 0"><div><small>Ожид. доходность</small><h2>4,10%</h2></div><div><small>Риск · VaR</small><h2>12,00%</h2></div></div>${row(ring([65,23,12],'20 000','$',110),legend(parts,[65,23,12]))}<div style="margin-top:16px">${btn('edit','Открыть и изменить')}</div>`:''}</div>`).join('')}`,'col between')}
<div class="col">${panel(`<small>Итоговый портфель</small><div class="big" style="font-size:30px">10 340 000 ₽</div>${btn('pie','Посмотреть портфель')}`,'dark col')}
${panel(`<h2>Тарифы и услуги</h2>${['Трейдер · ИИР','Трейдер · ИИС','Интернет-трейдинг'].map(s=>row(`<span>${s}</span>`,I('next',15))).join('')}<small>Не влияют на здоровье портфеля</small>`,'col between fill')}
${panel(row('Описание портфеля',I('edit'))+row('Рекомендации',I('edit')),'col')}</div></div>`+foot());
const assets=['Автоследование','Облигации','Счета','Структурные продукты','Фонды','Страхование жизни','Акции'],weights=[30.2,18.9,14.4,12.5,12.3,7.9,3.8];
board.final=app(header('Итоговый портфель','После всех сделок · 4 валюты',btn('download','Скачать PDF')+btn('back','К обзору','black'))+`
<div class="grid two">${panel(`<small>Всего в рублях</small><div class="big">10 340 000 ₽</div>${row('Рубли','7 000 000 ₽')}${row('Валюты','≈ 3 340 000 ₽')}${mini(67.7,'var(--lime)')}`,'dark col between')}
${panel(`<h2>Активы портфеля</h2><div class="flex small">${ring(weights,'7','классов',151)}${legend(assets,weights.map(v=>String(v).replace('.',',')))}</div>`,'col tight')}</div>
${panel(`${row('<h2>Стратегия · Инвестиции</h2>',tabs(['Весь портфель','Только изменения']))}<div class="tbl detail th"><span>Продукт</span><span>Доля</span><span>Доходность</span><span>Риск</span><span>После сделок</span></div>
${[['Облигации Сбербанка','8,2','12','7,6','843 000'],['ИнвестКомпас','7,6','35','12','781 000'],['Дивидендная зарплата','1,8','7','12','185 000'],['Облигации Эталона','1','12','7,6','107 000'],['Сургутнефтегаз','0,3','20','14,2','36 000'],['БКС Золото','< 0,1','22','9,8','1 000']].map(([n,w,y,r,s],i)=>`<div class="tbl detail"><span>${n}　${i<2?badge('Новая','mint'):''}</span><span>${w}%</span><span>${y}%</span><span>${r}%</span><b>${s} ₽</b></div>`).join('')}`,'fill detail-card')}`);


const buyGroups=[['Инвестиции','17,9','62','1 624 000'],['Сбережения','82,1','26','199 000'],['Эксперименты','0','12','377 000']];
board.edit=app(header('Стратегическая часть','2 520 000 ₽ → 3 150 000 ₽　 /　 Доля после сделок 45%',btn('cross','Исключить')+btn('plus','Из каталога','black'))+
tabs(['Продать · 1 570 000 ₽','Купить · 2 200 000 ₽','Без изменений · 950 000 ₽','Исключённые'],1)+
`<div class="grid split fill">
${panel(`<h2>Покупки по целям</h2>${buyGroups.map(([n,b,a,v],i)=>`<div class="${!i?'chosen':''}" style="padding:14px;border-radius:12px">${row(`<div class="flex">${I(i?'next':'down')}<h3>${n}</h3></div>`,`<b>${v} ₽</b>`)}
<div class="flex" style="margin-top:12px"><small>${b}% → ${a}%</small><span class="fill">${mini(Number(a))}</span><small>План ${a}%</small></div>
${!i?`<div style="margin-top:16px">${row('<span>Облигации Сбербанка</span>',`<b>843 000 ₽</b>`,'input')}${row('ИнвестКомпас','<b>781 000 ₽</b>','input')}</div>`:''}
<div class="positive small" style="margin-top:12px">Альтернативы　→</div></div>`).join('')}`,'col between')}
${panel(`${row('<h2>ИнвестКомпас</h2>',I('cross'))}${field('Сумма покупки','781 000 ₽','edit')}${row('<div><small>Новые активы</small><h3>781 000 ₽</h3></div>','<div><small>Старые активы</small><h3>0 ₽</h3></div>')}${field('Вероятность','Высокая')}${field('Дата завода','18.12.2026','calendar')}${line('clip','Прикрепить презентацию')}${btn('check','Сохранить','black')}<div class="debit center">Исключить рекомендацию</div>`,'col between')}
</div>`+foot());
board.catalog=app(header('Каталог','Добавление инструментов и услуг в предложение',btn('back','К предложению'))+
row(`<div class="input grey fill" style="margin:0">${line('search','Найти продукт или услугу')}</div>`,btn('filter','Фильтры'))+
`<div class="grid two fill">
${[['Портфели','Для потенциального клиента','Модельные портфели'],['Рыночные инструменты','Акции','Облигации','Валюта','Драгметаллы','Нефть'],['БКС и партнёры','ПИФ','Стратегии ДУ','Автоследование','Форвардные контракты','ИСП','ИСЖ','ДСЖ','Ноты','Персональный брокер','Вклады','НСЖ'],['Услуги','Тарифы','Инструменты трейдинга','Автоконсультирование','Инвестидеи','CFD','Банковские услуги','Страхование','Прочие услуги']].map(([n,...l],i)=>panel(`${row(line(['pie','trend','apps','wallet'][i],`<h2>${n}</h2>`),I('next'))}<div class="tags">${l.map(v=>`<div>${v}</div>`).join('')}</div>`,'col')).join('')}</div>`+panel(`${line('plus','Добавлено 0 инструментов и услуг')}${btn('arrow','К наполнению','black')}`,'cta'));
const phoneHeader=(title,k='filter')=>row(I('back',20),`<h2>${title}</h2>`+I(k,20));
const phone=(body,cta)=>`<section class="phone"><div class="status row"><b>9:41</b><div class="island"></div><svg width="61" height="16" viewBox="0 0 61 16" fill="currentColor"><path d="M1 14v-4h3v4zm5 0V7h3v7zm5 0V4h3v10zm5 0V1h3v13zM22 6q8-8 16 0l-2 2q-6-6-12 0zm3 3q5-5 10 0l-2 2q-3-3-6 0zm3 3q2-2 4 0l-2 2z"/><rect x="41" y="3" width="18" height="10" rx="3" stroke="currentColor" fill="none"/><rect x="43" y="5" width="14" height="6" rx="1"/></svg></div>${body}<div class="mobfoot">${cta}<i></i></div></section>`;
const mob={};
mob.overview=phone(phoneHeader('Ребалансировка','apps')+row('Екатерина А.',badge('Рубли　⌄','mint'))+
panel(`${row('Сумма предложения',I('edit'))}<div class="big">7 000 000 ₽</div>${row('<small>Довнесение 0 ₽</small>','<small>4 валюты</small>')}`,'dark col')+
panel(`${row(line('pulse','Здоровье портфеля'),I('next'))}${row('<h2>5,1　→　9,2</h2>',badge('+4,1','lime'))}${gauge(51,92,0,'0','10')}`,'col')+
panel(`${row('<h3>Состав портфеля</h3>',I('plus'))}${tabs(['Сейчас','После','План'],1)}<div class="flex">${ring(after,'7 млн','рублей',110)}${legend(parts,after)}</div>`,'col')+row('<small>Нераспределённый остаток</small>','<b>0 ₽</b>'),btn('arrow','Проверить 16 сделок','black'));
mob.health=phone(phoneHeader('Здоровье портфеля','edit')+tabs(['RUB','USD','CNY','EUR'])+panel(`<div class="row">После сделок ${badge('Хорошо','lime')}</div><div class="big">9,2 <small>/ 10</small></div>${gauge(51,92,0,'Было 5,1','Стало 9,2')}`,'col dark')+
panel(`${row('Ожид. доходность','<b>20,3%</b>')}${gauge(54.3,67.7,60,'Было 16,3%','Цель от 18%')}${row('Риск · VaR','<b>5,2%</b>')}${gauge(25.5,13,87.5,'Было 10,2%','Лимит 35%')}`,'col')+
panel(`<h3>Соответствие анкете</h3>${parts.map((n,i)=>row(`<span class="flex">${dot(colors[i])}${n}</span>`,`<div class="flex">${old[i]} → ${after[i]}% ${badge('План '+after[i]+'%','mint')}</div>`)).join('')}`,'col'),btn('edit','Изменить распределение','black'));
mob.deal=phone(phoneHeader('Проверка сделок','search')+tabs(['Тактика','Стратегия','Кошелёк'])+row('Продажа · 3','<b>2 598 000 ₽</b>')+panel(`${row('Русский газ','<b>2 569 000 ₽</b>')}${row('БКС Дивидендные акции','21 000 ₽')}${row('Яндекс','8 000 ₽')}`,'col')+panel(`<div class="handle"></div>${row('<h2>Русский газ</h2>',I('cross'))}${field('Сумма продажи','2 569 000 ₽','edit')}${row('В портфеле','<b>3 017 000 ₽</b>')}${row('Останется','<b>448 000 ₽</b>')}${row('Вероятность','Высокая')}${row('Дата завода','18.12.2026')}<div class="debit center">Исключить рекомендацию</div>`,'col drawer'),btn('check','Сохранить','black'));
mob.send=phone(phoneHeader('Письмо клиенту','eye')+panel(`${field('Кому',email,'edit')}${field('Шаблон','Ребалансировка портфеля')}`,'col')+panel(`${row(line('stars','ИИ-помощник'),toggle())}${row('Обращение',tabs(['На вы','На ты']))}${row('Уже обсуждали?',tabs(['Да','Нет']))}${btn('stars','Сгенерировать')}`,'col settings')+panel(`${row(line('file','Ребалансировка.pdf'),I('download'))}${line('clip','Прикрепить файл')}`,'col')+`${yesno('Запланировать звонок',true)}${yesno('Уведомления о статусе в МИ',true)}`,btn('send','Отправить предложение','black'));
const flow=createFlow();
for(const key of ['portfolio','create','list']){board[key]='';mob[key]=''}


const labels={portfolio:'Текущий портфель',create:'Создание',overview:'Обзор',health:'Здоровье',edit:'Стратегия',catalog:'Каталог',currency:'Валюты',final:'Итоговый портфель',deal:'Сделки',send:'Отправка',list:'Предложения'};
board.mobile=`<div class="phones">${mob.overview}${mob.health}${mob.deal}</div>`;
board.more="";
const names={...labels,mobile:'Мобильные экраны',more:'Мобильная отправка и список'};
for(const [id,body] of Object.entries(mob)){
 board['mobile-'+id]=body;
 names['mobile-'+id]='Телефон · '+labels[id];
}
const stage=document.getElementById('stage'),picker=document.getElementById('picker');
picker.innerHTML=Object.entries(names).map(([id,name])=>`<a href="#${id}">${name}</a>`).join('');
function render(){
 const id=Object.hasOwn(board,location.hash.slice(1))?location.hash.slice(1):'portfolio';
 const key=id.replace('mobile-',''),dynamic=['portfolio','create','list'].includes(key);
 if(dynamic)board[id]=flow.draw(key,id.startsWith('mobile-'));
 if(id==='more')board.more='<div class="phones">'+mob.send+flow.draw('list',true)+'</div>';
 stage.innerHTML=`<div id="${id}" class="board">${board[id]}</div>`;
 const single=id.startsWith('mobile-'),width=single?420:id==='more'?960:1440,height=single?850:dynamic?stage.querySelector('.window').offsetHeight+74:930;
 flow.connect(id);
 const ratio=Math.min(1,Math.max(single?300:930,window.innerWidth)/width,single?(window.innerHeight-64)/height:1);
 Object.assign(stage.firstElementChild.style,{width:width+'px',height:height+'px',transform:`scale(${ratio})`});
 Object.assign(stage.style,{width:width*ratio+'px',height:height*ratio+'px'});
 for(const a of picker.children)a.classList.toggle('current',a.hash==='#'+id);
 picker.querySelector('.current').scrollIntoView({block:'nearest',inline:'nearest'});
}
window.onhashchange=()=>{flow.reset();render();window.scrollTo(0,0)};
window.onresize=()=>{if(!document.querySelector('.fwork')&&document.activeElement?.id!=='deposit')render()};
function fitBoard(){
 const w=stage.querySelector('.flow .window');
 if(!w)return;
 const b=stage.firstElementChild;
 b.style.height=w.offsetHeight+74+'px';
 stage.style.height=b.offsetHeight*b.getBoundingClientRect().width/b.offsetWidth+'px';
}
document.addEventListener('toggle',fitBoard,true);
document.fonts.ready.then(fitBoard);
if(innerWidth<740&&!location.hash.startsWith('#mobile-')&&mob[location.hash.slice(1)||'portfolio']!==undefined)history.replaceState(null,'','#mobile-'+(location.hash.slice(1)||'portfolio'));
render();

