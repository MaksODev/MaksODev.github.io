/* Десктопные экраны, модалки и drawer */
const TIPS = {
  rb: 'Модуль подбирает перераспределение портфеля клиента под его инвестпрофиль и цели. Кликайте по карточкам инструментов и меняйте суммы — расчёт обновляется сразу.',
  health: 'Балл здоровья: насколько структура портфеля соответствует анкете клиента (0–10). Нажмите, чтобы увидеть расшифровку.',
  hl2: 'Ожидаемая доходность портфеля за год с учётом выбранных инструментов.',
  var: 'VaR — максимальные ожидаемые потери за период с вероятностью 95%.',
  div: 'Диверсификация: насколько риск распределён между классами активов.',
  sum: 'Сумма всех инструментов, которые советник предлагает клиенту, включая довнесение средств.',
  prob: 'Оценка вероятности покупки инструмента клиентом.',
  survey: 'Классы потребностей — ответы клиента в анкете сегментации.'
};
const pluralPos = n => { const m = n % 10, h = n % 100; return n + ' ' + (h > 10 && h < 20 ? 'позиций' : m === 1 ? 'позиция' : m > 1 && m < 5 ? 'позиции' : 'позиций'); };
const comma = (v, d = 2) => Number(v).toFixed(d).replace('.', ',');
const toneOf = id => BUCKETS.find(b => b.id === id).tone;
const recTag = p => p.rec === 'buy' ? '<span class="tag buy">Купить</span>' : p.rec === 'sell' ? '<span class="tag sell">Продать</span>' : '<span class="tag none">Без рекомендации</span>';
const dotsEl = (n, cls, max = 6) => `<span class="dots ${cls}">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
const yDots = y => clamp(Math.ceil(y / 10), 1, 6), rDots = r => clamp(Math.round(r / 12), 1, 6);
const termTxt = t => t >= 12 ? (t % 12 === 0 ? t / 12 + (t === 12 ? ' год' : ' года') : t + ' мес.') : t + (t === 6 ? ' месяцев' : t > 4 ? ' месяцев' : ' месяца');
const newTag = p => p.tags.includes('New') ? '<span class="tag new">New</span>' : '';
const iBtn = (ic, tip, act, extra = '') => `<button class="ibtn" data-tip="${tip}" data-act="${act}" ${extra}>${IC[ic]}</button>`;

/* ---------------- Ребалансировка ---------------- */
function psCard(p, i = 0) {
  const a = S.amounts[p.id];
  return `<div class="ps ${S.sel === p.id ? 'sel' : ''}" data-act="sel" data-id="${p.id}" style="animation-delay:${i * 40}ms">
    <div class="n">${esc(p.name)}</div>
    <div class="tg">${recTag(p)}${newTag(p)}${p.tags.filter(t => t !== 'New').map(t => `<span class="tag gray">${t}</span>`).join('')}</div>
    <div class="l">Сумма</div>
    <div class="in"><input class="fld ${a ? 'has' : ''}" data-amt="${p.id}" inputmode="numeric" placeholder="От 100 000 ₽" value="${a ? fmt(a) + ' ₽' : ''}" autocomplete="off"></div>
    <div class="st"><div>Доходность<b>${p.y}%</b>${dotsEl(yDots(p.y), 'gr')}</div><div>Риск<b>${p.r}%</b>${dotsEl(rDots(p.r), 'rd')}</div><div>Срок<b>${termTxt(p.t)}</b></div></div></div>`;
}
function bucketCol(b, i) {
  const ps = S.pos.filter(p => p.b === b.id);
  return `<div class="col" data-col="${b.id}"><div class="bk ${b.tone}" data-sk><h4>${b.name}</h4><div class="m" data-bm="${b.id}">${bkMeta(b)}</div><button class="add" data-act="alt-open" data-b="${b.id}" data-hint="Каталог">Добавить из альтернатив</button></div>
    ${ps.map((p, k) => psCard(p, i * 2 + k)).join('')}</div>`;
}
function bkMeta(b) {
  const tot = calc.total(), all = S.base * 0.25 * 4 / 1 + 0, s = b.sum + calc.bucketSum(b.id), tt = 10000000 + tot;
  const share = Math.round(s / tt * 100);
  return `<span>${rubC(s)}</span><i></i><span>${share}%</span><i></i><span>${pluralPos(S.pos.filter(p => p.b === b.id).length)}</span>`;
}
function selPanel() {
  const p = S.pos.find(x => x.id === S.sel);
  if (!p) return `<div class="sp-p glass"><div class="t">ВЫБРАННАЯ ПОЗИЦИЯ</div><div class="empty-sel"><div>${IC.list.replace('<svg', '<svg width="28" height="28"')}</div>Выберите карточку инструмента<br>в таблице слева</div></div>`;
  const a = S.amounts[p.id] || 0, prob = S.probability[p.id], pd = S.planDate[p.id], b = BUCKETS.find(x => x.id === p.b);
  const sel = (id, val, opts, key) => `<div class="sel-box" data-sb="${key}"><button class="fld ${val ? '' : 'ph'}" data-act="sb-toggle" data-key="${key}"><span>${val || 'Не выбрано'}</span>${IC.down}</button><div class="dd">${opts.map(o => `<button class="${o === val ? 'on' : ''}" data-act="sb-pick" data-key="${key}" data-val="${o}">${o}${IC.check}</button>`).join('')}</div></div>`;
  return `<div class="sp-p glass" data-sk><div class="t">ВЫБРАННАЯ ПОЗИЦИЯ</div>
   <div class="nm"><b>${esc(p.name.length > 46 ? p.name.slice(0, 44) + '…' : p.name)}</b><span>${b.name}</span></div>
   <div class="tg">${recTag(p).replace('Без рекомендации', 'Нет')}${newTag(p)}${p.tags.filter(t => t !== 'New').map(t => `<span class="tag gray">${t}</span>`).join('')}</div>
   <div class="f"><label class="lbl">Сумма</label><input class="fld" data-amt2="1" inputmode="numeric" placeholder="От 100 000 ₽" value="${a ? fmt(a) + ' ₽' : ''}"></div>
   <div class="f"><label class="lbl">Новые активы</label><input class="fld" data-new="1" inputmode="numeric" placeholder="0 ₽" value="${a ? fmt(a * .6) + ' ₽' : ''}"></div>
   <div class="f"><label class="lbl">Старые активы</label><input class="fld" data-old="1" inputmode="numeric" placeholder="0 ₽" value="${a ? fmt(a * .4) + ' ₽' : ''}"></div>
   <div class="f"><label class="lbl">Вероятность <span class="info" data-tip="${TIPS.prob}">${IC.info}</span></label>${sel(p.id, prob, ['Высокая', 'Средняя', 'Низкая'], 'prob')}</div>
   <div class="f"><label class="lbl">Плановая дата</label>${sel(p.id, pd, ['В течение недели', 'В течение месяца', 'В течение квартала', 'Через полгода'], 'date')}</div>
   <div class="tiles"><div class="tile"><small>Итоговая сумма</small><b data-t="tot">${rub(a)}</b></div><div class="tile"><small>Доля</small><b data-t="sh">${calc.proposed() ? Math.round(a / calc.proposed() * 100) : 0}%</b></div><div class="tile"><small>Ожидаемая доходность</small><b class="g">${comma(p.y / 10 + 0.1)}%</b></div><div class="tile"><small>Риск</small><b class="g">${comma(p.r / 4.6)}%</b></div></div>
   <div class="acts"><div class="sel-box pres-box"><button class="btn o" data-act="pres-open" data-hint="Презентация" aria-haspopup="true">Добавить презентацию ${IC.down}</button><div class="dd up">${PRES.map(([n, w]) => `<button class="${S.presList.includes(n) ? 'on' : ''}" data-act="pres-pick" data-val="${n}">${IC.pdf}<span>${n}<em>PDF · ${w}</em></span>${IC.check}</button>`).join('')}</div></div><button class="btn o" data-act="alt-sel">Выбрать замену из альтернатив</button><button class="btn r" data-act="del">Удалить</button></div></div>`;
}
function healthCols() {
  const prop = calc.proposed(), ny = 54 + (calc.yieldPct() - 5.23) * 6, nr = calc.riskPct();
  const col = (cur, flag, name, rub) => `<div class="hl-col"><div class="hl-top">${flag}<span>${name}</span><span class="heart" data-act="health-open" data-tip="${TIPS.health}" data-hint="Здоровье"><span data-b="hscore${rub ? '' : 'u'}">${rub ? comma(calc.health(), 1) : '9,2'}</span>${IC.heart}</span></div>
    <div class="hl-grid"><span></span><span class="h">Текущий</span><span class="h">Новый</span>
    <span class="r">Сумма</span><span class="chip o">6 млн.</span><span class="chip g" ${rub ? 'data-b="nsum"' : ''}>${rub ? comma(16.2 + prop / 1e6, 1) + ' млн.' : '16.2 млн.'}</span>
    <span class="r">Доходность</span><span class="chip o">14%${dotsEl(4, 'am')}</span><span class="chip g">${rub ? `<span data-b="ny">${Math.round(ny)}%</span>` : '54%'}${dotsEl(rub ? clamp(Math.round(ny / 10), 1, 6) : 6, 'gr')}</span>
    <span class="r">Риск (VaR)</span><span class="chip o">24%${dotsEl(2, 'rd')}</span><span class="chip g">${rub ? `<span data-b="nr">${nr}%</span>` : '24%'}${dotsEl(rub ? rDots(nr) : 2, 'rd')}</span></div></div>`;
  return col(0, FLAG.ru, 'Российский рубль', true) + col(0, FLAG.us, 'Доллар США', false);
}
function rebalance() {
  const m = Chart.model(S.range, calc.yieldPct());
  return `<div class="scr scr-rb"><div class="hd"><button class="back" data-act="back" aria-label="Назад">${IC.left}</button><h1>Ребалансировка</h1><span class="info" data-tip="${TIPS.rb}">${IC.info}</span><div class="sp"></div>
     <span class="cnt2" data-b="pres">Добавлено презентаций: ${S.pres} из 19</span><button class="btn" data-act="new-prop">Создать новое предложение</button><button class="btn p" data-act="go-send" data-hint="Дальше">Отправить клиенту</button></div>
   <div class="body" id="rbBody"><div class="rb"><div class="rb-l">
     <div class="row1">
       <div class="c-sum glass" data-sk><div class="t">Сумма предлагаемого портфеля <span class="info" data-tip="${TIPS.sum}" style="vertical-align:-3px">${IC.info}</span></div><div class="amt">${FLAG.ru}<span data-b="sum">${rubC(calc.proposed())}</span></div><div class="note">Переведено в рубли по курсу ЦБ на сегодня</div><button class="btn p" data-act="funds-open" data-hint="Довнесение">${IC.pencil}Изменить</button><hr><div class="prof">Инвестпрофиль клиента</div><div class="pv">${IC.check}Агрессивный: риск 45%</div></div>
       <div class="c-hl glass" data-sk><h3>Здоровье портфеля по валютам</h3><div class="hl-cols">${healthCols()}</div></div>
       <div class="c-fc glass" data-sk><div class="fc-top"><button class="tog ${S.ai ? 'on' : ''}" data-act="ai-tog" aria-label="Прогноз ИИ" data-hint="ИИ"></button><span class="nm">Прогноз ИИ</span><div class="segc" data-seg>${['week', 'month'].map(k => `<button class="${S.range === k ? 'on' : ''}" data-act="range" data-r="${k}">${k === 'week' ? 'Неделя' : 'Месяц'}</button>`).join('')}<span class="th"></span></div></div>
         <div class="fc-leg"><span class="a"><i></i>Текущий</span><span class="b"><i></i>Новый (прогноз)</span></div><div class="ch" id="chart"></div>
         <div class="fc-m"><b class="y" data-b="fy">${comma(calc.yieldPct())}%</b><small>Ожидаемая доходность</small><hr><b class="rk" data-b="fr">${calc.riskPct()}%</b><small>Риск (VaR)</small></div></div>
     </div>
     <div class="c-ruble glass"><div class="rh">${FLAG.ru}<h3>Российский рубль</h3><div class="sub">Здоровье валютной части <span class="heart" data-act="health-open"><span data-b="hscore2">${comma(calc.health(), 1)}</span>${IC.heart}</span></div><span class="cn3" data-b="npos">${pluralPos(S.pos.length)}</span></div>
       <div class="cols">${BUCKETS.map(bucketCol).join('')}</div></div>
   </div>
   <div class="rb-r"><div class="c-desc glass" data-sk><div class="t">Описание портфеля</div><div class="ta"><textarea id="desc" maxlength="4000" spellcheck="false">${esc(S.desc)}</textarea></div><div class="cn" data-b="dcnt">${S.desc.length} / 4000</div></div><div id="selp">${selPanel()}</div></div>
   </div></div><div class="layer"></div></div>`;
}
function mountRb() {
  const host = $('#chart'); if (!host) return;
  const ax = (S.range === 'week' ? ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'] : ['янв', 'мар', 'май', 'июл', 'сен', 'ноя', 'янв']).map(t => `<span>${t}</span>`).join('');
  Chart.mount(host, S.range, calc.yieldPct(), S.ai);
  host.insertAdjacentHTML('beforeend', `<div class="ch-ax">${ax}</div>`);
  seg($('.segc'));
}
function seg(el) { if (!el) return; const on = $('.on', el) || $('button', el), th = $('.th', el); if (!th) return; th.style.left = on.offsetLeft + 'px'; th.style.width = on.offsetWidth + 'px'; }

/* точечное обновление чисел без перерисовки */
function refreshRb(sourceId) {
  const prop = calc.proposed();
  setNum($('[data-b=sum]'), prop, v => rubC(v), 500);
  const set = (k, v) => { const e = $(`[data-b=${k}]`); if (e) e.textContent = v; };
  const ny = 54 + (calc.yieldPct() - 5.23) * 6;
  const hs = comma(calc.health(), 1);
  set('hscore', hs); set('hscore2', hs);
  set('nsum', comma(16.2 + prop / 1e6, 1) + ' млн.'); set('ny', Math.round(ny) + '%'); set('nr', calc.riskPct() + '%');
  set('fy', comma(calc.yieldPct()) + '%'); set('fr', calc.riskPct() + '%');
  pulse($('[data-b=fy]')); pulse($('[data-b=fr]'));
  BUCKETS.forEach(b => { const m = $(`[data-bm=${b.id}]`); if (m) m.innerHTML = bkMeta(b); });
  const chips = $$('.hl-col')[0]; if (chips) { const g = $$('.chip.g', chips); const dY = g[1] && $('.dots', g[1]); if (dY) dY.outerHTML = dotsEl(clamp(Math.round(ny / 10), 1, 6), 'gr'); const dR = g[2] && $('.dots', g[2]); if (dR) dR.outerHTML = dotsEl(rDots(calc.riskPct()), 'rd'); }
  Chart.update($('#chart'), calc.yieldPct(), S.ai);
  const p = S.pos.find(x => x.id === S.sel), a = p ? (S.amounts[p.id] || 0) : 0;
  const tt = $('[data-t=tot]'); if (tt) tt.textContent = rub(a); const ts = $('[data-t=sh]'); if (ts) ts.textContent = (prop ? Math.round(a / prop * 100) : 0) + '%';
}

/* ---------------- Модалки ---------------- */
function healthModal() {
  const tiles = [
    { h: 'Баллы здоровья', tip: TIPS.health, body: `<div class="cur">${FLAG.ru} Российский рубль</div><div class="sum">12 000 000 RUB → 12 000 000 RUB</div><div class="sc"><span style="color:var(--amber)">${IC.heart} 5,1</span><span class="badge mid">Средне</span><span class="ico" style="width:12px">→</span><span style="color:var(--green)">${IC.heart} ${comma(calc.health(), 1)}</span><span class="badge ok">Хорошо</span></div>` },
    { h: 'Ожидаемая доходность', tip: TIPS.hl2, body: `<div style="margin-top:22px;display:flex;align-items:center;gap:14px"><div><div class="big2 am">16,28%</div><span class="badge mid">Средне</span></div><span class="dm">→</span><div><div class="big2 gr">${comma(16.28 + (calc.yieldPct() - 5.23) * .4)}%</div><span class="badge ok">Хорошо</span></div></div>` },
    { h: 'Уровень риска портфеля (VaR)', tip: TIPS.var, body: `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:6px"><div><div class="big2 am" style="font-size:14px">VAR ${calc.riskPct() + 1}%</div><span class="badge mid">Средне</span><div class="dm" style="font-size:10px;margin-top:6px">Умеренно агрессивный</div></div><div><div class="big2 gr" style="font-size:14px">VAR ${calc.riskPct()}%</div><span class="badge ok">Хорошо</span><div class="dm" style="font-size:10px;margin-top:6px">Умеренно агрессивный</div></div></div>` },
    { h: 'Диверсификация', tip: TIPS.div, body: `<div style="display:flex;align-items:center;gap:12px;margin-top:22px"><span class="badge mid">Средне</span><span class="dm">→</span><span class="badge ok">Хорошо</span></div>` }
  ];
  const def = [[35, 40, 40], [25, 30, 30], [25, 15, 15], [15, 15, 15]], tot = calc.total();
  const shares = BUCKETS.map((b, i) => tot ? Math.round(calc.bucketSum(b.id) / tot * 100) : def[i][1]);
  const mx = Math.max(...def.map(d => d[0]), ...shares, 1), hh = v => Math.max(8, v / mx * 72);
  const bars = BUCKETS.map((b, i) => `<div class="hbg"><div class="pair"><div class="bar2 a" style="height:${hh(def[i][0])}px"><span class="v">${def[i][0]}% <span style="color:var(--orange)">${IC.info}</span></span></div><div class="bar2 b" style="height:${hh(shares[i])}px"><span class="v">${shares[i]}% <span style="color:var(--green)">${IC.check}</span></span></div></div><div class="nm">${b.name}</div><small>Ответ клиента в анкете ${def[i][2]}%</small></div>`).join('');
  const groups = HEALTH_ROWS.map((g, gi) => `<div class="hgrp ${S.healthOpen[gi] ? 'open' : ''}" data-g="${gi}"><button class="gh" data-act="hg" data-g="${gi}"><span class="nm">${IC.down}${g.name}<span class="badge ${g.badge[0]}">${g.badge[1]}</span></span><span class="c2">${g.n}</span><span class="c3">${g.from ? g.from + ' → ' : ''}${g.to}</span><span class="c4"></span></button>
    <div class="items">${g.items.map(r => `<div class="hr"><div class="nn"><b>${esc(r.n)}</b><small>${r.c}</small></div><span>${r.acc}</span><span>${r.q}</span><span class="gn">${r.inc}</span><span class="gn">${r.risk}</span><span class="recs ${r.rec[0]}">${r.rec[1]}</span><div class="am"><span>${r.f} → ${r.t}</span></div></div>`).join('')}</div></div>`).join('');
  return `<div class="m-head"><h3>Оценка здоровья части портфеля в российских рублях</h3><button class="m-x" data-act="close-modal" aria-label="Закрыть">${IC.close}</button></div>
   <div class="hh-tiles">${tiles.map((t, i) => `<div class="ht ${S.healthTile === i ? 'on' : ''}" data-act="htile" data-i="${i}" role="button" tabindex="0"><div class="h">${t.h}<span class="info" data-tip="${t.tip}">${IC.info}</span></div>${t.body}</div>`).join('')}</div>
   <div class="hh-sec">Соответствие портфеля классам потребностей <span class="info" data-tip="${TIPS.survey}" style="margin-left:6px">${IC.info}</span><button class="btn s" style="margin-left:auto" data-act="survey">Редактировать анкету сегментации</button></div>
   <div class="hh-chart"><div class="hh-leg"><div><i style="background:#8196ff"></i>Текущий <span class="badge mid">Средне</span></div><div><i style="background:#42e09a"></i>Предлагаемый <span class="badge ok">Хорошо</span></div></div><div class="hh-bars" id="hbars">${bars}</div></div>
   <div class="ht-head hr" style="background:none"><span>Договор / Инструмент</span><span>Счёт</span><span>Кол-во</span><span>Доход</span><span>Риск</span><span>Рекомендация</span><span style="text-align:right">Сумма</span></div>
   ${groups}`;
}
function fundsModal() {
  return `<div class="m-head"><h3>Довнесение средств</h3><button class="m-x" data-act="close-modal" aria-label="Закрыть">${IC.close}</button></div>
   <label class="lbl">Сумма текущего портфеля</label><div class="cur">${FLAG.ru} ${rubC(S.base)}</div><p class="help" style="margin-top:0">Переведено в рубли по курсу ЦБ на сегодня</p>
   <label class="lbl" style="margin-top:18px">Сумма довнесения</label><div class="fld" id="fundsF">${FLAG.ru}<input id="fundsI" inputmode="numeric" placeholder="0 ₽" value="${S.extra ? fmt(S.extra) + ' ₽' : ''}" autocomplete="off"></div>
   <div class="quick"><button data-act="fq" data-v="500000">+ 500 000</button><button data-act="fq" data-v="1000000">+ 1 000 000</button><button data-act="fq" data-v="5000000">+ 5 000 000</button></div><div class="err-t" id="fundsE"></div>
   <div class="ft"><button class="btn" data-act="close-modal">Отменить</button><button class="btn p" data-act="funds-apply">Применить</button></div>`;
}
function altModal(bid, repl) {
  const b = BUCKETS.find(x => x.id === bid);
  return `<div class="m-head"><h3>Подборка альтернативных инструментов: ${b.name}</h3><button class="m-x" data-act="close-modal" aria-label="Закрыть">${IC.close}</button></div>
   <div class="alt-t"><div class="alt-h"><span></span><span>Название</span><span>Тип</span><span>Инвестпрофиль</span><span>Риск (Var)</span><span>Качество</span><span>Доходность</span><span>Мин. сумма</span></div>
   ${ALTS.map(a => `<div class="alt-r ${a.locked ? 'lock' : ''} ${S.altPick === a.id ? 'on' : ''}" data-act="alt-pick" data-id="${a.id}"><span>${a.locked ? `<span class="lk" data-tip="${a.locked}">${IC.info}</span>` : `<span class="radio ${S.altPick === a.id ? 'on' : ''}"><i></i></span>`}</span>
     <div class="nn"><b>${esc(a.name)}</b><small>${a.code} ${a.tags.map(t => `<span class="tg ${t === 'ИИР' ? 'i' : t === 'Фокусный' ? 'f' : 'o'}">${t}</span>`).join('')}</small></div><span>${a.type}</span><span>${a.prof}</span><span>${a.risk}%</span><span><span class="qb ${a.q >= 80 || a.q === 10 ? 'g' : a.q > 0 ? 'a' : 'rr'}">${a.q}</span></span><span>${a.y}%</span><span>от ${fmt(a.min)} RUB</span></div>`).join('')}</div>
   <div class="ft"><span class="hint">${repl ? 'Выбранный инструмент заменит текущую позицию' : 'Инструмент добавится в категорию «' + b.name + '»'}</span><div><button class="btn" data-act="close-modal">Отменить</button><button class="btn p" data-act="alt-ok" ${S.altPick ? '' : 'disabled'}>Выбрать</button></div></div>`;
}

/* ---------------- Отправка ---------------- */
function sendScr() {
  const opt = (k, v, t) => `<div class="radio ${S[k] === v ? 'on' : ''}" data-act="rad" data-k="${k}" data-v="${v}"><i></i>${t}</div>`;
  return `<div class="scr scr-send"><div class="hd"><h1>Отправка предложения</h1><div class="sp"></div><button class="btn" data-act="go-rb">Назад</button><button class="btn p" data-act="do-send" data-hint="Готово">Отправить</button><button class="ibtn" data-act="go-rb" aria-label="Закрыть" style="width:41px;height:41px;border-radius:12px">${IC.close}</button></div>
   <div class="body" style="padding-bottom:20px;overflow:hidden"><div class="snd">
    <div class="panel glass" data-sk><div class="f-row"><label class="lbl">E-mail клиента</label><input class="fld mail" id="em" maxlength="99" value="${esc(S.email)}" autocomplete="off"><div class="cnt" data-c="em">${S.email.length} / 99</div></div>
      <div class="f-row"><label class="lbl">Шаблон письма</label><div class="sel-box" data-sb="tpl"><button class="fld" data-act="sb-toggle" data-key="tpl"><span>${S.tpl}</span>${IC.down}</button><div class="dd">${['Персональное финансовое предложение', 'Напоминание о встрече', 'Итоги ребалансировки'].map(o => `<button class="${o === S.tpl ? 'on' : ''}" data-act="sb-pick" data-key="tpl" data-val="${o}">${o}${IC.check}</button>`).join('')}</div></div></div>
      <div class="f-row"><label class="lbl">Тема письма</label><input class="fld" id="sj" maxlength="120" value="${esc(S.subj)}" autocomplete="off"><div class="cnt" data-c="sj">${S.subj.length} / 120</div></div>
      <div class="ai"><div class="ai-h">${IC.spark}ИИ-помощник<span class="sp"></span><span class="info" data-tip="Помощник составит текст письма по вашим вводным и подставит данные из предложения.">${IC.info}</span></div>
        <div class="ai-g"><div class="ai-o"><div class="q">Обращение к клиенту:</div>${opt('tone', 'vy', 'на вы')}${opt('tone', 'ty', 'на ты')}<hr><div class="q">Предложение обсуждалось с клиентом:</div>${opt('talked', 'yes', 'да')}${opt('talked', 'no', 'нет')}</div>
        <div class="ai-t"><textarea class="fld" id="aiT" maxlength="200" placeholder="Вы можете указать дополнительные условия или оставить поле пустым">${esc(S.hintText)}</textarea><span class="cn5" data-c="aiT">${S.hintText.length} / 200</span></div></div>
        <div class="ai-f"><button class="lnk" data-act="letter-reset">Вернуть исходный шаблон письма</button><button class="btn p s gen" data-act="gen" id="genBtn">${IC.spark}Сгенерировать</button></div></div>
      <div class="sw-c ${S.call ? 'on' : ''}" id="callC"><div class="sw"><span>Запланировать звонок</span><button class="tog ${S.call ? 'on' : ''}" data-act="tog" data-k="call" aria-label="Запланировать звонок"></button></div><div class="ex"><div><label class="lbl">Дата звонка</label><input class="fld" id="cd" value="${esc(S.callDate)}" ${S.call ? '' : 'tabindex="-1"'}></div><div><label class="lbl">Тема звонка</label><input class="fld" id="ct" maxlength="120" placeholder="Получить обратную связь от клиента по предложению" value="${esc(S.callTopic)}"></div></div></div>
      <div class="sw"><span>Получать уведомления о статусе предложения в МИ</span><button class="tog ${S.notify ? 'on' : ''}" data-act="tog" data-k="notify" aria-label="Уведомления"></button></div></div>
    <div class="col2"><div class="panel glass" style="flex:none;overflow:visible" data-sk><label class="lbl">Предложение для клиента</label><div class="f-file" data-act="file" data-n="Золотая жила.pdf">${IC.pdf}<span>Золотая жила.pdf<em>(1.18 ГБ)</em></span>${IC.ext}</div><label class="lbl" style="margin-top:14px">Приложенные файлы</label><div class="files" id="files">${(S.presList.length ? S.presList.map(n => n + '.pdf') : FILES).map((f, i) => `<div class="f-file x" data-act="file" data-n="${f}" data-i="${i}" style="animation-delay:${i * 50}ms">${IC.pdf}<span>${f.replace('.pdf', '')}<em>(1.18ГБ)</em></span>${IC.ext}</div>`).join('')}</div></div>
      <div class="ed glass" data-sk><div class="ed-t">${[['undo', 'undo', 'Отменить'], ['redo', 'redo', 'Повторить']].map(([c, i, t]) => `<button data-cmd="${c}" data-tip="${t}">${IC[i]}</button>`).join('')}<i></i>${[['bold', 'bold', 'Жирный'], ['italic', 'italic', 'Курсив'], ['foreColor', 'brush', 'Цвет текста']].map(([c, i, t]) => `<button data-cmd="${c}" data-tip="${t}">${IC[i]}</button>`).join('')}<i></i>${[['justifyLeft', 'alL'], ['justifyCenter', 'alC'], ['justifyRight', 'alR'], ['justifyFull', 'alJ']].map(([c, i]) => `<button data-cmd="${c}">${IC[i]}</button>`).join('')}<i></i>${[['insertUnorderedList', 'ul', 'Список'], ['insertOrderedList', 'ol', 'Нумерация'], ['indent', 'indent', 'Отступ'], ['outdent', 'outdent', 'Убрать отступ']].map(([c, i, t]) => `<button data-cmd="${c}" data-tip="${t}">${IC[i]}</button>`).join('')}<i></i><button data-cmd="removeFormat" data-tip="Очистить форматирование">${IC.clear}</button><button data-act="ed-help" data-tip="Горячие клавиши: Ctrl+B, Ctrl+I">${IC.help}</button></div>
        <div class="ed-b" id="edb" contenteditable="true" spellcheck="false">${S.letter}</div><div class="ed-c" data-c="edb">0 / 4000</div></div></div></div></div>
   <div class="snd-ok" id="sndOk"><div><div class="ck"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></div><h3>Предложение отправлено</h3><p>Клиент получит письмо и уведомление в МИ</p><div class="prog"><i id="progI"></i></div></div></div><div class="layer"></div></div>`;
}

/* ---------------- Клиент ---------------- */
const stCol = { done: 'var(--green)', no: 'var(--red)', part: 'var(--green)', draft: '#8f96ad', sent: 'var(--blue)', made: 'var(--amber)' };
const stDot = (k, t, n = 0) => `<span class="stt"><i class="dot" style="--c:${stCol[k]}"></i>${t}${n ? `<span class="pg">${Array.from({ length: 5 }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>` : ''}</span>`;
function proposalRow(q) {
  const keyMatch = { all: 1, draft: 'draft', sent: 'sent', made: 'made', no: 'no', part: 'part', done: 'done' };
  if (S.filter !== 'all' && q.status[0] !== S.filter) return '';
  const open = !!S.open[q.id], hasD = !!q.groups;
  return `<div class="pr ${open ? 'open' : ''} ${q.isNew ? 'new' : ''}" data-q="${q.id}"><div class="tr"><div class="nm"><b>Предложение</b><small>От ${q.date}</small></div>
    <div class="pb dm" style="font-size:12px">${q.prob || ''}</div><div class="mi ${q.mi[1]}">${q.mi[1] === 'sent' ? IC.mail : IC.check.replace('<svg', '<svg')}${q.mi[0]}</div><div style="color:var(--mu);font-size:12px">${q.arch}</div>
    <div>${stDot(q.status[0], q.status[1], q.status[2])}</div><div class="sm">${q.sum}<small>${q.fact}</small></div>
    <div class="rowa"><button class="ibtn" data-tip="Скачать PDF" data-act="pdf">${IC.pdf}</button>${open ? '' : q.status[0] === 'draft' ? `<button class="ibtn" data-tip="Редактировать" data-act="edit-q">${IC.pencil}</button>` : ''}<button class="ibtn tgl" data-act="qt" data-q="${q.id}" aria-label="Раскрыть">${IC.down}</button></div></div>
    ${hasD ? `<div class="detail"><div class="dt-in">${q.groups.map(g => `<div class="grp-t">${IC[g.ic]} ${g.n}</div>${g.rows.map((r, ri) => `<div class="ir"><div class="nm">${r.n}</div><div><div class="sel-box" data-sb="r${q.id}${g.n}${ri}"><button class="fld" data-act="sb-toggle" data-key="r${q.id}${g.n}${ri}"><span>${S.rowProb?.[r.n] || r.prob}</span>${IC.down}</button><div class="dd">${['Высокая', 'Средняя', 'Низкая'].map(o => `<button data-act="sb-pick" data-key="r${q.id}${g.n}${ri}" data-val="${o}" data-row="${r.n}">${o}${IC.check}</button>`).join('')}</div></div></div><div></div><div></div><div>${stDot(r.st[0], r.st[1])}</div><div class="sm">${r.sum}<small>${r.fact}</small></div><div class="rowa">${r.action && !(S.done && S.done[r.n]) ? `<button class="btn p" data-act="issue" data-n="${r.n}">Оформить</button>` : ''}</div></div>`).join('')}`).join('')}<div class="ft2">Предложение создал: ${q.author}</div></div></div>` : ''}</div>`;
}
function clientScr() {
  const filters = [['all', 'Все', ''], ['draft', 'Черновик', '#8f96ad'], ['sent', 'Отправлено', 'var(--blue)'], ['made', 'Сделка создана', 'var(--amber)'], ['no', 'Не реализовано', 'var(--red)'], ['part', 'Частично реализовано', 'var(--green)'], ['done', 'Реализовано', 'var(--blue2)']];
  const kp = [['conv', 'pct', 'i-or', 'Конверсия в сделку', '73%'], ['plus', 'trend', 'i-gr', 'Закрыл в плюс', '25 шт.'], ['minus', 'trendDn', 'i-rd', 'Закрыл в минус', '16 шт.'], ['often', 'clock', 'i-vi', 'Часто покупает', '10 шт.'], ['ign', 'eyeOff', 'i-gy', 'Игнорирует', '3 шт.']];
  const all = [...S.sent, ...PROPOSALS];
  const rows = all.map(proposalRow).join('') || `<div class="empty-sel" style="padding:40px">Нет предложений с таким статусом</div>`;
  return `<div class="scr scr-cl"><div class="cl"><nav class="rail glass" aria-label="Разделы">${[['cal', 'Календарь'], ['list', 'Задачи'], ['users', 'Клиенты'], ['dollar', 'Финансы'], ['bank', 'Банк']].map(([i, t], k) => `<button class="${k === 2 ? 'on' : ''}" data-tip="${t}" data-act="rail">${IC[i]}</button>`).join('')}<div class="sp"></div><button data-tip="Почта" data-act="rail">${IC.mail}</button><div class="av" data-tip="Профиль советника"><span class="bd">99+</span></div></nav>
   <nav class="side glass" data-sk>${[['О клиенте', 1], ['Активности', 1], ['Связанные интересы', 0], ['Предложения и сделки', 0, 1], ['Услуги', 0], ['Операции', 0], ['Отчётность', 0], ['Мероприятия', 1]].map(([t, ch, on]) => `<button class="${on ? 'on' : ''}" data-act="side" data-t="${t}">${t}${ch ? IC.down : ''}</button>`).join('')}</nav>
   <section class="main"><div class="cl-top"><span class="st"><i></i>Действующий, заведены активы</span><span>Создан ${CLIENT.since}</span></div>
    <div class="cl-h"><h2>${CLIENT.name}<span class="rus">RUS</span></h2><div class="acts">${[['pencil', 'Редактировать'], ['chat', 'Написать в чат'], ['mail', 'Написать письмо'], ['video', 'Видеозвонок'], ['phone', 'Позвонить'], ['link', 'Скопировать ссылку']].map(([i, t]) => `<button class="ibtn" data-tip="${t}" data-act="cact" data-t="${t}">${IC[i]}</button>`).join('')}<button class="ibtn" data-act="more" data-tip="Ещё">${IC.dots}</button></div></div>
    <div class="ids"><span data-act="copy" data-v="${CLIENT.pfp}"><b>PFP ID</b> ${CLIENT.pfp} ${IC.copy}</span><span data-act="copy" data-v="${CLIENT.master}"><b>Master ID</b> ${CLIENT.master} ${IC.copy}</span><span data-act="copy" data-v="${CLIENT.mdm}"><b>MDM ID</b> ${CLIENT.mdm} ${IC.copy}</span></div>
    <div class="cl-tt"><h3>Предложения и сделки</h3><button class="btn s" data-act="hist">Скачать историю</button></div>
    <div class="kpis">${kp.map(([k, i, c, t, v]) => `<button class="kpi glass" data-act="kpi" data-k="${k}" data-sk data-hint="Детали"><div class="h"><i class="${c}">${IC[i]}</i>${t}<span class="ar">${IC.right}</span></div><div class="v">${v}</div></button>`).join('')}</div>
    <div class="tb glass" data-sk><div class="fl">${filters.map(([k, t, c]) => `<button class="${k === 'all' ? 'all ' : ''}${S.filter === k ? 'on' : ''}" data-act="filt" data-k="${k}" style="--c:${c}">${c ? '<i></i>' : ''}${t}</button>`).join('')}</div>
     <div class="th2"><span>Наименование</span><span>Вероятность покупки</span><span>Статус в МИ</span><span>Архив в МИ</span><span>Статус</span><span style="text-align:right">План/Факт</span><span></span></div>
     <div id="prs">${rows}</div></div></section></div><div class="layer"></div></div>`;
}
function refreshRows() { const prs = $('#prs'); if (!prs) return; const all = [...S.sent, ...PROPOSALS]; prs.innerHTML = all.map(proposalRow).join('') || `<div class="empty-sel" style="padding:40px">Нет предложений с таким статусом</div>`; }

/* ---------------- Drawers ---------------- */
function drawerHtml(k) {
  const head = t => `<div class="dr-head"><button class="dr-x" data-act="close-drawer" aria-label="Закрыть">${IC.close}</button><h3>${t}</h3></div>`;
  const rec = (t, amber) => `<div class="dr-sec">Рекомендация</div><div class="rec ${amber ? 'amber' : ''}">${IC.info}<div>${t}</div></div>`;
  const tbl = (rows, loss) => `<table class="dtable"><thead><tr><th>Наименование</th><th>Открыто/Закрыто</th><th>Фин.рез</th></tr></thead><tbody>${rows.map((r, i) => `<tr class="${i >= 5 ? 'xtra' : ''}" ${i >= 5 ? 'hidden' : ''}><td>${i + 1}. ОФЗ ${26230 + i}</td><td class="d">20.02.2025<br>20.02.2026</td><td class="${loss ? 'loss' : 'gain'}">${loss ? '-' : '+'} 23 000 450 000 ₽<span class="sub">${loss ? '- 10%' : '+ 10%'}</span></td></tr>`).join('')}</tbody></table>`;
  if (k === 'conv') return head('Конверсия в сделку') + `<div class="dr-hero g"><div class="ring"><svg viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="52" fill="none" stroke-width="9"/><circle class="pg" cx="60" cy="60" r="52" fill="none" stroke-width="9" stroke-dasharray="326.7" stroke-dashoffset="326.7"/></svg><b data-cnt="73">0%</b></div><span class="lvl">Уровень: Высокий</span></div>
    <div class="dr-sec">Динамика за 12 месяцев</div><div class="dr-box"><div class="area-h" id="dyn"></div><div class="ax"><span>Сен 24</span><span>Март 25</span><span>Авг 25</span></div></div>
    <div class="dr-sec">По типам инструментов</div><div class="dr-box"><div class="bars-h">${[['Облигации', 85], ['ETF', 70], ['Акции', 65], ['Структурные продукты', 40]].map(([n, v]) => `<div><div class="row"><span>${n}</span><span>${v}%</span></div><div class="trk"><i data-w="${v}"></i></div></div>`).join('')}</div></div>
    ${rec('Клиент хорошо конвертируется в облигации и ETF. Рекомендуется предлагать консервативные инструменты с фиксированной доходностью.')}<button class="btn" style="width:100%;margin-top:18px" data-act="hist">Скачать историю операций</button>`;
  if (k === 'plus') return head('Закрыл в плюс') + `<div class="dr-hero g"><div class="big"><span data-cnt="25">0</span> инструментов</div><div class="dm" style="font-size:12px;margin-top:8px">Общая прибыль</div><div class="big acc" data-cnt="2450000" data-p="+" data-s=" ₽" style="font-size:24px">+0 ₽</div><div class="dm" style="font-size:12px;margin-top:8px">Средняя доходность</div><div class="big acc" style="font-size:18px">+9,8% годовых</div></div>
    <div class="dr-sec">Прибыльные инструменты</div><div class="dr-box">${tbl(Array.from({ length: 20 }), false)}<button class="more" data-act="more-rows">Показать все: 20 ${IC.down}</button></div>
    <div class="dr-sec">Средний срок удержания</div><div class="dr-box">${[['Облигации', '6 месяцев'], ['ETF', '5 месяцев'], ['Акции', '4 месяца'], ['Структурные продукты', '2 месяца']].map(([a, b]) => `<div class="kv"><span>${a}</span><span>${b}</span></div>`).join('')}</div>
    ${rec('Клиент предпочитает держать позиции 6–12 месяцев. Лучше всего работают облигации с высоким купоном.')}`;
  if (k === 'minus') return head('Закрыл в минус') + `<div class="dr-hero r"><div class="big"><span data-cnt="5">0</span> инструментов</div><div class="dm" style="font-size:12px;margin-top:8px">Общий зафиксированный убыток</div><div class="big acc" data-cnt="2450000" data-p="-" data-s=" ₽" style="font-size:24px">-0 ₽</div><div class="dm" style="font-size:12px;margin-top:8px">Средняя убыточность</div><div class="big acc" style="font-size:18px">-9,8% годовых</div></div>
    <div class="dr-sec">Убыточные инструменты</div><div class="dr-box">${tbl(Array.from({ length: 5 }), true)}</div>
    <div class="dr-sec">Причины убытков</div><div class="dr-box"><div class="stack" id="stk"><i style="flex:0;background:#ff6b6b" data-f="60"></i><i style="flex:0;background:#ffb84d" data-f="25"></i><i style="flex:0;background:#9aa1b5" data-f="15"></i></div><div class="leg">${[['#ff6b6b', 'Рыночная коррекция — 60%'], ['#ffb84d', 'Неверный тайминг — 25%'], ['#9aa1b5', 'Валютный риск — 15%']].map(([c, t]) => `<div><i style="background:${c}"></i>${t}</div>`).join('')}</div></div>
    ${rec('Клиент плохо реагирует на высокорисковые инструменты. Избегать структурных продуктов и опционов.', true)}`;
  if (k === 'often') return head('Часто покупает') + `<div class="dr-hero g" style="background:linear-gradient(180deg,rgba(180,120,255,.18),rgba(180,120,255,.08));border-color:rgba(180,120,255,.5)"><div class="big" style="color:#cba3ff"><span data-cnt="10">0</span> повторных покупок</div><div class="dm" style="font-size:12px;margin-top:6px">за последние 12 месяцев</div></div>
    <div class="dr-sec">Любимые инструменты</div><div class="dr-box"><div class="bars-h">${[['ОФЗ 26230', 90], ['БПИФ «Валютные облигации»', 70], ['ДУ «Облигации Плюс»', 55], ['СП «БКС выгодный»', 30]].map(([n, v]) => `<div><div class="row"><span>${n}</span><span>${v / 10} раз</span></div><div class="trk"><i data-w="${v}" style="background:linear-gradient(90deg,#9a6bff,#cba3ff)"></i></div></div>`).join('')}</div></div>
    <div class="dr-sec">Когда покупает</div><div class="dr-box">${[['Начало квартала', '45%'], ['После выплаты купона', '30%'], ['Конец года', '25%']].map(([a, b]) => `<div class="kv"><span>${a}</span><span>${b}</span></div>`).join('')}</div>${rec('Клиент реинвестирует купоны: предлагайте повторную покупку сразу после выплаты.')}`;
  return head('Игнорирует') + `<div class="dr-hero r" style="background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,.04));border-color:rgba(255,255,255,.25)"><div class="big" style="color:var(--mu)"><span data-cnt="3">0</span> предложения без ответа</div><div class="dm" style="font-size:12px;margin-top:6px">за последние 90 дней</div></div>
    <div class="dr-sec">Причины</div><div class="dr-box"><div class="stack"><i style="flex:50;background:#9aa1b5"></i><i style="flex:30;background:#7c93ff"></i><i style="flex:20;background:#ffb84d"></i></div><div class="leg">${[['#9aa1b5', 'Предложение не прочитано — 50%'], ['#7c93ff', 'Нет подходящих инструментов — 30%'], ['#ffb84d', 'Неудобное время — 20%']].map(([c, t]) => `<div><i style="background:${c}"></i>${t}</div>`).join('')}</div></div>
    ${rec('Попробуйте связаться по телефону и перенести предложение в мессенджер.', true)}`;
}
function drawerEnter(root) {
  $$('[data-cnt]', root).forEach(el => { const to = +el.dataset.cnt, p = el.dataset.p || '', s = el.dataset.s || (el.parentElement.classList.contains('ring') ? '%' : ''); tween(0, to, 1100, v => { el.textContent = p + fmt(v) + s.replace('%', el.parentElement.classList.contains('ring') ? '%' : s); }); });
  const pg = $('.pg', root); if (pg) setTimeout(() => pg.style.strokeDashoffset = 326.7 * (1 - .73), 80);
  $$('.trk i', root).forEach((i, k) => setTimeout(() => i.style.width = i.dataset.w + '%', 150 + k * 90));
  $$('#stk i', root).forEach((i, k) => setTimeout(() => i.style.flex = i.dataset.f, 200 + k * 120));
  const dyn = $('#dyn', root); if (dyn) {
    const pts = [30, 32, 38, 36, 44, 48, 52, 50, 58, 62, 70, 66, 73], W = 440, H = 96, xs = i => 6 + i * (W - 12) / (pts.length - 1), ys = v => H - 8 - (v - 20) / 60 * (H - 24);
    const d = pts.map((v, i) => (i ? 'L' : 'M') + xs(i) + ' ' + ys(v)).join('');
    dyn.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="dga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c93ff" stop-opacity=".4"/><stop offset="1" stop-color="#7c93ff" stop-opacity="0"/></linearGradient></defs><path d="${d}L${xs(12)} ${H}L${xs(0)} ${H}Z" fill="url(#dga)"/><path class="dl" d="${d}" fill="none" stroke="#8aa0ff" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/><circle class="dc" r="3.5" fill="#fff" cx="-10" cy="0"/></svg><div class="tp"></div>`;
    const l = $('.dl', dyn), L = l.getTotalLength(); l.style.strokeDasharray = L; l.style.strokeDashoffset = L; l.style.transition = 'stroke-dashoffset 1.3s cubic-bezier(.2,.8,.2,1)'; requestAnimationFrame(() => l.style.strokeDashoffset = 0);
    const mo = ['Сен', 'Окт', 'Ноя', 'Дек', 'Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен'];
    dyn.onmousemove = e => { const r = dyn.getBoundingClientRect(), i = Math.round(clamp((e.clientX - r.left) / r.width, 0, 1) * 12); $('.dc', dyn).setAttribute('cx', xs(i)); $('.dc', dyn).setAttribute('cy', ys(pts[i])); const tp = $('.tp', dyn); tp.textContent = mo[i] + ' · ' + pts[i] + '%'; tp.style.left = clamp(xs(i) / W * 100, 14, 86) + '%'; dyn.classList.add('hov'); };
    dyn.onmouseleave = () => dyn.classList.remove('hov');
  }
}
