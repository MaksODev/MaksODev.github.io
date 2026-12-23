/* Плеер кликабельных прототипов: экраны из макетов Figma + горячие зоны, переходы и дорисованные меню */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const q = new URLSearchParams(location.search);
const CASE = (q.get('case') || 'linea').replace(/[^a-z]/g, '');
if (CASE === 'gpb' && !q.has('bare')) {
  const credit = new URL('credit/index.html', location.href);
  q.delete('case');
  credit.search = q.toString();
  location.replace(credit.href);
  return;
}
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* прототип открыт поверх страницы кейса: «К кейсу» и Esc закрывают окно */
const EMBED = parent !== window && q.get('embed') === '1';
const closeEmbed = () => parent.postMessage({ type: 'proto-close' }, '*');
if (EMBED) document.addEventListener('click', e => { if (e.target.closest('#toCase')) { e.preventDefault(); closeEmbed(); } }, true);
const LOCK = '<svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>';
const OK = '<svg viewBox="0 0 16 16"><path d="m3.500 8.500 3 3 6-7"/></svg>';
let P, mode, M, cur = null, hist = [], seen = new Set(), timer = 0, layer = null, ST = {}, WG = [];
const dev = $('#dev'), view = $('#view'), over = $('#over'), stage = $('#stage');

const s = document.createElement('script'); s.src = `data/${CASE}.js?v=20261215-2`;
s.onload = init; s.onerror = () => { $('#iTitle').textContent = 'Прототип не найден'; toast('Не удалось загрузить прототип'); };
document.head.appendChild(s);

function init() {
  P = window.PROTO; document.title = P.title + ' — интерактивный прототип';
  $('#pTitle').textContent = P.title;
  const from = q.get('from') || '';
  $('#toCase').href = '../' + (from.startsWith('preview') ? 'preview/' : '') +
    (from.endsWith('en') ? P.back.replace('.html','-en.html') : P.back);
  const modes = Object.keys(P.modes);
  mode = modes.includes(q.get('mode')) ? q.get('mode') : (innerWidth < 760 && modes.includes('mobile') ? 'mobile' : modes[0]);
  if (modes.length > 1) { const sg = $('#modeSeg'); sg.hidden = false; sg.onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.m !== mode) setMode(b.dataset.m); }; }
  $('#flow').onchange = e => { hist = []; go(e.target.value, 'fade', true); e.target.blur(); };
  $('#bPrev').onclick = back; $('#bRestart').onclick = restart;
  $('#bHint').onclick = e => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', on); dev.classList.toggle('hints', on); toast(on ? 'Рабочие зоны подсвечены. Серым пунктиром — то, что в демо недоступно' : 'Подсветка выключена'); };
  addEventListener('resize', fit);
  document.addEventListener('keydown', e => { if (/^(SELECT|INPUT|TEXTAREA)$/.test(e.target.tagName)) return; if (e.key === 'ArrowLeft' || e.key === 'Backspace') { e.preventDefault(); back(); } else if (e.key.toLowerCase() === 'r' || e.key.toLowerCase() === 'к') restart(); else if (e.key === 'Escape') { if (over.querySelector('.pop,.bs,.nab')) closeOver(); else if (!window.Remark.close(layer) && EMBED) closeEmbed(); } });
  setMode(mode, q.get('screen'));
  welcome();
}
function setMode(m, screen) {
  mode = m; M = P.modes[m]; hist = []; cur = null; seen = new Set(); ST = {}; view.innerHTML = ''; layer = null; closeOver();
  [...$('#modeSeg').children].forEach(b => b.classList.toggle('on', b.dataset.m === m));
  dev.className = 'dev ' + M.device + (M.light ? ' light' : '') + ($('#bHint').getAttribute('aria-pressed') === 'true' ? ' hints' : '');
  dev.style.setProperty('--sbg', M.bg || '#000'); $('#url').textContent = P.url || '';
  dev.style.setProperty('--app-font', M.font || 'Inter');
  const th = M.theme || {}; Object.entries(th).forEach(([k, v]) => dev.style.setProperty('--p-' + k, v));
  $('#flow').innerHTML = M.flows.map(f => `<option value="${f[1]}">${f[0]}</option>`).join('');
  fit(); go(M.screens[screen] ? screen : M.start, 'none', true);
}
function fit() {
  if (!M) return;
  if (q.get('bare')) { const sc = M.screens[q.get('screen')] || M.screens[M.start]; const w = +q.get('bare'), h = Math.round(w * sc.h / sc.w); document.body.classList.add('bare'); if (q.get('hints')) dev.classList.add('hints'); dev.style.width = w + 'px'; dev.style.height = h + (M.device === 'phone' ? 0 : 36) + 'px'; return; }
  const [w, h] = M.size, narrow = innerWidth <= 1020;
  const info = narrow ? 0 : 330, capH = narrow ? 52 : 0;
  const availW = stage.clientWidth - info - (narrow ? 24 : 48), availH = stage.clientHeight - (narrow ? 24 : 36) - capH;
  let dw, dh;
  if (M.device === 'phone') { dh = Math.min(availH - 24, 880); dw = dh * w / h; if (dw > availW - 24) { dw = availW - 24; dh = dw * h / w; } }
  else { dw = Math.min(availW, (availH - 36) * w / h, 1500); dh = dw * h / w + 36; }
  dev.style.width = Math.floor(dw) + 'px'; dev.style.height = Math.floor(dh) + 'px';
  dev.style.setProperty('--r', Math.round(dw * 0.125) + 'px');
  dev.style.setProperty('--fs', (M.device === 'phone' ? dw / 375 * 14 : Math.max(11, dw / 1300 * 14)).toFixed(1) + 'px');
}
const imgSrc = sc => `img/${sc.img}.webp?v=${P.v || 1}`;
function preload(sc) { const ids = new Set(); (sc.hs || []).forEach(h => { if (h.to) ids.add(h.to); (h.pop && h.pop.items || []).forEach(i => i.to && ids.add(i.to)); }); if (sc.auto) ids.add(sc.auto.to); if (sc.down) ids.add(sc.down); if (sc.up) ids.add(sc.up); ids.forEach(id => { const x = M.screens[id]; if (x) new Image().src = imgSrc(x); }); }
function build(id) {
  const sc = M.screens[id], [W] = [sc.w];
  const L = el('div', q.get('bare') ? 'layer' : 'layer loading'), scroll = el('div', 'sc'), pg = el('div', 'pg'), img = new Image();
  img.alt = sc.title; img.draggable = false; img.decoding = q.get('bare') ? 'sync' : 'async';
  const done = () => L.classList.remove('loading'); img.onload = done; img.onerror = () => { if (!img.dataset.r) { img.dataset.r = 1; setTimeout(() => img.src = imgSrc(sc) + '&r=1', 500); } else done(); };
  img.width = sc.w; img.height = sc.h; img.src = imgSrc(sc); if (img.complete) done();
  pg.appendChild(img);
  const pct = r => ({ left: r[0] / W * 100 + '%', top: r[1] / sc.h * 100 + '%', width: r[2] / W * 100 + '%', height: r[3] / sc.h * 100 + '%' });
  pg.style.setProperty('--W', W);
  (sc.fx || []).forEach(f => addFx(pg, pct, f));
  (sc.hs || []).forEach(h => {
    const b = el('button', 'hs' + (h.na ? ' na' : '')); b.type = 'button'; Object.assign(b.style, pct(h.r));
    b.setAttribute('aria-label', h.label || (h.na ? 'Недоступно в демо: ' + h.na : (h.to && M.screens[h.to] ? 'Перейти: ' + M.screens[h.to].title : 'Действие')));
    b.style.setProperty('--rad', h.rad == null ? 10 : h.rad);
    if (h.z) b.style.zIndex = h.z;
    if (h.btn) { b.classList.add('drawn'); b.textContent = h.btn; }
    b.onclick = e => { e.stopPropagation(); ripple(e); act(h, e, pg, pct); };
    pg.appendChild(b);
  });
  (sc.wg || []).forEach((w, i) => widget(pg, pct, sc, w, i));
  scroll.appendChild(pg); L.appendChild(scroll);
  if (sc.foot) {
    const f = el('div', 'foot' + (sc.foot.flat ? ' flat' : '')), im = new Image(); f.style.setProperty('--W', W); im.src = `img/${sc.foot.img}.webp?v=${P.v || 1}`; im.alt = ''; f.appendChild(im);
    sc.foot.hs.forEach(h => { const b = el('button', 'hs' + (h.na ? ' na' : '')); b.type = 'button'; Object.assign(b.style, { left: h.r[0] / W * 100 + '%', top: h.r[1] / sc.foot.h * 100 + '%', width: h.r[2] / W * 100 + '%', height: h.r[3] / sc.foot.h * 100 + '%' }); b.style.setProperty('--rad', h.rad || 28); b.setAttribute('aria-label', h.label || (h.na ? 'Недоступно в демо: ' + h.na : 'Записаться')); b.onclick = e => { e.stopPropagation(); ripple(e); act(h, e, pg, pct); }; f.appendChild(b); });
    L.appendChild(f);
  }
  if (sc.head) { const t = el('div', 'head'), im = new Image(); im.src = `img/${sc.head.img}.webp?v=${P.v || 1}`; im.alt = ''; t.appendChild(im); L.appendChild(t); scroll.addEventListener('scroll', () => t.classList.toggle('on', scroll.scrollTop > 6), { passive: true }); }
  L.addEventListener('click', e => { if (e.target.closest('.hs,.w')) return; ripple(e); if (sc.auto && !(sc.hs || []).some(h => !h.na) && !(sc.wg || []).length) go(sc.auto.to, sc.auto.t || 'fade'); });
  /* прокрутка между «кадрами» одной страницы */
  let acc = 0, ty = null;
  const atEnd = () => scroll.scrollTop + scroll.clientHeight >= scroll.scrollHeight - 2, atTop = () => scroll.scrollTop <= 1;
  scroll.addEventListener('wheel', e => { if (e.deltaY > 0 && sc.down && atEnd()) { acc += e.deltaY; if (acc > 60) { acc = 0; go(sc.down, 'up'); } } else if (e.deltaY < 0 && sc.up && atTop()) { acc += e.deltaY; if (acc < -60) { acc = 0; go(sc.up, 'down'); } } else acc = 0; }, { passive: true });
  scroll.addEventListener('touchstart', e => ty = e.touches[0].clientY, { passive: true });
  scroll.addEventListener('touchend', e => { if (ty == null) return; const d = ty - e.changedTouches[0].clientY; ty = null; if (d > 55 && sc.down && atEnd()) go(sc.down, 'up'); else if (d < -55 && sc.up && atTop()) go(sc.up, 'down'); }, { passive: true });
  return L;
}
function ripple(e) { if (RM) return; const r = over.getBoundingClientRect(); const d = el('i', 'rip'); d.style.left = e.clientX - r.left + 'px'; d.style.top = e.clientY - r.top + 'px'; over.appendChild(d); setTimeout(() => d.remove(), 600); }
function addFx(pg, pct, f) { const d = el('div', 'fx ' + f.k); Object.assign(d.style, pct(f.r)); if (f.k === 'arc') d.innerHTML = ARC(f); if (f.c) d.style.setProperty('--c', f.c); if (f.bw) d.style.setProperty('--bw', f.bw); if (f.d) d.style.setProperty('--d', f.d); pg.appendChild(d); return d; }
/* один вращающийся индикатор загрузки: дорожка и дуга */
function ARC(f) {
  const a = f.from || '#d4ff6a', b = f.to || '#3ee6a8', r = 43.4, len = 2 * Math.PI * r;
  return `<svg viewBox="0 0 92 92"><defs><linearGradient id="arcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><circle cx="46" cy="46" r="43" fill="none" stroke="${f.track || 'rgba(255,255,255,.1)'}" stroke-width="${f.sw || 6}"/><circle class="a" cx="46" cy="46" r="${r}" fill="none" stroke="url(#arcg)" stroke-width="${(f.sw || 6) - .8}" stroke-linecap="round" stroke-dasharray="${len * .7} ${len}"/></svg>`;
}
function act(h, e, pg, pct) {
  if (h.na) return naBubble(h.na, e);
  if (h.need) { const sc = M.screens[cur]; const bad = h.need.find(([k, v]) => { const val = ST[k] !== undefined ? ST[k] : defaultOf(sc, k); return v === '*' ? !val : val !== v; }); if (bad) return naBubble(h.needMsg || 'Сначала заполните обязательные поля', e, 'Проверьте данные'); }
  if (h.set) Object.assign(ST, h.set);
  if (h.reset) { h.reset.forEach(k => ST[k] = '__none'); refreshWidgets(); }
  if (h.fx && pg) { const d = addFx(pg, pct, { k: 'ring', r: h.fx }); setTimeout(() => d.remove(), 1800); }
  if (h.pop) return popover(h.pop, e);
  if (h.sheet) return sheet(h.sheet);
  if (h.toast) toast(h.toast);
  if (h.back) { if (!hist.length && h.to) return go(h.to, 'back', true); return back(); }
  if (h.to) go(h.to, h.t || 'push', !!h.replace, h);
}
function defaultOf(sc, key) { const w = (sc.wg || []).filter(x => x.key === key); if (!w.length) return undefined; if (w[0].k === 'check') return !!w[0].sel; if (w[0].k === 'chip' || w[0].k === 'radio') { const on = w.find(x => x.sel); return on ? on.val : null; } return w[0].sel !== undefined ? w[0].sel : w[0].default !== undefined ? w[0].default : w[0].val; }
function refreshWidgets() { WG.forEach(f => f()); }

/* ====== живые элементы поверх макета ====== */
const SVG = {
  heart: f => `<svg viewBox="0 0 24 24" class="gl"><path d="M12 20.3S3.4 15.4 3.4 9.4C3.4 6.7 5.5 4.7 8 4.7c1.7 0 3.2 1 4 2.4.8-1.4 2.3-2.4 4-2.4 2.5 0 4.600 2 4.600 4.700 0 6-8.600 10.900-8.600 10.900z" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  star: f => `<svg viewBox="0 0 24 24" class="gl"><path d="m12 3.2 2.700 5.600 6.100.800-4.500 4.300 1.100 6.100-5.400-3-5.400 3 1.100-6.100-4.500-4.300 6.100-.800z" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  bookmark: f => `<svg viewBox="0 0 24 24" class="gl"><path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  mic: f => `<svg viewBox="0 0 24 24" class="gl" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>${f ? '' : '<path d="M4 4l16 16"/>'}</svg>`,
  check: '<svg viewBox="0 0 24 24" class="ck" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5.500 12.500 4.200 4.200L18.500 8"/></svg>'
};
function px(n) { return `calc(${n} * 100cqw / var(--W))`; }
function widget(pg, pct, sc, w, idx) {
  const mk = (tag, cls, r) => { const d = el(tag, 'w ' + cls); Object.assign(d.style, pct(r || w.r)); pg.appendChild(d); return d; };
  const reg = fn => { fn(); WG.push(() => { if (pg.isConnected || true) fn(); }); };
  const touched = () => ST[w.key] !== undefined;
  const click = (d, fn) => d.addEventListener('click', e => { e.stopPropagation(); ripple(e); fn(e); refreshWidgets(); });
  if (w.k === 'chip') {
    const d = mk('button', 'chip' + (w.al === 'left' ? ' al' : '')); d.type = 'button'; d.style.fontFamily = w.ff; d.style.fontWeight = w.fw; d.style.fontSize = px(w.fs); d.style.borderRadius = px(w.rad);
    const isOn = () => { if (!touched()) return !!w.sel; const v = ST[w.key]; return w.multi ? !!(v && v.has && v.has(w.val)) : v === w.val; };
    reg(() => { const on = isOn(), st = on ? w.on : w.off; d.style.background = st.bg; d.style.color = st.fg; d.style.setProperty('--bd', st.bd); d.style.setProperty('--cover', st.bg === 'transparent' ? 'transparent' : (st.bg.startsWith('#') ? st.bg : 'transparent')); d.classList.toggle('on', on); d.classList.toggle('ring', !!w.ring); d.setAttribute('aria-pressed', on);
      const label = on && w.onLabel ? w.onLabel : w.label; d.innerHTML = w.ring ? '' : `<span>${label}</span>${w.sub ? `<small>${w.sub}</small>` : ''}`; d.setAttribute('aria-label', label || 'Выбрать'); });
    click(d, () => { if (w.multi) { let v = ST[w.key]; if (!v || !v.has) v = new Set(sc.wg.filter(x => x.key === w.key && x.sel).map(x => x.val)); v.has(w.val) ? v.delete(w.val) : v.add(w.val); ST[w.key] = v; } else ST[w.key] = w.val; if (w.toast) toast(w.toast); });
  } else if (w.k === 'icon') {
    const d = mk('button', 'icon'); d.type = 'button'; d.style.borderRadius = px(w.rad); d.style.setProperty('--sz', px(w.sz || 22));
    const isOn = () => touched() ? !!ST[w.key] : !!w.sel;
    let first = true;
    reg(() => { const on = isOn(); d.style.background = w.kind === 'mic' && !on ? (w.offBg || w.bg) : w.bg; d.style.color = on ? w.on : w.off; d.innerHTML = SVG[w.kind](on); d.setAttribute('aria-pressed', on); d.setAttribute('aria-label', { heart: 'В избранное', star: 'В избранное', bookmark: 'В закладки', mic: 'Микрофон' }[w.kind]); });
    click(d, () => { const v = !isOn(); ST[w.key] = v; d.classList.remove('pop-i'); void d.offsetWidth; d.classList.add('pop-i'); toast({ heart: v ? 'Добавлено в избранное' : 'Убрано из избранного', star: v ? 'Добавлено в избранное' : 'Убрано из избранного', bookmark: v ? 'Сохранено в закладки' : 'Убрано из закладок', mic: v ? 'Микрофон включён' : 'Микрофон выключен' }[w.kind]); });
  } else if (w.k === 'check' || w.k === 'radio') {
    const radio = w.k === 'radio'; const d = mk('span', 'box'); d.style.borderRadius = radio ? '50%' : px(w.rad == null ? 6 : w.rad);
    const isOn = () => radio ? (touched() ? ST[w.key] === w.val : !!w.sel) : (touched() ? !!ST[w.key] : !!w.sel);
    reg(() => { const on = isOn(), st = on ? w.on : w.off; d.style.background = st.bg; d.style.color = st.fg; d.style.borderColor = w.mark ? 'transparent' : st.bd; d.innerHTML = SVG.check; d.classList.toggle('on', on); });
    const hit = el('button', 'w hit'); hit.type = 'button'; Object.assign(hit.style, pct(w.hit || [w.r[0] - 8, w.r[1] - 8, w.r[2] + 16, w.r[3] + 16])); hit.style.borderRadius = px(14); hit.setAttribute('aria-label', 'Отметить'); pg.appendChild(hit);
    const tog = () => { ST[w.key] = radio ? w.val : !isOn(); };
    click(hit, tog);
  } else if (w.k === 'switch') {
    const d = mk('button', 'sw'); d.type = 'button'; d.innerHTML = '<i></i>'; const isOn = () => touched() ? !!ST[w.key] : !!w.sel;
    reg(() => { d.classList.toggle('on', isOn()); d.setAttribute('aria-pressed', isOn()); }); if (w.onBg) d.style.setProperty('--on', w.onBg);
    click(d, () => { ST[w.key] = !isOn(); toast(ST[w.key] ? 'Включено' : 'Выключено'); });
    if (w.hit) { const hit = el('button', 'w hit'); Object.assign(hit.style, pct([w.hit[0], w.hit[1], w.r[0] - w.hit[0] - 4, w.hit[3]])); hit.style.borderRadius = px(14); pg.appendChild(hit); click(hit, () => d.click()); }
  } else if (w.k === 'stars') {
    const d = mk('div', 'stars'); d.style.background = w.bg;
    reg(() => { const v = touched() ? ST[w.key] : w.val; d.innerHTML = w.xs.map((x, i) => `<button type="button" data-n="${i + 1}" aria-label="${i + 1} из 5" class="${i < v ? 'on' : ''}" style="left:${(x - w.r[0]) / w.r[2] * 100}%;width:${w.sz / w.r[2] * 100}%">${SVG.star(i < v)}</button>`).join(''); });
    d.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; ripple(e); ST[w.key] = +b.dataset.n; refreshWidgets(); toast('Ваша оценка: ' + ST[w.key] + ' из 5'); });
  } else if (w.k === 'keys') {
    const boxes = w.boxes.map(r => { const d = mk('div', 'kbox', r); d.style.borderRadius = px(w.brad); d.style.fontFamily = w.ff || 'inherit'; d.style.fontSize = px(w.fs || 22); return d; });
    let v = '';
    const draw = () => boxes.forEach((d, i) => { d.style.background = w.bg; d.style.color = w.fg; d.style.borderColor = i === v.length ? w.abd : w.bd; d.innerHTML = i < v.length ? (w.dot ? '<i></i>' : v[i]) : (i === v.length ? '<u></u>' : ''); d.classList.toggle('act', i === v.length); });
    draw();
    w.keys.forEach(([r, k]) => { const b = mk('button', 'key', r); b.type = 'button'; b.style.borderRadius = px(8); b.setAttribute('aria-label', k === 'del' ? 'Стереть' : k); b.addEventListener('click', e => { e.stopPropagation(); ripple(e); if (k === 'del') v = v.slice(0, -1); else if (v.length < boxes.length) v += k; draw(); if (v.length === boxes.length) { clearTimeout(timer); timer = setTimeout(() => go(w.to, 'fade'), 520); } }); });
  } else if (w.k === 'text') {
    const d = mk('div', 'txt'); Object.assign(d.style, { background: w.bg, color: w.fg, fontFamily: w.ff, fontWeight: w.fw, fontSize: px(w.fs) });
    if (w.chev) d.classList.add('selbox');
    reg(() => { d.textContent = w.map[ST[w.key] || w.default]; d.style.display = w.always || (ST[w.key] && ST[w.key] !== w.default) ? '' : 'none'; });
  } else if (w.k === 'panel') {
    const d = mk('div', 'panel'); d.style.background = w.bg; d.style.padding = px(w.pad || 0); d.addEventListener('click', e => e.stopPropagation());
    reg(() => { const v = ST[w.key]; const show = w.vals.includes(v); d.style.display = show ? '' : 'none'; if (show) d.innerHTML = w.html[v]; });
  } else if (w.k === 'slices') {
    const d = mk('div', 'panel'); d.addEventListener('click', e => e.stopPropagation());
    reg(() => { const v = ST[w.key]; const list = w.slices[v]; d.style.display = list ? '' : 'none'; if (!list) return; d.style.background = w.bg; d.innerHTML = '';
      list.forEach(s_ => { const [sx, sy, sw, sh] = s_.src; const c = el('button', 'w slice'); c.type = 'button'; c.style.cssText = `left:0;width:100%;top:${(s_.y - w.r[1]) / w.r[3] * 100}%;height:${sh / w.r[3] * 100}%;background-image:url(${imgSrc(sc)});background-size:${sc.w / sw * 100}% auto;background-position:0 ${sy / (sc.h - sh) * 100}%`; c.onclick = e => { e.stopPropagation(); ripple(e); go(s_.to, 'push'); }; d.appendChild(c); }); });
  } else if (w.k === 'slider' || w.k === 'range') {
    const dual = w.k === 'range'; const d = mk('div', 'sld'); d.style.background = w.bg; if (w.fill) d.style.setProperty('--fill', w.fill);
    d.innerHTML = `<div class="tr"><i></i></div><b></b>${dual ? '<b></b><em></em><em></em>' : ''}${dual ? `<small>${w.sub[0]}</small><small class="r">${w.sub[1]}</small>` : ''}`;
    let val = dual ? [...w.val] : [w.val]; if (touched()) val = [...[].concat(ST[w.key])];
    if (w.ty) { const t = (w.ty - w.r[1]) / w.r[3] * 100; d.querySelector('.tr').style.top = t + '%'; d.querySelectorAll('b').forEach(b => b.style.top = t + '%'); d.querySelectorAll('em').forEach(m => m.style.top = `calc(${t}% + ${px(15)})`); }
    let lab = null; if (w.label) { lab = mk('div', 'sld-v', w.label); }
    const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const toP = v => { if (w.p0 == null) return (v - w.min) / (w.max - w.min); return v <= w.val ? (v - w.min) / (w.val - w.min) * w.p0 : w.p0 + (v - w.val) / (w.max - w.val) * (1 - w.p0); };
    const toV = p => { if (w.p0 == null) return w.min + p * (w.max - w.min); return p <= w.p0 ? w.min + p / w.p0 * (w.val - w.min) : w.val + (p - w.p0) / (1 - w.p0) * (w.max - w.val); };
    const paint = () => { const p = val.map(v => toP(v) * 100); const k = d.querySelectorAll('b'), f = d.querySelector('.tr i'); k.forEach((b, i) => b.style.left = `calc(${px(12)} + (100% - ${px(24)}) * ${p[i] / 100})`); f.style.left = dual ? p[0] + '%' : '0'; f.style.width = dual ? p[1] - p[0] + '%' : p[0] + '%'; if (dual) d.querySelectorAll('em').forEach((e2, i) => { e2.textContent = fmt(val[i]); e2.style.left = k[i].style.left; }); if (lab) lab.textContent = fmt(val[0]) + (w.suffix || ''); ST[w.key] = dual ? [...val] : val[0]; refreshCalc(pg); };
    paint();
    let drag = -1;
    const move = e => { const r = d.querySelector('.tr').getBoundingClientRect(); let v = toV(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))); v = Math.round(v / w.step) * w.step; v = Math.min(w.max, Math.max(w.min, v)); if (dual) v = drag === 0 ? Math.min(v, val[1] - w.step) : Math.max(v, val[0] + w.step); val[drag] = v; paint(); };
    d.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); const r = d.querySelector('.tr').getBoundingClientRect(), x = (e.clientX - r.left) / r.width; drag = dual ? (Math.abs(x - toP(val[0])) < Math.abs(x - toP(val[1])) ? 0 : 1) : 0; d.setPointerCapture(e.pointerId); move(e); });
    d.addEventListener('pointermove', e => { if (drag >= 0) move(e); }); d.addEventListener('pointerup', () => drag = -1); d.addEventListener('pointercancel', () => drag = -1); d.addEventListener('click', e => e.stopPropagation());
  } else if (w.k === 'img') {
    const d = mk('div', 'over-img'); const im = new Image(); im.src = `img/${w.img}.webp?v=${P.v || 1}`; im.alt = ''; d.appendChild(im);
  } else if (w.k === 'strip') {
    stripW(mk('div', 'strip'), w);
  } else if (w.k === 'invest') {
    investW(mk, w);
  } else if (w.k === 'paychart') {
    paychartW(mk('div', 'paychart'), w, reg);
  } else if (w.k === 'remark') {
    window.Remark.mount({ el, ripple, toast, popover, img: imgSrc(sc), state: () => ST }, pg, sc, w);
  } else if (w.k === 'calc') {
    const d = mk('div', 'calc'); d.style.background = w.bg; d.dataset.calc = 1; refreshCalc(pg);
  }
}
/* горизонтальная прокрутка мышью: перетаскивание не считается нажатием */
function dragScroll(box) {
  let x0 = null, s0 = 0, moved = false;
  box.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; x0 = e.clientX; s0 = box.scrollLeft; moved = false; });
  box.addEventListener('pointermove', e => { if (x0 == null) return; const d = e.clientX - x0; if (Math.abs(d) > 5 && !moved) { moved = true; box.setPointerCapture(e.pointerId); box.classList.add('drag'); } if (moved) box.scrollLeft = s0 - d; });
  const end = () => { x0 = null; box.classList.remove('drag'); setTimeout(() => moved = false, 0); };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  box.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  box.addEventListener('click', e => e.stopPropagation());
  box.addEventListener('wheel', e => { const page = box.closest('.sc'); if (!e.shiftKey && page && page.scrollHeight > page.clientHeight + 4) return; if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; const max = box.scrollWidth - box.clientWidth; if ((e.deltaY > 0 && box.scrollLeft < max - 1) || (e.deltaY < 0 && box.scrollLeft > 0)) { e.preventDefault(); box.scrollLeft += e.deltaY; } }, { passive: false });
}
function stripW(d, w) {
  const inner = el('div', 'in'); inner.style.width = w.sw / w.r[2] * 100 + '%';
  const im = new Image(); im.src = `img/${w.img}.webp?v=${P.v || 1}`; im.alt = ''; im.draggable = false; inner.appendChild(im);
  (w.zones || []).forEach(z => {
    const b = el('button', 'hs' + (z.na ? ' na' : '')); b.type = 'button';
    Object.assign(b.style, { left: z.r[0] / w.sw * 100 + '%', top: z.r[1] / w.r[3] * 100 + '%', width: z.r[2] / w.sw * 100 + '%', height: z.r[3] / w.r[3] * 100 + '%' });
    b.style.setProperty('--rad', (z.rad || 16) * 1); b.setAttribute('aria-label', z.na ? 'Недоступно в демо: ' + z.na : z.label || 'Открыть');
    b.onclick = e => { e.stopPropagation(); ripple(e); if (z.na) return naBubble(z.na, e); if (z.to) go(z.to, z.t || 'push'); };
    inner.appendChild(b);
  });
  d.appendChild(inner); dragScroll(d);
  const key = 'strip:' + w.img; d.addEventListener('scroll', () => ST[key] = d.scrollLeft, { passive: true });
  if (ST[key]) requestAnimationFrame(() => d.scrollLeft = ST[key]);
}
/* калькулятор прибыли: сумму можно ввести, заработок пересчитывается */
function investW(mk, w) {
  const box = mk('label', 'amount'); box.style.background = w.bg;
  const inp = el('input'); inp.type = 'text'; inp.inputMode = 'numeric'; inp.autocomplete = 'off'; inp.setAttribute('aria-label', 'Сумма инвестиций'); box.appendChild(inp); box.appendChild(el('i', '', '₽'));
  const out = mk('output', 'earn', w.out); out.style.background = w.obg;
  const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const val = () => ST.amount === undefined ? w.def : ST.amount;
  const calc = () => { const v = val(), m = +(ST.term || 12); out.textContent = v >= w.min ? fmt(v * (1 + m / 72)) + ' ₽' : 'от ' + fmt(w.min) + ' ₽'; out.classList.toggle('low', v < w.min); };
  inp.value = val() ? fmt(val()) : '';
  inp.addEventListener('input', () => { const n = Math.min(+inp.value.replace(/\D/g, '').slice(0, 9) || 0, w.max); inp.value = n ? fmt(n) : ''; ST.amount = n; calc(); });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') inp.blur(); });
  box.addEventListener('click', e => e.stopPropagation());
  WG.push(calc); calc();
}
/* график выплат: фильтры по годам, периодам и объектам меняют столбцы */
function paychartW(d, w, reg) {
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const U = n => `calc(${n} * 100cqw / var(--W))`;
  const pick = r => ST[r.key] !== undefined ? ST[r.key] : r.def;
  const rows = w.rows.map(r => {
    const row = el('div', 'pc-row'); row.style.top = r.y / w.r[3] * 100 + '%';
    r.items.forEach(([l, wd]) => { const b = el('button', '', l); b.type = 'button'; b.style.width = U(wd); b.onclick = e => { e.stopPropagation(); ripple(e); ST[r.key] = l; ST.chM = undefined; refreshWidgets(); }; row.appendChild(b); });
    d.appendChild(row); dragScroll(row); return row;
  });
  const bars = w.base.map((_, i) => {
    const b = el('button', 'pc-bar'); b.type = 'button'; b.style.left = w.xs[i] / w.r[2] * 100 + '%'; b.setAttribute('aria-label', 'Месяц ' + (i + 1));
    b.onclick = e => { e.stopPropagation(); ripple(e); ST.chM = i; refreshWidgets(); };
    const lab = el('span', 'pc-lab', String(i + 1).padStart(2, '0')); lab.style.left = w.xs[i] / w.r[2] * 100 + '%';
    d.appendChild(b); d.appendChild(lab); return [b, lab];
  });
  const tip = el('div', 'pc-tip'); d.appendChild(tip);
  reg(() => {
    const sel = w.rows.map(pick), id = sel.join('|'), isDef = w.rows.every((r, k) => sel[k] === r.def);
    w.rows.forEach((r, k) => [...rows[k].children].forEach(b => { const on = b.textContent === sel[k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }));
    const hs = w.base.map((h, i) => {
      if (isDef) return h;
      let v = h * (.45 + (hash(id + '#' + i) % 1000) / 1000 * .95);
      if (sel[1] === w.rows[1].items[0][0]) v = h * .35 + 20 + i * 14 + hash(id + i) % 30;
      if (sel[2] === 'Все') v *= 1.45;
      if (sel[0] === 'Все') v *= 1.1;
      return Math.round(Math.max(18, Math.min(286, v)));
    });
    const top = hs.indexOf(Math.max(...hs)), m = ST.chM !== undefined ? ST.chM : isDef ? 4 : top;
    bars.forEach(([b, lab], i) => { b.style.height = hs[i] / w.r[3] * 100 + '%'; b.style.top = (w.y0 - hs[i]) / w.r[3] * 100 + '%'; b.classList.toggle('on', i === m); lab.classList.toggle('on', i === m); });
    const value = hs[m] * 20000 + (isDef && m === 4 ? 154 : hash(id + m) % 900);
    tip.textContent = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    tip.style.left = Math.max(70, Math.min(w.r[2] - 100, w.xs[m] + 7)) / w.r[2] * 100 + '%'; tip.style.top = (w.y0 - hs[m] - 46) / w.r[3] * 100 + '%';
    tip.style.setProperty('--ax', (w.xs[m] + 7 - Math.max(70, Math.min(w.r[2] - 100, w.xs[m] + 7))));
  });
}
function refreshCalc(root) {
  const price = ST.price, down = ST.down, years = ST.years;
  (root || view).querySelectorAll('[data-calc]').forEach(d => {
    const p = price ?? 1000000, dn = down ?? 1000000, y = years ?? 15;
    const changed = !(p === 1000000 && dn === 1000000 && y === 15);
    const body = Math.max(0, p - dn), r = 0.061 / 12, n = y * 12, m = body ? body * r / (1 - Math.pow(1 + r, -n)) : 0;
    d.textContent = !changed ? 'от 22 397 ₽' : body ? 'от ' + Math.round(m).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽' : 'кредит не нужен';
  });
}
function naBubble(msg, e, title) {
  over.querySelectorAll('.nab').forEach(n => n.remove());
  const r = over.getBoundingClientRect(), x = Math.min(Math.max(e.clientX - r.left, 130), r.width - 130), y = e.clientY - r.top;
  const b = el('div', 'nab' + (y < 110 ? ' below' : ''), `${LOCK}<div><b>${title || 'В демо недоступно'}</b><span>${msg}</span></div>`);
  b.style.left = x + 'px'; b.style.top = (y < 110 ? y + 18 : y - 14) + 'px'; over.appendChild(b);
  clearTimeout(b._t); b._t = setTimeout(() => b.remove(), 3400);
}
function closeOver() { over.querySelectorAll('.dim,.pop,.bs,.nab').forEach(n => n.remove()); }
function item(i, cls) {
  const b = el('button', cls + (i.na ? ' na' : ''), `<span>${i.l}</span>${i.s ? `<em>${i.s}</em>` : ''}`);
  if (i.set && Object.entries(i.set).every(([k, v]) => (ST[k] !== undefined ? ST[k] : defaultOf(M.screens[cur], k)) === v)) { b.classList.add('on'); b.setAttribute('aria-current', 'true'); }
  b.onclick = e => { e.stopPropagation(); if (i.na) return naBubble(i.na, e); closeOver(); if (i.set) { Object.assign(ST, i.set); refreshWidgets(); } if (i.toast) toast(i.toast); if (i.to) go(i.to, i.t || 'fade'); };
  return b;
}
function popover(p) {
  closeOver(); const sc = M.screens[cur];
  const d = el('div', 'dim'); d.style.background = 'transparent'; d.onclick = closeOver; over.appendChild(d);
  const b = el('div', 'pop', p.title ? `<h4>${p.title}</h4>` : ''); const k = over.clientWidth / sc.w;
  p.items.forEach(i => b.appendChild(item(i, '')));
  if (p.w) b.style.minWidth = p.w * k + 'px';
  over.appendChild(b);
  const sc0 = layer && $('.sc', layer), off = sc0 ? sc0.scrollTop : 0;
  let x = p.x * k, y = p.y * k - off;
  if (p.right) x -= b.offsetWidth;
  x = Math.min(Math.max(8, x), over.clientWidth - b.offsetWidth - 8); y = Math.min(Math.max(8, y), over.clientHeight - b.offsetHeight - 8);
  b.style.left = x + 'px'; b.style.top = y + 'px'; b.style.setProperty('--o', p.right ? 'top right' : 'top left');
}
function sheet(p) {
  closeOver(); const d = el('div', 'dim'); d.onclick = closeOver; over.appendChild(d);
  const b = el('div', 'bs', `<div class="grab"></div><h3>${p.title}</h3>${p.text ? `<p>${p.text}</p>` : ''}${(p.rows || []).map(r => `<div class="row"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}`);
  (p.items || []).forEach(i => b.appendChild(item(i, 'it')));
  if (p.cta) { const c = el('button', 'cta', p.cta.l); c.onclick = () => { closeOver(); if (p.cta.toast) toast(p.cta.toast); if (p.cta.to) go(p.cta.to, p.cta.t || 'fade'); }; b.appendChild(c); }
  over.appendChild(b);
}
function go(id, t = 'push', fresh, h) {
  const sc = M.screens[id]; if (!sc) return toast('Этот экран ещё не нарисован');
  if (id === cur) { closeOver(); return; }
  clearTimeout(timer); closeOver(); over.querySelectorAll('.scrollcue,.auto-chip').forEach(n => n.remove());
  WG = [];
  const prev = layer, prevId = cur, L = build(id);
  const keepTop = prev && sc.keep && prevId && M.screens[prevId].keep === sc.keep ? $('.sc', prev).scrollTop : 0;
  /* если нажали во время перехода — убираем все «хвосты», кроме текущего слоя */
  view.querySelectorAll('.layer').forEach(n => { if (n !== prev) n.remove(); });
  if (prev) { prev.className = 'layer' + (prev.classList.contains('loading') ? ' loading' : ''); prev.style.cssText = ''; }
  if (!fresh && prevId && t !== 'back' && t !== 'sheetdown') { const p = M.screens[prevId]; const scrolled = (t === 'up' && p.down === id) || (t === 'down' && p.up === id); if (!(p.auto || p.skip || scrolled)) hist.push({ id: prevId, t }); }
  cur = id; layer = L; seen.add(id);
  const anim = (n, c) => { n.classList.add(c); };
  if (!prev || t === 'none' || RM) { view.innerHTML = ''; view.appendChild(L); }
  else if (t === 'sheet' || t === 'dialog') {
    const box = sc.sheet || sc.dialog;
    if (!box) { view.appendChild(L); anim(L, 't-fade-in'); }
    else {
      const a = build(id), b = build(id); const H = sc.h, W = sc.w;
      L.style.visibility = 'hidden'; view.appendChild(L); view.appendChild(a); view.appendChild(b);
      a.style.pointerEvents = b.style.pointerEvents = 'none'; b.style.background = 'transparent'; anim(a, 'cl-a');
      if (t === 'sheet' && sc.sheet) { const top = box[1] / H * 100; a.style.clipPath = `inset(0 0 ${100 - top}% 0)`; b.style.clipPath = `inset(${top}% 0 0 0 round 24px 24px 0 0)`; b.style.setProperty('--dy', (100 - top) + '%'); anim(b, 'cl-b'); }
      else { const [x, y, w, hh] = box; b.style.clipPath = `inset(${y / H * 100}% ${(W - x - w) / W * 100}% ${(H - y - hh) / H * 100}% ${x / W * 100}% round 18px)`; b.style.transformOrigin = `${(x + w / 2) / W * 100}% ${(y + hh / 2) / H * 100}%`; anim(b, 'cl-d'); }
      setTimeout(() => { L.style.visibility = ''; a.remove(); b.remove(); if (prev.parentNode) prev.remove(); }, 480);
    }
    setTimeout(() => { if (prev !== layer && prev.parentNode) prev.remove(); }, 520);
  } else {
    const map = { push: ['t-push-in', 't-push-out'], back: ['t-back-in', 't-back-out'], fade: ['t-fade-in', ''], up: ['t-up-in', 't-up-out'], down: ['t-down-in', 't-down-out'] }[t] || ['t-fade-in', ''];
    prev.style.pointerEvents = 'none'; prev.classList.add('dead');
    if (t === 'back') { view.insertBefore(L, prev); } else view.appendChild(L);
    anim(L, map[0]); if (map[1]) { prev.classList.remove('t-push-in', 't-back-in', 't-up-in', 't-down-in', 't-fade-in'); anim(prev, map[1]); }
    setTimeout(() => { prev.remove(); L.classList.remove(map[0]); }, 470);
  }
  if (keepTop) $('.sc', L).scrollTop = keepTop;
  /* прокрутка: если пришли «снизу вверх», начинаем с конца */
  if (t === 'down') requestAnimationFrame(() => { const s0 = $('.sc', L); s0.scrollTop = s0.scrollHeight; });
  if (sc.down || sc.h / sc.w > M.size[1] / M.size[0] + 0.02) { const c = el('button', 'scrollcue', '<svg viewBox="0 0 16 16"><path d="M8 3v10M4 9l4 4 4-4"/></svg>'); c.title = 'Прокрутите вниз'; c.setAttribute('aria-label', 'Прокрутить вниз'); c.style.pointerEvents = 'auto'; c.onclick = () => { const s0 = $('.sc', layer); if (s0.scrollHeight - s0.clientHeight - s0.scrollTop > 4) s0.scrollBy({ top: s0.clientHeight * .75, behavior: 'smooth' }); else if (sc.down) go(sc.down, 'up'); }; over.appendChild(c); setTimeout(() => c.remove(), 5200); }
  if (sc.auto) { const c = el('div', 'auto-chip', sc.auto.label || 'Дальше автоматически…'); over.appendChild(c); timer = setTimeout(() => go(sc.auto.to, sc.auto.t || 'fade'), sc.auto.ms || 1800); }
  if (sc.enter) toast(sc.enter);
  info(sc); preload(sc);
  const u = new URL(location.href); u.searchParams.set('case', CASE); u.searchParams.set('screen', id); if (Object.keys(P.modes).length > 1) u.searchParams.set('mode', mode); history.replaceState(null, '', u);
}
function back() {
  if (over.querySelector('.pop,.bs')) return closeOver();
  if (window.Remark.close(layer)) return;
  const h = hist.pop(); if (!h) { toast('Это начало сценария'); return; }
  const t = h.t === 'sheet' || h.t === 'dialog' ? 'fade' : h.t === 'up' ? 'down' : 'back';
  go(h.id, t, true); $('#bPrev').disabled = !hist.length;
}
function restart() { ST = {}; hist = []; const f = $('#flow').value || M.start; if (cur === f) cur = null; go(f, 'fade', true); }
function info(sc) {
  const ids = Object.keys(M.screens), n = seen.size, total = ids.length;
  const flow = [...M.flows].reverse().find(f => f[2] && f[2].includes(cur)) || M.flows.find(f => f[1] === cur);
  if (flow) $('#flow').value = flow[1];
  $('#iStep').textContent = flow ? flow[0] : P.brand; $('#iTitle').textContent = sc.title; $('#iText').textContent = sc.hint || 'Нажимайте на элементы экрана. Если не знаете, куда нажать, включите «Подсказки».';
  $('#iProg').textContent = `Просмотрено ${n} из ${total} экранов`; $('#iBar').style.width = n / total * 100 + '%';
  $('#caption').innerHTML = `<b>${sc.title}</b>${sc.hint || ''}`; $('#bPrev').disabled = !hist.length;
  if (n === total && total > 3 && !info.done) { info.done = true; toast('Вы посмотрели все экраны прототипа'); }
}
function toast(msg) { const t = el('div', 'toast', `${OK}<span>${msg}</span>`); $('#toasts').appendChild(t); while ($('#toasts').children.length > 2) $('#toasts').firstChild.remove(); setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 320); }, 3000); }
function welcome() {
  const k = 'protoSeen_' + CASE; try { if (sessionStorage.getItem(k)) return; } catch (e) {}
  if (q.get('screen')) return;
  const w = el('div', 'welcome', `<div class="wl" role="dialog" aria-modal="true"><small>Интерактивный прототип</small><h2>${P.title}</h2><p>${P.about}</p><ul><li>Нажимайте на кнопки, карточки и поля — экраны переключаются как в приложении</li><li>Не знаете, куда нажать? Включите кнопку «Подсказки» вверху</li><li>Серый пунктир и значок замка — функции, которых нет в демо: подсказка объяснит, почему</li><li>Сценарии можно выбрать сверху, «←» — шаг назад</li></ul><button class="go">Начать</button></div>`);
  document.body.appendChild(w);
  const close = () => { try { sessionStorage.setItem(k, '1'); } catch (e) {} w.classList.add('out'); setTimeout(() => w.remove(), 320); };
  $('.go', w).onclick = close; w.onclick = e => { if (e.target === w) close(); };
}
})();
