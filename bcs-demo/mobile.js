/* Мобильная версия (390×844) */
const sbar = () => `<div class="sb"><span>9:41</span><span class="isl"></span><span class="bt"><svg width="16" height="11" viewBox="0 0 16 11" fill="#fff"><rect y="7" width="3" height="4" rx=".8"/><rect x="4.4" y="4.6" width="3" height="6.4" rx=".8"/><rect x="8.8" y="2.3" width="3" height="8.7" rx=".8"/><rect x="13.2" width="2.8" height="11" rx=".8"/></svg><i></i></span></div>`;
const mHd = (title, back = 'back', kebab = true) => `<div class="m-hd"><button class="back" data-act="${back === 'close' ? 'go-rb' : 'back'}" aria-label="${back === 'close' ? 'Закрыть' : 'Назад'}">${back === 'close' ? IC.close : IC.left}</button><span>${title}</span><span class="sp"></span>${kebab ? `<button class="kb" data-act="m-kebab" aria-label="Меню">${IC.dots}</button>` : ''}</div>`;

function mPosCard(p, i) {
  return psCard(p, i).replace('data-act="sel"', 'data-act="m-sel"');
}
function rebalanceM() {
  const bk = BUCKETS.find(b => b.id === S.mbucket), ps = S.pos.filter(p => p.b === S.mbucket), prop = calc.proposed();
  const ny = 54 + (calc.yieldPct() - 5.23) * 6, nr = calc.riskPct();
  const rub_ = S.mcur === 'RUB';
  return `<div class="mob">${sbar()}${mHd('Ребалансировка')}
   <div class="m-body" id="mBody">
    <div class="m-sum glass" data-sk><div class="t">Сумма предлагаемого портфеля</div><div class="amt">${FLAG.ru}<span data-b="sum">${rubC(prop)}</span><button class="btn p" data-act="funds-open" data-hint="Довнесение">Изменить</button></div><div class="nt">${IC.check}Инвестпрофиль: Агрессивный, риск 45%</div></div>
    <div class="m-fc glass" data-sk><div class="top"><button class="tog ${S.ai ? 'on' : ''}" data-act="ai-tog" aria-label="Прогноз ИИ"></button>Прогноз ИИ<div class="segc" data-seg>${['week', 'month'].map(k => `<button class="${S.range === k ? 'on' : ''}" data-act="range" data-r="${k}">${k === 'week' ? 'Неделя' : 'Месяц'}</button>`).join('')}<span class="th"></span></div></div>
      <div class="ch" id="chart"></div><div class="lg"><span style="color:var(--orange)"><i></i>Текущий</span><span style="color:var(--blue)"><i style="border-top-style:dashed"></i>Новый (прогноз)</span></div>
      <div class="mt"><div><b style="color:var(--green)" data-b="fy">${comma(calc.yieldPct())}%</b>Ожидаемая доходность</div><div><b style="color:var(--orange)" data-b="fr">${nr}%</b>Риск (VaR)</div></div></div>
    <div class="m-cur glass" data-sk><h4>Здоровье портфеля по валютам</h4><div class="m-tabs">${['RUB', 'USD'].map(c => `<button class="${S.mcur === c ? 'on' : ''}" data-act="mcur" data-c="${c}">${c === 'RUB' ? 'Российский рубль' : 'Доллар США'}</button>`).join('')}</div>
      <div class="m-hlt"><div class="hr2"><span>${rub_ ? 'Российский рубль' : 'Доллар США'}</span><span class="heart" data-act="health-open" data-hint="Здоровье"><span data-b="hscore">${rub_ ? comma(calc.health(), 1) : '9,2'}</span>${IC.heart}</span></div>
      <span></span><span class="h">Текущий</span><span class="h">Новый</span>
      <span>Сумма</span><span class="chip o">6 млн.</span><span class="chip g" ${rub_ ? 'data-b="nsum"' : ''}>${rub_ ? comma(16.2 + prop / 1e6, 1) + ' млн.' : '16.2 млн.'}</span>
      <span>Доход-ть</span><span class="chip o">14%${dotsEl(4, 'am')}</span><span class="chip g">${rub_ ? `<span data-b="ny">${Math.round(ny)}%</span>` : '54%'}${dotsEl(rub_ ? clamp(Math.round(ny / 10), 1, 6) : 6, 'gr')}</span>
      <span>Риск (VaR)</span><span class="chip o">24%${dotsEl(2, 'rd')}</span><span class="chip g">${rub_ ? `<span data-b="nr">${nr}%</span>` : '24%'}${dotsEl(rub_ ? rDots(nr) : 2, 'rd')}</span></div></div>
    <div class="m-pos-h">Российский рубль <span data-b="npos">${pluralPos(S.pos.length)}</span></div>
    <div class="m-bks">${BUCKETS.map(b => `<button class="${b.tone} ${b.id === S.mbucket ? 'on' : ''}" data-act="mb" data-b="${b.id}">${b.name}</button>`).join('')}</div>
    <div class="m-bk-i" id="mbi">${bkMetaM(bk)}</div>
    <div class="m-ps" id="mps">${ps.map(mPosCard).join('')}<button class="add" data-act="alt-open" data-b="${bk.id}">+ Добавить из альтернатив</button></div>
   </div>
   <div class="m-bar"><button class="btn" data-act="new-prop">Создать новое</button><button class="btn p" data-act="go-send" data-hint="Дальше">Отправить клиенту</button></div><div class="hi"></div><div class="layer"></div></div>`;
}
function bkMetaM(b) { const s = b.sum + calc.bucketSum(b.id), tt = 10000000 + calc.total(); return `<span>${rubC(s)}</span>·<span>${Math.round(s / tt * 100)}%</span>·<span>${pluralPos(S.pos.filter(p => p.b === b.id).length)}</span>`; }

function sendM() {
  const opt = (k, v, t) => `<div class="radio ${S[k] === v ? 'on' : ''}" data-act="rad" data-k="${k}" data-v="${v}"><i></i>${t}</div>`;
  return `<div class="mob">${sbar()}${mHd('Отправка предложения', 'close', false)}
   <div class="m-body m-form" id="mBody">
    <div class="glass" style="padding:14px" data-sk><div class="f-row"><label class="lbl">E-mail клиента</label><input class="fld" id="em" maxlength="99" value="${esc(S.email)}"><div class="cnt" data-c="em">${S.email.length} / 99</div></div>
      <div class="f-row"><label class="lbl">Шаблон письма</label><div class="sel-box" data-sb="tpl"><button class="fld" data-act="sb-toggle" data-key="tpl"><span>${S.tpl}</span>${IC.down}</button><div class="dd">${['Персональное финансовое предложение', 'Напоминание о встрече', 'Итоги ребалансировки'].map(o => `<button class="${o === S.tpl ? 'on' : ''}" data-act="sb-pick" data-key="tpl" data-val="${o}">${o}${IC.check}</button>`).join('')}</div></div></div>
      <div class="f-row" style="margin:0"><label class="lbl">Тема письма</label><input class="fld" id="sj" maxlength="120" value="${esc(S.subj)}"><div class="cnt" data-c="sj">${S.subj.length} / 120</div></div></div>
    <div class="ai" style="margin:0" data-sk><div class="ai-h">${IC.spark}ИИ-помощник</div><div class="ai-g"><div class="ai-o"><div class="q">Обращение к клиенту:</div>${opt('tone', 'vy', 'на вы')}${opt('tone', 'ty', 'на ты')}<hr><div class="q">Предложение обсуждалось с клиентом:</div>${opt('talked', 'yes', 'да')}${opt('talked', 'no', 'нет')}</div><div class="ai-t"><textarea class="fld" id="aiT" maxlength="200" placeholder="Дополнительные условия (необязательно)">${esc(S.hintText)}</textarea><span class="cn5" data-c="aiT">${S.hintText.length} / 200</span></div></div>
      <div class="ai-f"><button class="lnk" data-act="letter-reset">Вернуть шаблон</button><button class="btn p s gen" data-act="gen" id="genBtn">${IC.spark}Сгенерировать</button></div></div>
    <div class="sw-c ${S.call ? 'on' : ''}" id="callC" data-sk><div class="sw"><span>Запланировать звонок</span><button class="tog ${S.call ? 'on' : ''}" data-act="tog" data-k="call" aria-label="Запланировать звонок"></button></div><div class="ex" style="grid-template-columns:1fr"><div><label class="lbl">Дата звонка</label><input class="fld" id="cd" value="${esc(S.callDate)}"></div><div><label class="lbl">Тема звонка</label><input class="fld" id="ct" placeholder="Обратная связь по предложению" value="${esc(S.callTopic)}"></div></div></div>
    <div class="sw" style="margin:0" data-sk><span style="font-size:13px">Уведомления о статусе в МИ</span><button class="tog ${S.notify ? 'on' : ''}" data-act="tog" data-k="notify" aria-label="Уведомления"></button></div>
    <div class="glass" style="padding:14px" data-sk><label class="lbl">Предложение для клиента</label><div class="f-file" data-act="file" data-n="Золотая жила.pdf">${IC.pdf}<span>Золотая жила.pdf<em>(1.18 ГБ)</em></span>${IC.ext}</div><label class="lbl" style="margin-top:12px">Приложенные файлы · ${S.presList.length || 8}</label><div class="files" style="grid-template-columns:1fr">${(S.presList.length ? S.presList.map(n => n + '.pdf') : FILES.slice(0, 3)).map(f => `<div class="f-file" data-act="file" data-n="${f}">${IC.pdf}<span>${f.replace('.pdf', '')}<em>(1.18ГБ)</em></span>${IC.ext}</div>`).join('')}</div></div>
    <div class="ed glass m-letter" data-sk style="min-height:300px"><div class="ed-t">${[['bold', 'bold'], ['italic', 'italic'], ['foreColor', 'brush'], ['justifyLeft', 'alL'], ['insertUnorderedList', 'ul'], ['removeFormat', 'clear']].map(([c, i]) => `<button data-cmd="${c}">${IC[i]}</button>`).join('')}</div><div class="ed-b" id="edb" contenteditable="true" spellcheck="false">${S.letter}</div><div class="ed-c" data-c="edb">0 / 4000</div></div>
   </div>
   <div class="m-bar"><button class="btn" data-act="go-rb">Назад</button><button class="btn p" data-act="do-send" data-hint="Готово">Отправить</button></div>
   <div class="snd-ok" id="sndOk"><div><div class="ck"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></div><h3>Предложение отправлено</h3><p>Клиент получит письмо</p><div class="prog"><i id="progI"></i></div></div></div><div class="hi"></div><div class="layer"></div></div>`;
}

function clientM() {
  const filters = [['all', 'Все', ''], ['draft', 'Черновик', '#8f96ad'], ['sent', 'Отправлено', 'var(--blue)'], ['made', 'Сделка создана', 'var(--amber)'], ['part', 'Частично реализовано', 'var(--green)'], ['done', 'Реализовано', 'var(--blue2)']];
  const kp = [['conv', 'pct', 'i-or', 'Конверсия', '73%'], ['plus', 'trend', 'i-gr', 'В плюс', '25 шт.'], ['minus', 'trendDn', 'i-rd', 'В минус', '16 шт.'], ['often', 'clock', 'i-vi', 'Часто покупает', '10 шт.'], ['ign', 'eyeOff', 'i-gy', 'Игнорирует', '3 шт.']];
  const all = [...S.sent, ...PROPOSALS].filter(q => S.filter === 'all' || q.status[0] === S.filter);
  return `<div class="mob">${sbar()}<div class="m-body" id="mBody" style="padding-top:2px">
    <div class="m-top"><i></i>Действующий, заведены активы<span>· ${CLIENT.since}</span></div><div class="m-name" data-sk>${CLIENT.name} <span class="rus">RUS</span></div>
    <div class="ids" style="margin:0 0 4px;gap:10px 14px"><span data-act="copy" data-v="${CLIENT.pfp}"><b>PFP ID</b> ${CLIENT.pfp} ${IC.copy}</span></div>
    <div class="m-acts">${[['pencil', 'Редактировать'], ['chat', 'Чат'], ['mail', 'Письмо'], ['video', 'Видео'], ['phone', 'Звонок'], ['link', 'Ссылка']].map(([i, t]) => `<button class="ibtn" data-act="cact" data-t="${t}">${IC[i]}</button>`).join('')}<button class="ibtn" data-act="m-kebab">${IC.dots}</button></div>
    <div class="cl-tt" style="margin:0"><h3 style="font-size:16px">Предложения и сделки</h3><button class="ibtn" data-act="hist" aria-label="Скачать историю">${IC.download}</button></div>
    <div class="m-kpis">${kp.map(([k, i, c, t, v]) => `<button class="kpi glass" data-act="kpi" data-k="${k}" data-sk><div class="h"><i class="${c}">${IC[i]}</i>${t}</div><div class="v">${v}</div></button>`).join('')}</div>
    <div class="m-fl">${filters.map(([k, t, c]) => `<button class="${S.filter === k ? 'on' : ''}" data-act="filt" data-k="${k}" style="--c:${c}">${c ? '<i></i>' : ''}${t}</button>`).join('')}</div>
    <div id="prs" style="display:grid;gap:10px">${all.map(mProposal).join('')}</div></div>
   <nav class="m-tabbar" aria-label="Разделы">${['cal', 'list', 'users', 'dollar', 'bank'].map((i, k) => `<button class="${k === 2 ? 'on' : ''}" data-act="rail">${IC[i]}</button>`).join('')}</nav><div class="hi"></div><div class="layer"></div></div>`;
}
function mProposal(q) {
  const open = !!S.open[q.id], hasD = !!q.groups;
  return `<div class="m-pr pr ${open ? 'open' : 'plain'} ${q.isNew ? 'new' : ''}" data-q="${q.id}"><div class="a"><div><b>Предложение</b><small>От ${q.date}</small></div><div class="sm">${q.sum}<small>${q.fact}</small></div></div>
   <div class="row"><span class="mi ${q.mi[1]}" style="display:flex;gap:5px;align-items:center;color:var(--mu)">${IC.check}${q.mi[0]}</span>${stDot(q.status[0], q.status[1], q.status[2])}<button class="ibtn tgl" data-act="qt" data-q="${q.id}" style="width:28px;height:28px">${IC.down}</button></div>
   ${hasD ? `<div class="detail"><div class="dt-in" style="padding:4px 0 0">${q.groups.map(g => `<div class="grp-t">${IC[g.ic]} ${g.n}</div>${g.rows.map(r => `<div class="ir"><div class="nm">${r.n}</div><div>${stDot(r.st[0], r.st[1])}</div><div class="sm">${r.sum}</div>${r.action && !(S.done && S.done[r.n]) ? `<button class="btn p" data-act="issue" data-n="${r.n}" style="grid-column:1 / 3">Оформить</button>` : ''}</div>`).join('')}`).join('')}</div></div>` : ''}</div>`;
}

/* мобильные модалки */
function healthM() {
  const tot = calc.total(), def = [[35, 40, 40], [25, 30, 30], [25, 15, 15], [15, 15, 15]];
  const shares = BUCKETS.map((b, i) => tot ? Math.round(calc.bucketSum(b.id) / tot * 100) : def[i][1]);
  const bars = BUCKETS.map((b, i) => `<div class="hbg"><div class="pair"><div class="bar2 a" style="height:${Math.max(8, def[i][0] / Math.max(...def.map(d => d[0]), ...shares, 1) * 64)}px"><span class="v">${def[i][0]}%</span></div><div class="bar2 b" style="height:${Math.max(8, shares[i] / Math.max(...def.map(d => d[0]), ...shares, 1) * 64)}px"><span class="v">${shares[i]}%</span></div></div><div class="nm" style="font-size:11px">${b.name}</div></div>`).join('');
  return `<div class="sheet-h"><h3>Оценка здоровья части портфеля в рублях</h3><button class="m-x" data-act="close-sheet" aria-label="Закрыть">${IC.close}</button></div>
   <div class="hh-tiles" style="grid-template-columns:1fr 1fr">${[['Баллы здоровья', `<div class="sc"><span style="color:var(--amber)">${IC.heart}5,1</span><span class="badge mid">Средне</span><span class="dm">→</span><span style="color:var(--green)">${IC.heart}${comma(calc.health(), 1)}</span><span class="badge ok">Хорошо</span></div>`], ['Ожидаемая доходность', `<div class="big2 gr" style="margin-top:6px">${comma(16.28 + (calc.yieldPct() - 5.23) * .4)}%</div><span class="badge ok">Хорошо</span>`], ['Риск (VaR)', `<div class="big2 gr" style="margin-top:6px;font-size:16px">VAR ${calc.riskPct()}%</div><span class="badge ok">Хорошо</span>`], ['Диверсификация', `<div style="margin-top:10px"><span class="badge mid">Средне</span> → <span class="badge ok">Хорошо</span></div>`]].map(([h, b], i) => `<div class="ht ${S.healthTile === i ? 'on' : ''}" data-act="htile" data-i="${i}"><div class="h" style="font-size:12px">${h}</div>${b}</div>`).join('')}</div>
   <div class="hh-sec" style="font-size:13px">Соответствие классам потребностей</div><div class="hh-chart" style="grid-template-columns:1fr"><div class="hh-bars" id="hbars">${bars}</div></div>
   ${HEALTH_ROWS.map((g, gi) => `<div class="hgrp ${S.healthOpen[gi] ? 'open' : ''}"><button class="gh" data-act="hg" data-g="${gi}" style="grid-template-columns:1fr auto;font-size:13px"><span class="nm">${IC.down}${g.name}</span><span class="c3" style="font-size:11px">${g.to}</span></button><div class="items">${g.items.map(r => `<div class="hr" style="grid-template-columns:1fr auto;gap:4px 8px"><div class="nn"><b>${esc(r.n)}</b><small>${r.inc} · VaR ${r.risk}</small></div><span class="recs ${r.rec[0]}">${r.rec[1]}</span></div>`).join('')}</div></div>`).join('')}`;
}
function altM(bid, repl) {
  const b = BUCKETS.find(x => x.id === bid);
  return `<div class="sheet-h"><h3>Альтернативы: ${b.name}</h3><button class="m-x" data-act="close-modal" aria-label="Закрыть">${IC.close}</button></div>
   <div style="display:grid;gap:8px">${ALTS.map(a => `<div class="alt-r ${a.locked ? 'lock' : ''} ${S.altPick === a.id ? 'on' : ''}" data-act="alt-pick" data-id="${a.id}" style="grid-template-columns:24px 1fr auto;border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:10px 12px">${a.locked ? `<span class="lk" data-tip="${a.locked}">${IC.info}</span>` : `<span class="radio ${S.altPick === a.id ? 'on' : ''}"><i></i></span>`}<div class="nn"><b>${esc(a.name)}</b><small>${a.code} · ${a.type} · риск ${a.risk}% · мин. ${fmt(a.min)}</small></div><span class="qb ${a.q >= 80 || a.q === 10 ? 'g' : a.q > 0 ? 'a' : 'rr'}">${a.q}</span></div>`).join('')}</div>
   <div class="ft" style="display:flex;gap:10px;margin-top:14px"><button class="btn" style="flex:1" data-act="close-modal">Отменить</button><button class="btn p" style="flex:1" data-act="alt-ok" ${S.altPick ? '' : 'disabled'}>Выбрать</button></div>`;
}
function openSheet(html) {
  closeSheet(true); const l = layer(); const w = document.createElement('div'); w.className = 'sheet-wrap'; w.innerHTML = `<div class="scrim" data-act="close-sheet"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div>`;
  l.appendChild(w); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('in'))); return w;
}
function closeSheet(instant) { const w = $('#app .sheet-wrap'); if (!w) return; if (instant) { w.remove(); return; } w.classList.remove('in'); setTimeout(() => w.remove(), 360); }
