/* Ядро прототипа: утилиты, состояние, подсказки, тосты, модалки, график */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const rub = n => fmt(n) + ' ₽';
const rubC = n => fmt(n) + ' RUB';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ease = t => 1 - Math.pow(1 - t, 3);
const wait = ms => new Promise(r => setTimeout(r, ms));

function tween(from, to, ms, fn, done) {
  if (RM) { fn(to); done && done(); return () => {}; }
  let raf = 0, t0 = 0, dead = false;
  const step = t => { if (dead) return; if (!t0) t0 = t; const k = clamp((t - t0) / ms, 0, 1); fn(from + (to - from) * ease(k)); if (k < 1) raf = requestAnimationFrame(step); else done && done(); };
  raf = requestAnimationFrame(step);
  return () => { dead = true; cancelAnimationFrame(raf); };
}

/* ---------- состояние ---------- */
const S = {
  mode: 'desktop', screen: 'rebalance', hints: false,
  pos: [], amounts: {}, sel: 'p4', extra: 0, base: 10000000, pres: 0, ai: true, range: 'month',
  desc: DESCRIPTION, probability: {}, planDate: {},
  email: 'client@mail.ru', tpl: 'Персональное финансовое предложение', subj: 'Персональное финансовое предложение',
  call: false, callDate: '01.12.2024', callTopic: '', notify: false, tone: 'vy', talked: 'yes', hintText: '', letter: '',
  sent: [], filter: 'all', open: { q1: true }, drawer: null, modal: null, bucket: 'wallet', sheet: null, mbucket: 'wallet', mcur: 'RUB', tasks: {}, healthTile: 0, healthOpen: { 0: true, 2: true }
};
function resetState() {
  Object.assign(S, {
    pos: POSITIONS.map(p => ({ ...p, tags: [...p.tags] })), amounts: {}, sel: 'p4', extra: 0, pres: 0, presList: [], ai: true, range: 'month',
    desc: DESCRIPTION, probability: {}, planDate: {}, email: 'client@mail.ru', tpl: 'Персональное финансовое предложение', subj: 'Персональное финансовое предложение',
    call: false, callDate: '01.12.2024', callTopic: '', notify: false, tone: 'vy', talked: 'yes', hintText: '', letter: defaultLetter(), sent: [], filter: 'all', open: { q1: true },
    drawer: null, modal: null, bucket: 'wallet', sheet: null, mbucket: 'wallet', mcur: 'RUB', healthTile: 0, healthOpen: { 0: true, 2: true }
  });
}
function defaultLetter() {
  return '<p><b style="font-size:17px">Здравствуйте, Екатерина Александровна!</b></p><p>Направляем вам персональное финансовое предложение, подготовленное с учетом ваших пожеланий и текущего состояния рынка. При изменении ситуации мы можем оперативно внести коррективы.</p><p>По всем интересующим вопросам обращайтесь ко мне.</p><p>С уважением,<br>Финансовый советник<br>Николай Павлов</p>';
}

/* ---------- расчёты ---------- */
const calc = {
  total() { return Object.values(S.amounts).reduce((a, b) => a + (b || 0), 0); },
  proposed() { return this.total() + S.extra; },
  wavg(key) { const t = this.total(); if (!t) return null; let s = 0; S.pos.forEach(p => { s += (S.amounts[p.id] || 0) * p[key]; }); return s / t; },
  yieldPct() { const w = this.wavg('y'); return w == null ? 5.23 : clamp(5.23 + (w - 38) / 9, 2.2, 11.8); },
  riskPct() { const w = this.wavg('r'); return w == null ? 24 : Math.round(clamp(w * 0.95 + 4, 6, 62)); },
  bucketSum(id) { return S.pos.filter(p => p.b === id).reduce((a, p) => a + (S.amounts[p.id] || 0), 0); },
  health() { const t = this.total(); const base = 9.2; return t ? clamp(base - (this.riskPct() - 24) / 14 + (this.yieldPct() - 5.23) / 8, 5.4, 9.9) : base; },
  dots(v, max = 6, scale = 100) { return clamp(Math.round(v / scale * max), 1, max); }
};

/* ---------- подсказки ---------- */
const tipEl = $('#tip');
function showTip(el) {
  const text = el.dataset.tip; if (!text) return;
  tipEl.innerHTML = text; tipEl.classList.add('on');
  const r = el.getBoundingClientRect(), tr = tipEl.getBoundingClientRect();
  let x = r.left + r.width / 2 - tr.width / 2, y = r.top - tr.height - 10, below = false;
  if (y < 8) { y = r.bottom + 10; below = true; }
  x = clamp(x, 8, innerWidth - tr.width - 8);
  tipEl.style.left = x + 'px'; tipEl.style.top = y + 'px'; tipEl.classList.toggle('below', below);
  tipEl.style.setProperty('--ax', clamp(r.left + r.width / 2 - x, 14, tr.width - 14) + 'px');
}
document.addEventListener('mouseover', e => { const el = e.target.closest('[data-tip]'); if (el) showTip(el); });
document.addEventListener('mouseout', e => { const el = e.target.closest('[data-tip]'); if (el && !el.contains(e.relatedTarget)) tipEl.classList.remove('on'); });
document.addEventListener('scroll', () => tipEl.classList.remove('on'), true);
document.addEventListener('click', e => { if (e.target.closest('[data-tip]') && matchMedia('(hover: none)').matches) { showTip(e.target.closest('[data-tip]')); setTimeout(() => tipEl.classList.remove('on'), 2200); } });

/* ---------- тосты ---------- */
function toast(msg, kind = 'ok', ms = 2600) {
  const t = document.createElement('div'); t.className = 'toast ' + kind;
  t.innerHTML = `<i>${kind === 'err' ? IC.close : kind === 'info' ? IC.info : IC.check}</i><span>${msg}</span>`;
  $('#toasts').appendChild(t); requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 400); }, ms);
}

/* ---------- задачи «Что попробовать» ---------- */
const TASKS = [
  ['amount', 'Введите сумму в карточке инструмента — цифры и график обновятся'],
  ['health', 'Откройте «Здоровье портфеля» (клик по сердцу)'],
  ['alt', 'Подберите альтернативу из каталога'],
  ['funds', 'Довнесите средства кнопкой «Изменить»'],
  ['send', 'Отправьте предложение клиенту (кнопка в шапке)'],
  ['drawer', 'Откройте карточку «Конверсия в сделку»'],
  ['mobile', 'Переключите прототип на мобильную версию']
];
function done(id) {
  if (S.tasks[id]) return; S.tasks[id] = 1; renderTasks();
  const n = Object.keys(S.tasks).length; if (n === TASKS.length) toast('Все сценарии пройдены — вы изучили весь прототип', 'ok', 4200);
}
function renderTasks() {
  $('#tasksL').innerHTML = TASKS.map(([id, t]) => `<li class="${S.tasks[id] ? 'ok' : ''}"><i>${IC.check}</i><span>${t}</span></li>`).join('');
  $('#tasksN').textContent = Object.keys(S.tasks).length + '/' + TASKS.length;
}

/* ---------- слои: модалки и drawer ---------- */
function layer() { return $('#app .layer'); }
function openModal(html, cls = '') {
  closeModal(true);
  const l = layer(); const m = document.createElement('div'); m.className = 'modal-wrap ' + cls; m.innerHTML = `<div class="scrim" data-act="close-modal"></div><div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  l.appendChild(m); requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('in'))); S.modal = cls; return m;
}
function closeModal(instant) {
  const m = $('#app .modal-wrap'); if (!m) return; S.modal = null;
  if (instant) { m.remove(); return; } m.classList.remove('in'); setTimeout(() => m.remove(), 280);
}
function openDrawer(html) {
  closeDrawer(true);
  const l = layer(); const m = document.createElement('div'); m.className = 'drawer-wrap'; m.innerHTML = `<div class="scrim" data-act="close-drawer"></div><aside class="drawer" role="dialog" aria-modal="true">${html}</aside>`;
  l.appendChild(m); requestAnimationFrame(() => requestAnimationFrame(() => m.classList.add('in'))); return m;
}
function closeDrawer(instant) {
  const m = $('#app .drawer-wrap'); if (!m) return; S.drawer = null;
  if (instant) { m.remove(); return; } m.classList.remove('in'); setTimeout(() => m.remove(), 320);
}

/* ---------- скелетоны при входе на экран ---------- */
function skeletons(root) {
  const els = $$('[data-sk]', root);
  if (RM) return;
  els.forEach((el, i) => { el.classList.add('sk'); const d = 160 + i * 90 + Math.random() * 120; setTimeout(() => { el.classList.remove('sk'); el.classList.add('sk-in'); setTimeout(() => el.classList.remove('sk-in'), 600); }, d + 260); });
}

/* ---------- график прогноза ---------- */
const Chart = (() => {
  const W = 400, H = 120, PAD = 6;
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function build(range) {
    const n = range === 'week' ? 28 : 36, today = Math.round(n * 0.7);
    const r = rnd(range === 'week' ? 7 : 11), cur = [], hist = [];
    let v = 0.2;
    for (let i = 0; i < n; i++) { v += (r() - 0.42) * 0.09 + 0.012; v = clamp(v, 0.08, 0.7); hist.push(v); }
    for (let i = 0; i < n; i++) cur.push(i <= today ? hist[i] : hist[today] + (i - today) * 0.004 + (hist[i] - hist[today]) * 0.2);
    return { n, today, cur };
  }
  const base = {}; ['month', 'week'].forEach(k => base[k] = build(k));
  function model(range, yld) {
    const b = base[range], lift = (yld - 5.23) * 0.032, up = 0.012 + (yld - 3) * 0.0035;
    const now = b.cur.map((v, i) => i < b.today ? null : b.cur[b.today] + (i - b.today) * up + lift * (i - b.today) / (b.n - b.today) * 4 + Math.sin(i * 0.9) * 0.012);
    const band = now.map((v, i) => v == null ? null : 0.01 + (i - b.today) * 0.0042);
    return { ...b, now, band };
  }
  const x = (i, n) => PAD + i * (W - PAD * 2) / (n - 1), y = v => H - 10 - clamp(v, 0, 1.05) * (H - 24);
  const path = (arr, n, from = 0) => { let d = ''; arr.forEach((v, i) => { if (v == null || i < from) return; d += (d ? 'L' : 'M') + x(i, n).toFixed(1) + ' ' + y(v).toFixed(1); }); return d; };
  function svg(m, showAI) {
    const { n, today, cur, now, band } = m;
    const upper = [], lower = []; now.forEach((v, i) => { if (v == null) return; upper.push(x(i, n).toFixed(1) + ' ' + y(v + band[i]).toFixed(1)); lower.unshift(x(i, n).toFixed(1) + ' ' + y(v - band[i]).toFixed(1)); });
    const bandD = upper.length ? 'M' + upper.join('L') + 'L' + lower.join('L') + 'Z' : '';
    const grid = [0.2, 0.45, 0.7, 0.95].map(g => `<path class="gl" d="M${PAD} ${y(g)}H${W - PAD}"/>`).join('');
    const tx = x(today, n);
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="ch-svg"><defs><linearGradient id="gcur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a59" stop-opacity=".28"/><stop offset="1" stop-color="#ff7a59" stop-opacity="0"/></linearGradient></defs>${grid}
      <path class="ar" d="${path(cur, n)}L${x(n - 1, n)} ${H - 6}L${x(0, n)} ${H - 6}Z" fill="url(#gcur)"/>
      <path class="band ${showAI ? '' : 'off'}" d="${bandD}"/>
      <path class="ln cur" d="${path(cur, n)}"/>
      <path class="ln nw ${showAI ? '' : 'off'}" d="${path(now, n, today)}"/>
      <path class="td" d="M${tx} 4V${H - 8}"/>
      <g class="hv"><path class="hl" d=""/><circle class="hc" r="3.2" fill="#ff7a59"/><circle class="hn" r="3.2" fill="#7c93ff"/></g></svg>`;
  }
  function mount(host, range, yld, showAI, m0) {
    const m = model(range, yld);
    host.innerHTML = svg(m, showAI) + `<span class="today" style="left:${(PAD + m.today * (W - PAD * 2) / (m.n - 1)) / W * 100}%">Сегодня</span><div class="ch-tip"></div>`;
    const s = $('svg', host); const lines = $$('.ln', s); lines.forEach(l => { const L = l.getTotalLength ? l.getTotalLength() : 600; if (!RM) { l.style.strokeDasharray = l.classList.contains('nw') ? '5 5' : L; l.style.strokeDashoffset = l.classList.contains('nw') ? 0 : L; l.style.transition = 'none'; requestAnimationFrame(() => { l.style.transition = 'stroke-dashoffset 1.1s cubic-bezier(.2,.7,.2,1)'; l.style.strokeDashoffset = 0; }); } });
    host._m = m; host._r = range;
    const tip = $('.ch-tip', host), hv = $('.hv', s);
    host.onmousemove = e => {
      const r = s.getBoundingClientRect(), px = clamp((e.clientX - r.left) / r.width, 0, 1), i = Math.round(px * (m.n - 1)), xx = x(i, m.n);
      const c = m.cur[i], nw = m.now[i];
      hv.classList.add('on'); $('.hl', hv).setAttribute('d', `M${xx} 4V${H - 8}`);
      $('.hc', hv).setAttribute('cx', xx); $('.hc', hv).setAttribute('cy', y(c));
      const hn = $('.hn', hv); if (nw != null && showAI) { hn.setAttribute('cx', xx); hn.setAttribute('cy', y(nw)); hn.style.display = ''; } else hn.style.display = 'none';
      const lbl = range === 'week' ? ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'][Math.floor(i / 4) % 7] + ', неделя ' + (Math.floor(i / 7) + 1) : MONTHS[Math.floor(i / m.n * 12) % 12] + ' ' + (25 + Math.floor(i / m.n * 12 / 12));
      tip.innerHTML = `<b>${lbl}</b><span><i style="background:#ff7a59"></i>Текущий ${(c * 14).toFixed(2).replace('.', ',')}%</span>${nw != null && showAI ? `<span><i style="background:#7c93ff"></i>Новый ${(nw * 14 + (yld - 5.23) * .3).toFixed(2).replace('.', ',')}%</span>` : ''}`;
      tip.classList.add('on'); tip.style.left = clamp(px * 100, 14, 78) + '%';
    };
    host.onmouseleave = () => { hv.classList.remove('on'); tip.classList.remove('on'); };
    return m;
  }
  /* плавное обновление «нового» прогноза без пересборки */
  function update(host, yld, showAI) {
    if (!host || !host._m) return;
    const old = host._m, range = host._r, nm = model(range, yld), s = $('svg', host); if (!s) return;
    const nwEl = $('.nw', s), bandEl = $('.band', s);
    const from = old.now.map((v, i) => v == null ? null : v), to = nm.now;
    tween(0, 1, 650, k => {
      const cur = { ...old, now: from.map((v, i) => v == null ? null : v + (to[i] - v) * k), band: old.band.map((v, i) => v == null ? null : v + (nm.band[i] - v) * k) };
      const upper = [], lower = [];
      cur.now.forEach((v, i) => { if (v == null) return; upper.push(x(i, cur.n).toFixed(1) + ' ' + y(v + cur.band[i]).toFixed(1)); lower.unshift(x(i, cur.n).toFixed(1) + ' ' + y(v - cur.band[i]).toFixed(1)); });
      nwEl.setAttribute('d', path(cur.now, cur.n, cur.today)); bandEl.setAttribute('d', upper.length ? 'M' + upper.join('L') + 'L' + lower.join('L') + 'Z' : '');
    }, () => { host._m = nm; });
    nwEl.classList.toggle('off', !showAI); bandEl.classList.toggle('off', !showAI);
  }
  return { mount, update, model };
})();

/* ---------- анимированные числа ---------- */
function setNum(el, to, format, ms = 600) {
  if (!el) return; const from = el._v == null ? 0 : el._v; el._v = to;
  if (el._stop) el._stop(); el._stop = tween(from, to, ms, v => { el.textContent = format(v); });
}
function pulse(el) { if (!el || RM) return; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
