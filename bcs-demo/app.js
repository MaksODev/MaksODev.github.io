/* Инициализация, роутинг и обработчики событий */
const isM = () => S.mode === 'mobile';
const stage = $('#stage'), fitEl = $('#fit'), dev = $('#dev'), app = $('#app');
/* прототип открыт поверх страницы кейса: «К кейсу» и Esc закрывают окно */
const caseFrom = new URLSearchParams(location.search).get('from') || '';
$('#returnCase').href = '../' + (caseFrom.startsWith('preview') ? 'preview/' : '') + (caseFrom.endsWith('en') ? 'bcs-en.html' : 'bcs.html');
const EMBED = parent !== window && new URLSearchParams(location.search).get('embed') === '1';
const closeEmbed = () => parent.postMessage({ type: 'proto-close' }, '*');
if (EMBED) document.addEventListener('click', e => { if (e.target.closest('#returnCase')) { e.preventDefault(); closeEmbed(); } }, true);

function fit() {
  const W = isM() ? 390 : 1600, H = isM() ? 844 : 900, pad = isM() ? 40 : 32;
  /* плашка «Что попробовать» не должна лежать на прототипе: оставляем под ним полосу */
  const low = !isM() || innerWidth <= 900 ? 66 : 0; stage.style.paddingBottom = low ? low + 'px' : '';
  const k = Math.min((stage.clientWidth - pad) / W, (stage.clientHeight - (low ? low + 20 : pad)) / H, isM() ? 1.15 : 1.25);
  fitEl.style.width = W * k + 'px'; fitEl.style.height = H * k + 'px'; dev.style.transform = `scale(${k})`; dev.style.setProperty('--k', k);
}
function render(keepScroll) {
  const sc = keepScroll ? ($('#rbBody') || $('#mBody') || $('.main') || {}).scrollTop : 0;
  closeTip();
  dev.classList.toggle('mobile', isM());
  app.innerHTML = (S.screen === 'rebalance' ? (isM() ? rebalanceM() : rebalance()) : S.screen === 'send' ? (isM() ? sendM() : sendScr()) : (isM() ? clientM() : clientScr()));
  $('#screens').value = S.screen;
  $$('#devSeg button').forEach(b => b.classList.toggle('on', b.dataset.dev === S.mode));
  dev.classList.toggle('hints', S.hints);
  fit();
  if (S.screen === 'rebalance') mountRb();
  if (S.screen === 'send') { const e = $('#edb'); if (e) $('[data-c=edb]').textContent = e.textContent.length + ' / 4000'; }
  skeletons(app);
  $$('[data-seg]').forEach(seg);
  if (sc) { const b = $('#rbBody') || $('#mBody') || $('.main'); if (b) b.scrollTop = sc; }
}
function closeTip() { tipEl.classList.remove('on'); }
function go(screen, opts = {}) {
  S.screen = screen; closeModal(true); closeDrawer(true); closeSheet && closeSheet(true);
  if (screen === 'rebalance' && !app.dataset.once) app.dataset.once = 1;
  render();
}
function setMode(m) { if (S.mode === m) return; S.mode = m; render(); if (m === 'mobile') done('mobile'); }

/* ---------- верхняя панель ---------- */
$('#screens').addEventListener('change', e => { go(e.target.value); e.target.blur(); });
$('#devSeg').addEventListener('click', e => { const b = e.target.closest('[data-dev]'); if (b) setMode(b.dataset.dev); });
$('#hintBtn').addEventListener('click', e => { S.hints = !S.hints; e.currentTarget.setAttribute('aria-pressed', S.hints); dev.classList.toggle('hints', S.hints); toast(S.hints ? 'Интерактивные зоны подсвечены' : 'Подсветка выключена', 'info', 1800); });
$('#resetBtn').addEventListener('click', () => { resetState(); S.screen = 'rebalance'; render(); toast('Прототип сброшен к исходному состоянию', 'info'); });
$('#tasksH').addEventListener('click', () => $('#tasks').classList.toggle('shut'));
addEventListener('resize', () => { fit(); $$('[data-seg]').forEach(seg); });

/* ---------- действия ---------- */
const ACT = {
  back() { go('client'); toast('Возврат к карточке клиента', 'info', 1600); },
  'go-rb'() { go('rebalance'); },
  'go-send'() { if (!calc.total()) toast('Совет: задайте суммы в карточках — они попадут в письмо', 'info', 2600); go('send'); },
  'new-prop'() { S.amounts = {}; S.pres = 0; S.presList = []; S.extra = 0; S.pos = POSITIONS.map(p => ({ ...p, tags: [...p.tags] })); S.sel = 'p4'; render(); toast('Создано новое предложение', 'ok'); },
  sel(t) { if (t.target.closest('input')) { selectPos(t.currentTarget.dataset.id, true); return; } selectPos(t.currentTarget.dataset.id); },
  'm-sel'(t) { if (t.target.closest('input')) return; S.sel = t.currentTarget.dataset.id; openSheet(selPanel()); setupSheetSelect(); },
  'ai-tog'(t) { S.ai = !S.ai; $$('[data-act=ai-tog]').forEach(b => b.classList.toggle('on', S.ai)); Chart.update($('#chart'), calc.yieldPct(), S.ai); toast(S.ai ? 'Прогноз ИИ включён' : 'Прогноз ИИ выключен', 'info', 1500); },
  range(t) { const r = t.currentTarget.dataset.r; if (r === S.range) return; S.range = r; $$('[data-act=range]').forEach(b => b.classList.toggle('on', b.dataset.r === r)); seg(t.currentTarget.parentElement); mountRb(); },
  'health-open'() { done('health'); if (isM()) { const w = openSheet(healthM()); setTimeout(() => $('#hbars', w) && $('#hbars', w).classList.add('in'), 250); } else { const m = openModal(healthModal(), 'm-health'); setTimeout(() => $('#hbars', m) && $('#hbars', m).classList.add('in'), 320); } },
  htile(t) { S.healthTile = +t.currentTarget.dataset.i; $$('.ht').forEach((x, i) => x.classList.toggle('on', i === S.healthTile)); },
  hg(t) { const g = +t.currentTarget.dataset.g; S.healthOpen[g] = !S.healthOpen[g]; t.currentTarget.parentElement.classList.toggle('open', S.healthOpen[g]); },
  survey() { toast('Анкета сегментации откроется в отдельном окне', 'info'); },
  'close-modal'() { closeModal(); closeSheet(); },
  'close-sheet'() { closeSheet(); },
  'funds-open'() { if (isM()) { openSheet(fundsModal()); } else openModal(fundsModal(), 'm-funds'); setTimeout(() => { const i = $('#fundsI'); i && i.focus(); }, 380); },
  fq(t) { const i = $('#fundsI'); const v = (parseInt(i.value.replace(/\D/g, '')) || 0) + +t.currentTarget.dataset.v; i.value = fmt(v) + ' ₽'; $('#fundsE').textContent = ''; },
  'funds-apply'() {
    const i = $('#fundsI'), v = parseInt(i.value.replace(/\D/g, '')) || 0;
    if (i.value && v > 5e9) { $('#fundsF').classList.add('err'); $('#fundsE').textContent = 'Сумма слишком большая. Максимум — 5 000 000 000 ₽'; return; }
    S.extra = v; closeModal(); closeSheet(); refreshRb(); done('funds'); toast(v ? `Довнесение ${rub(v)} учтено в портфеле` : 'Довнесение сброшено', 'ok');
  },
  'alt-open'(t) { S.altBucket = t.currentTarget.dataset.b; S.altRepl = false; S.altPick = 'a2'; if (isM()) openSheet(altM(S.altBucket, false)); else openModal(altModal(S.altBucket, false), 'm-alt'); },
  'alt-sel'() { const p = S.pos.find(x => x.id === S.sel); if (!p) return; closeSheet(); S.altBucket = p.b; S.altRepl = true; S.altPick = 'a2'; if (isM()) openSheet(altM(p.b, true)); else openModal(altModal(p.b, true), 'm-alt'); },
  'alt-pick'(t) {
    const a = ALTS.find(x => x.id === t.currentTarget.dataset.id); if (!a) return; if (a.locked) { toast(a.locked, 'err'); return; }
    S.altPick = a.id; $$('.alt-r').forEach(r => { const on = r.dataset.id === a.id; r.classList.toggle('on', on); const rd = $('.radio', r); rd && rd.classList.toggle('on', on); }); const ok = $('[data-act=alt-ok]'); ok && ok.removeAttribute('disabled');
  },
  'alt-ok'() {
    const a = ALTS.find(x => x.id === S.altPick); if (!a) return;
    if (S.altRepl) { const p = S.pos.find(x => x.id === S.sel); Object.assign(p, { name: a.name, rec: 'buy', y: a.y + 30, r: a.risk, t: 12, tags: ['New'] }); }
    else { const id = 'n' + Date.now(); S.pos.push({ id, b: S.altBucket, name: a.name, rec: 'buy', y: a.y + 30, r: a.risk, t: 12, tags: ['New'] }); S.sel = id; if (isM()) S.mbucket = S.altBucket; }
    closeModal(); closeSheet(); rerenderPos(); done('alt'); toast('Инструмент «' + (a.name.length > 36 ? a.name.slice(0, 34) + '…' : a.name) + '» добавлен', 'ok');
  },
  del() {
    const id = S.sel, p = S.pos.find(x => x.id === id); if (!p) return;
    const card = $(`.ps[data-id="${id}"]`); card && card.classList.add('rm');
    closeSheet();
    setTimeout(() => {
      const i = S.pos.indexOf(p), amt = S.amounts[id]; S.pos.splice(i, 1); delete S.amounts[id];
      const next = S.pos.find(x => x.b === p.b) || S.pos[0]; S.sel = next ? next.id : null;
      rerenderPos(); refreshRb();
      toastUndo('Позиция удалена', () => { S.pos.splice(i, 0, p); if (amt) S.amounts[id] = amt; S.sel = id; rerenderPos(); refreshRb(); });
    }, card ? 330 : 0);
  },
  'pres-open'(t) {
    const id = S.sel; if (!(S.amounts[id] > 0)) { const f = $('.sp-p [data-amt2]') || $(`[data-amt="${id}"]`); f && f.classList.add('err'); f && f.focus(); toast('Сначала укажите сумму для выбранной позиции', 'err'); return; }
    ACT['sb-toggle'](t);
  },
  'pres-pick'(t) {
    const b = t.currentTarget, n = b.dataset.val;
    if (S.presList.includes(n)) { toast('Презентация «' + n + '» уже добавлена', 'info', 1800); return; }
    S.presList.push(n); S.pres = S.presList.length; b.classList.add('on'); b.closest('.sel-box').classList.remove('open'); closeSheet();
    const e = $('[data-b=pres]'); if (e) { e.textContent = `Добавлено презентаций: ${S.pres} из 19`; pulse(e); } toast(`Презентация «${n}» добавлена`, 'ok');
  },
  mb(t) { S.mbucket = t.currentTarget.dataset.b; $$('.m-bks button').forEach(b => b.classList.toggle('on', b.dataset.b === S.mbucket)); const ps = S.pos.filter(p => p.b === S.mbucket), bk = BUCKETS.find(b => b.id === S.mbucket); $('#mps').innerHTML = ps.map(mPosCard).join('') + `<button class="add" data-act="alt-open" data-b="${bk.id}">+ Добавить из альтернатив</button>`; $('#mbi').innerHTML = bkMetaM(bk); },
  mcur(t) { S.mcur = t.currentTarget.dataset.c; const sc = $('#mBody').scrollTop; render(); $('#mBody').scrollTop = sc; },
  'm-kebab'() { toast('Меню: экспорт, настройки, помощь', 'info'); },
  'sb-toggle'(t) { const box = t.currentTarget.closest('.sel-box'); const open = box.classList.contains('open'); $$('.sel-box.open').forEach(b => b.classList.remove('open')); if (!open) box.classList.add('open'); },
  'sb-pick'(t) {
    const b = t.currentTarget, key = b.dataset.key, val = b.dataset.val, box = b.closest('.sel-box');
    if (key === 'prob') S.probability[S.sel] = val; else if (key === 'date') S.planDate[S.sel] = val; else if (key === 'tpl') { S.tpl = val; S.subj = val; const sj = $('#sj'); if (sj) { sj.value = val; $('[data-c=sj]').textContent = val.length + ' / 120'; } } else { (S.rowProb = S.rowProb || {})[b.dataset.row] = val; }
    const sp = $('.fld span', box); sp.textContent = val; $('.fld', box).classList.remove('ph'); $$('.dd button', box).forEach(x => x.classList.toggle('on', x === b)); box.classList.remove('open');
  },
  rad(t) { const { k, v } = t.currentTarget.dataset; S[k] = v; $$(`[data-act=rad][data-k=${k}]`).forEach(r => r.classList.toggle('on', r.dataset.v === v)); },
  tog(t) { const k = t.currentTarget.dataset.k; S[k] = !S[k]; t.currentTarget.classList.toggle('on', S[k]); if (k === 'call') $('#callC').classList.toggle('on', S.call); },
  gen() { generateLetter(); },
  'letter-reset'() { S.letter = defaultLetter(); $('#edb').innerHTML = S.letter; $('[data-c=edb]').textContent = $('#edb').textContent.length + ' / 4000'; toast('Исходный шаблон письма восстановлен', 'info'); },
  file(t) { toast('Открыт файл: ' + t.currentTarget.dataset.n, 'info', 1800); },
  'ed-help'() { toast('Горячие клавиши: Ctrl+B — жирный, Ctrl+I — курсив, Ctrl+Z — отмена', 'info', 3200); },
  'do-send'() { sendProposal(); },
  /* клиент */
  qt(t) { toggleRow(t.currentTarget.dataset.q); },
  filt(t) { S.filter = t.currentTarget.dataset.k; $$('[data-act=filt]').forEach(b => b.classList.toggle('on', b.dataset.k === S.filter)); refreshRows(); },
  issue(t) {
    const btn = t.currentTarget, n = btn.dataset.n; btn.disabled = true; btn.innerHTML = '<span class="spin2"></span>Оформляем…';
    setTimeout(() => { (S.done = S.done || {})[n] = 1; const row = btn.closest('.ir'); const cell = $('.stt', row); if (cell) cell.innerHTML = `<i class="dot" style="--c:var(--amber)"></i>Сделка создана`; btn.remove(); toast('Заявка на сделку оформлена: ' + n, 'ok'); }, 900);
  },
  kpi(t) { const k = t.currentTarget.dataset.k; S.drawer = k; const dr = openDrawer(drawerHtml(k)); setTimeout(() => drawerEnter(dr), 320); if (k === 'conv') done('drawer'); },
  'close-drawer'() { closeDrawer(); },
  'more-rows'(t) { const b = t.currentTarget, open = !b.classList.contains('open'); b.classList.toggle('open', open); $$('.xtra').forEach(r => r.hidden = !open); b.innerHTML = (open ? 'Скрыть' : 'Показать все: 20 ') + IC.down; },
  copy(t) { const v = t.currentTarget.dataset.v; try { navigator.clipboard.writeText(v); } catch (e) {} toast('Скопировано: ' + (v.length > 22 ? v.slice(0, 20) + '…' : v), 'ok', 1800); },
  cact(t) { toast(t.currentTarget.dataset.t || 'Действие', 'info', 1600); },
  more() { toast('Ещё: архив, передача клиента, экспорт данных', 'info'); },
  hist() { toast('Формируем историю операций…', 'info', 1400); setTimeout(() => toast('История готова: history_2026.xlsx', 'ok'), 1500); },
  side(t) { const tx = t.currentTarget.dataset.t; if (tx !== 'Предложения и сделки') toast('В прототипе открыт раздел «Предложения и сделки»', 'info', 2000); },
  rail() { toast('Раздел недоступен в демо — откройте «Клиенты»', 'info', 1800); },
  pdf() { toast('Скачивается презентация предложения (PDF)', 'info', 1800); },
  'edit-q'() { go('rebalance'); toast('Черновик открыт на редактирование', 'info'); }
};
function toastUndo(msg, undo) {
  const t = document.createElement('div'); t.className = 'toast ok';
  t.innerHTML = `<i>${IC.check}</i><span>${msg}</span><button style="margin-left:6px;color:var(--blue2);font-weight:600;pointer-events:auto" data-undo>Отменить</button>`; $('#toasts').appendChild(t); t.style.pointerEvents = 'auto';
  requestAnimationFrame(() => t.classList.add('in')); let used = false;
  t.querySelector('[data-undo]').onclick = () => { if (used) return; used = true; undo(); t.remove(); toast('Позиция восстановлена', 'info', 1600); };
  setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 400); }, 5200);
}
function selectPos(id, keepFocus) {
  if (S.sel === id) return; S.sel = id;
  $$('.ps').forEach(c => c.classList.toggle('sel', c.dataset.id === id));
  const sp = $('#selp'); if (sp) { sp.innerHTML = selPanel(); const pn = $('.sp-p', sp); pn && (pn.classList.add('sk-in'), setTimeout(() => pn.classList.remove('sk-in'), 600)); $$('[data-sk]', sp).forEach(e => e.classList.remove('sk')); }
}
function setupSheetSelect() { /* поля внутри sheet работают через общие делегаты */ }
function rerenderPos() {
  if (isM()) { const ps = S.pos.filter(p => p.b === S.mbucket), bk = BUCKETS.find(b => b.id === S.mbucket); $('#mps') && ($('#mps').innerHTML = ps.map(mPosCard).join('') + `<button class="add" data-act="alt-open" data-b="${bk.id}">+ Добавить из альтернатив</button>`, $('#mbi').innerHTML = bkMetaM(bk)); const n = $('[data-b=npos]'); n && (n.textContent = pluralPos(S.pos.length)); refreshRb(); return; }
  const cols = $('.cols'); if (!cols) return; cols.innerHTML = BUCKETS.map(bucketCol).join(''); $$('.ps', cols).forEach(c => c.style.animationDelay = '0ms');
  const sp = $('#selp'); if (sp) sp.innerHTML = selPanel(); const n = $('[data-b=npos]'); n && (n.textContent = pluralPos(S.pos.length)); refreshRb();
}

/* ---------- письмо: генерация и отправка ---------- */
function generateLetter() {
  const btn = $('#genBtn'); if (btn.classList.contains('busy')) return; btn.classList.add('busy'); btn.lastChild.textContent = 'Генерируем…';
  const vy = S.tone === 'vy', tot = calc.proposed(), y = comma(calc.yieldPct());
  const paras = [
    `<b style="font-size:17px">${vy ? 'Здравствуйте, Екатерина Александровна!' : 'Привет, Екатерина!'}</b>`,
    `${S.talked === 'yes' ? (vy ? 'Как мы и обсуждали в нашем разговоре, направляю' : 'Как мы и говорили, отправляю') : (vy ? 'Направляю вам' : 'Отправляю тебе')} персональное финансовое предложение${tot ? ` на сумму ${rub(tot)}` : ''}. Ожидаемая доходность портфеля — ${y}% годовых, риск (VaR) ${calc.riskPct()}% — в рамках ${vy ? 'вашего' : 'твоего'} инвестиционного профиля.`,
    S.hintText.trim() ? esc(S.hintText.trim()) : `При изменении ситуации на рынке мы оперативно ${vy ? 'внесём корректировки' : 'всё поправим'}.`,
    `${vy ? 'С уважением' : 'До связи'},<br>Финансовый советник<br>Николай Павлов`
  ];
  const ed = $('#edb'); ed.innerHTML = ''; ed.classList.remove('gen'); let pi = 0;
  setTimeout(() => {
    const next = () => {
      if (pi >= paras.length) { btn.classList.remove('busy'); btn.lastChild.textContent = 'Сгенерировать'; S.letter = ed.innerHTML; ed.classList.add('gen'); toast('Письмо сгенерировано — можно редактировать', 'ok', 2000); return; }
      const p = document.createElement('p'); ed.appendChild(p); const html = paras[pi++], text = html.replace(/<[^>]+>/g, '|'); let i = 0;
      const tmp = document.createElement('div'); tmp.innerHTML = html; const plain = tmp.textContent;
      if (RM) { p.innerHTML = html; $('[data-c=edb]').textContent = ed.textContent.length + ' / 4000'; next(); return; }
      const iv = setInterval(() => { if (!ed.isConnected) return clearInterval(iv); i += 3; p.innerHTML = i >= plain.length ? html : esc(plain.slice(0, i)); $('[data-c=edb]').textContent = ed.textContent.length + ' / 4000'; ed.scrollTop = ed.scrollHeight; if (i >= plain.length) { clearInterval(iv); next(); } }, 14);
    };
    next();
  }, 650);
}
function sendProposal() {
  const em = $('#em'); if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(em.value.trim())) { em.classList.add('err'); em.focus(); toast('Проверьте e-mail клиента', 'err'); return; }
  const ok = $('#sndOk'); ok.classList.add('on'); setTimeout(() => { const pi = $('#progI') || $('#progI2'); pi && (pi.style.width = '100%'); }, 40);
  setTimeout(() => {
    const d = new Date(), dd = String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
    const t = calc.proposed();
    S.sent.unshift({ id: 'new' + Date.now(), date: dd, mi: ['Отправлено', 'sent'], arch: '—', status: ['sent', 'Отправлено', 1], sum: t ? rub(t) : '1 500 000 000 ₽', fact: '0 ₽', isNew: true });
    S.filter = 'all'; done('send'); go('client'); toast('Предложение отправлено на ' + esc(em.value.trim()), 'ok', 3200);
    setTimeout(() => { S.sent.forEach(q => q.isNew = false); }, 2200);
  }, 1500);
}
function toggleRow(id) {
  const q = [...S.sent, ...PROPOSALS].find(x => x.id === id); if (!q) return;
  if (!q.groups) { const base = PROPOSALS[0].groups; q.groups = base.map(g => ({ ...g, rows: g.rows.map(r => ({ ...r })) })); q.author = PROPOSALS[0].author; S.open[id] = false; const el = $(`[data-q="${id}"]`); if (el) { el.outerHTML = isM() ? mProposal(q) : proposalRow(q); } requestAnimationFrame(() => requestAnimationFrame(() => toggleRow(id))); return; }
  S.open[id] = !S.open[id]; const el = $(`[data-q="${id}"]`); if (el) el.classList.toggle('open', S.open[id]);
}

/* ---------- делегирование ---------- */
document.addEventListener('click', e => {
  const sbOpen = $$('.sel-box.open'); if (sbOpen.length && !e.target.closest('.sel-box')) sbOpen.forEach(b => b.classList.remove('open'));
  const el = e.target.closest('[data-act]'); if (!el || !app.contains(el)) { const cmd = e.target.closest('[data-cmd]'); if (cmd && app.contains(cmd)) { editorCmd(cmd); } return; }
  const fn = ACT[el.dataset.act]; if (fn) { const ev = { currentTarget: el, target: e.target }; fn(ev); }
});
document.addEventListener('mousedown', e => { if (e.target.closest('.ed-t button')) e.preventDefault(); });
function editorCmd(btn) { const c = btn.dataset.cmd; $('#edb').focus(); document.execCommand(c, false, c === 'foreColor' ? '#8aa0ff' : null); S.letter = $('#edb').innerHTML; btn.classList.add('on'); setTimeout(() => btn.classList.remove('on'), 180); }
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.amt || t.dataset.amt2) {
    const id = t.dataset.amt || S.sel, raw = t.value.replace(/\D/g, ''), n = Math.min(parseInt(raw) || 0, 9999999999);
    t.value = n ? fmt(n) : ''; t.classList.remove('err'); t.classList.toggle('has', n > 0);
    S.amounts[id] = n; if (!n) delete S.amounts[id];
    const other = t.dataset.amt ? $('.sp-p [data-amt2]') : $(`[data-amt="${id}"]`); if (other && S.sel === id) { other.value = n ? fmt(n) : ''; other.classList.toggle('has', n > 0); }
    const nw = $('.sp-p [data-new]'), od = $('.sp-p [data-old]'); if (nw && S.sel === id) { nw.value = n ? fmt(n * .6) : ''; od.value = n ? fmt(n * .4) : ''; }
    refreshRb(id); if (n > 0) done('amount'); return;
  }
  if (t.id === 'desc') { S.desc = t.value; $('[data-b=dcnt]').textContent = t.value.length + ' / 4000'; return; }
  if (t.id === 'fundsI') { const n = parseInt(t.value.replace(/\D/g, '')) || 0; t.value = n ? fmt(n) : ''; $('#fundsF').classList.remove('err'); $('#fundsE').textContent = ''; return; }
  if (t.id === 'em') { S.email = t.value; t.classList.remove('err'); $('[data-c=em]').textContent = t.value.length + ' / 99'; return; }
  if (t.id === 'sj') { S.subj = t.value; $('[data-c=sj]').textContent = t.value.length + ' / 120'; return; }
  if (t.id === 'aiT') { S.hintText = t.value; $('[data-c=aiT]').textContent = t.value.length + ' / 200'; return; }
  if (t.id === 'cd') S.callDate = t.value; if (t.id === 'ct') S.callTopic = t.value;
  if (t.id === 'edb') { S.letter = t.innerHTML; $('[data-c=edb]').textContent = t.textContent.length + ' / 4000'; }
});
document.addEventListener('focusin', e => { const t = e.target; if ((t.dataset.amt || t.dataset.amt2) && t.value) t.value = t.value.replace(/\s*₽/, ''); if (t.dataset.amt) { if (S.sel !== t.dataset.id && t.closest('.ps')) selectPos(t.closest('.ps').dataset.id); } });
document.addEventListener('focusout', e => { const t = e.target; if ((t.dataset.amt || t.dataset.amt2) && t.value && !/₽/.test(t.value)) t.value += ' ₽'; });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { const dd = $$('.sel-box.open'); if (dd.length) dd.forEach(b => b.classList.remove('open')); else if ($('#app .modal-wrap')) closeModal(); else if ($('#app .drawer-wrap')) closeDrawer(); else if ($('#app .sheet-wrap')) closeSheet(); else if (EMBED && !$('.welcome')) closeEmbed(); }
  if (e.key === 'Enter' && e.target.id === 'fundsI') ACT['funds-apply']();
  if (e.key === 'Enter' && (e.target.dataset.act || e.target.closest('[role=button]')) && e.target.tagName !== 'INPUT' && e.target.tagName !== 'BUTTON') e.target.click();
});

/* ---------- старт ---------- */
resetState();
if (innerWidth < 760) S.mode = 'mobile';
renderTasks();
render();
addEventListener('load', () => { fit(); $$('[data-seg]').forEach(seg); });
const q = new URLSearchParams(location.search); if (q.get('screen')) { S.screen = q.get('screen'); render(); } if (q.get('mode') === 'mobile') setMode('mobile');

/* ---------- приветствие при первом открытии ---------- */
(function welcome() {
  let seen = false; try { seen = sessionStorage.getItem('bcsDemoSeen') === '1'; } catch (e) {}
  if (seen || new URLSearchParams(location.search).get('screen')) return;
  const w = document.createElement('div'); w.className = 'welcome';
  w.innerHTML = `<div class="wl" role="dialog" aria-modal="true" aria-labelledby="wlT"><span class="wl-tag">Интерактивный прототип</span><h2 id="wlT">Ребалансировка портфеля<br>для финансовых советников</h2>
    <p>Это кликабельная версия экранов из кейса BCS. Всё, что выглядит интерактивным, работает: вводите суммы, подбирайте альтернативы, смотрите, как меняются график и метрики, отправляйте предложение клиенту.</p>
    <ul><li><i>${IC.pencil}</i><span>Меняйте суммы в карточках — расчёт и прогноз обновляются онлайн</span></li><li><i>${IC.info}</i><span>Наводите на иконки — появляются подсказки</span></li><li><i>${IC.grid}</i><span>Переключайте «Десктоп / Мобильная» в шапке — тот же сценарий на телефоне</span></li></ul>
    <button class="btn p" id="wlGo">Начать</button></div>`;
  document.body.appendChild(w); requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add('in')));
  const close = () => { try { sessionStorage.setItem('bcsDemoSeen', '1'); } catch (e) {} w.classList.remove('in'); setTimeout(() => { w.remove(); $('#tasks').classList.remove('shut'); }, 350); };
  $('#wlGo', w).addEventListener('click', close); w.addEventListener('click', e => { if (e.target === w) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.contains(w)) close(); });
})();
