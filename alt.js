/* Matrix-интро + сетка интерфейсов + палитра команд ⌘K
   Подключается после scripts.js. Использует window.PROJECTS и тот же переключатель языка. */
(function () {
  'use strict';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.querySelector(s);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const lang = () => (localStorage.getItem('lang') === 'en' ? 1 : 0);
  const tx = a => (Array.isArray(a) ? a[lang()] : a);

  const hero = $('.ah');
  const C = { acc: getComputedStyle(document.documentElement).getPropertyValue('--acc').trim() || '#CBE860' };

  function countUp(el) {
    const to = parseFloat(el.dataset.to), pre = el.dataset.pre || '', suf = el.dataset.suf || '', t0 = performance.now();
    if (RM) { el.textContent = pre + to + suf; return; }
    (function step(t) { const p = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - p, 3); el.textContent = pre + Math.round(to * e) + suf; if (p < 1) requestAnimationFrame(step); })(t0);
  }

  /* расшифровка имени: символы мерцают и встают на место слева направо */
  function scramble(el, dur) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push({ n: walker.currentNode, s: walker.currentNode.nodeValue });
    const total = nodes.reduce((a, x) => a + x.s.length, 0), pool = 'ｱｲｳｴｵｶｸｹｺｻｽｿﾀﾁﾃﾈﾉﾊﾍﾎﾏﾐﾑﾒﾓﾔﾗﾘﾙﾛﾝ0123456789';
    const t0 = performance.now();
    (function tick(now) {
      const k = clamp((now - t0) / dur, 0, 1), upto = k * (total + 6); let seen = 0;
      nodes.forEach(x => {
        x.n.nodeValue = Array.from(x.s).map(ch => { const i = seen++; return ch === ' ' || i < upto - 6 ? ch : (i < upto ? pool[Math.floor(Math.random() * pool.length)] : ch === ' ' ? ' ' : ' '); }).join('');
      });
      if (k < 1) requestAnimationFrame(tick); else nodes.forEach(x => { x.n.nodeValue = x.s; });
    })(t0);
  }

  /* ============================================================
     MATRIX-ИНТРО: дождь из символов → реплики → экран «проявляется»
     ============================================================ */
  const root = document.documentElement;
    const sleep = ms => new Promise(r => setTimeout(r, ms));
  let introBusy = false;

  function reveal(withScramble) {
    root.classList.remove('mx-on');
    document.body.style.overflow = '';
    if (withScramble) scramble($('.ah-name'), 900);
    setTimeout(() => document.querySelectorAll('.acount').forEach(countUp), withScramble ? 500 : 150);
  }

  async function intro(force) {
    if (introBusy) return;
    let seen = false; try { seen = !!sessionStorage.getItem('mxSeen'); } catch (e) {}
    if (RM || (seen && !force)) { reveal(false); return; }
    try { sessionStorage.setItem('mxSeen', '1'); } catch (e) {}
    introBusy = true; root.classList.add('mx-on'); document.body.style.overflow = 'hidden';
    const el = document.createElement('div'); el.className = 'mx';
    el.innerHTML = '<canvas></canvas><button class="mx-skip mono" type="button">' + (lang() ? 'Skip' : 'Пропустить') + ' →</button>';
    document.body.appendChild(el);
    const c = el.querySelector('canvas'), g = c.getContext('2d');
    const chars = ['0', '1'], fs = innerWidth < 640 ? 9 : 11, colW = fs * 1.35;
    let w, h, drops, prev, grad, alive = true, skipped = false, lt = 0;
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; grad = g.createLinearGradient(0, h * .1, w, h * .9); [[0, '#8F84FF'], [.3, '#7C6FF2'], [.52, '#C9E766'], [.62, '#DDF486'], [.82, '#8F84FF'], [1, '#C9E766']].forEach(a => grad.addColorStop(a[0], a[1])); const n = Math.ceil(w / colW); drops = Array.from({ length: n }, () => -Math.random() * 12 + Math.random() * (h / fs) * 0.25); prev = new Array(n).fill(' '); g.fillStyle = '#151613'; g.fillRect(0, 0, w, h); };
    size();
    (function rain(now) {
      if (!alive) return; requestAnimationFrame(rain);
      if (now - lt < 21) return;
      const steps = Math.min(10, Math.max(1, Math.round((now - lt) / 21))); lt = now;
      g.font = fs + 'px "JetBrains Mono", monospace'; g.textBaseline = 'top';
      for (let sx = 0; sx < steps; sx++) {
        g.fillStyle = 'rgba(21,22,19,.13)'; g.fillRect(0, 0, w, h);
        for (let i = 0; i < drops.length; i++) {
          const x = i * colW, y = drops[i] * fs, ch = chars[Math.floor(Math.random() * chars.length)];
          if (y > 0) { g.fillStyle = grad; g.fillText(prev[i], x, y - fs); g.fillStyle = '#F0EEE6'; g.fillText(ch, x, y); }
          prev[i] = ch; drops[i]++;
          if (y > h && Math.random() > 0.975) drops[i] = 0;
        }
      }
    })(0);
    const finish = () => { skipped = true; };
    el.querySelector('.mx-skip').addEventListener('click', finish);
    const key = () => finish(); addEventListener('keydown', key, { once: true });
    el.addEventListener('pointerdown', finish);

    for (let k = 0; k < 14 && !skipped; k++) await sleep(100);
    el.classList.add('out'); reveal(true);
    await sleep(550);
    alive = false; el.remove(); introBusy = false; removeEventListener('keydown', key);
  }
  window.__intro = () => { scrollTo({ top: 0 }); intro(true); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => intro(false)); else intro(false);

  /* ============================================================
     ПАЛИТРА КОМАНД  ⌘K / Ctrl+K / «/»
     ============================================================ */
  const PR = window.PROJECTS || [];
  const toast = msg => { const el = $('#toast'); if (!el) return; el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 2200); };
  const scrollTo$ = sel => { const el = $(sel); if (el) el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); };
  const G = { nav: ['Навигация', 'Navigate'], cases: ['Кейсы', 'Case studies'], act: ['Действия', 'Actions'] };
  const MAIL = 'ovsyanikov_design@mail.ru';
  const CMDS = [
    { g: G.nav, l: ['Кейсы', 'Cases'], h: ['раздел', 'section'], run: () => scrollTo$('#cases') },
    { g: G.nav, l: ['Опыт работы', 'Experience'], h: ['раздел', 'section'], run: () => scrollTo$('#exp') },
    { g: G.nav, l: ['Концепты', 'Concepts'], h: ['раздел', 'section'], run: () => scrollTo$('#labs') },
    { g: G.nav, l: ['Контакты', 'Contacts'], h: ['раздел', 'section'], run: () => scrollTo$('#contact') }
  ].concat(PR.map(p => ({ g: G.cases, l: p.card.title, h: tx(p.card.co), run: () => { location.href = p.id + '.html'; } })), [
    { g: G.act, l: ['Нанять Максима', 'Hire Maksim'], h: ['рекомендуется', 'recommended'], run: () => { scrollTo$('#contact'); toast(lang() ? 'Great decision' : 'Отличное решение'); } },
    { g: G.act, l: ['Написать в Telegram', 'Message on Telegram'], h: '@maksimdesign', run: () => window.open('https://t.me/maksimdesign', '_blank', 'noopener') },
    { g: G.act, l: ['Написать на почту', 'Send an email'], h: MAIL, run: () => { location.href = 'mailto:' + MAIL; } },
    { g: G.act, l: ['Скопировать почту', 'Copy email'], h: MAIL, run: () => { (navigator.clipboard ? navigator.clipboard.writeText(MAIL) : Promise.reject()).catch(() => {}).then(() => toast(lang() ? 'Email copied' : 'Почта скопирована')); } },
    { g: G.act, l: ['Скачать CV (PDF)', 'Download CV (PDF)'], h: 'PDF', run: () => { const a = document.createElement('a'); a.href = lang() ? 'CV-en.pdf?v=2' : 'CV.pdf?v=2'; a.download = lang() ? 'Maksim-Ovsyanikov-CV.pdf' : 'Овсяников-Максим-CV.pdf'; document.body.appendChild(a); a.click(); a.remove(); } },
    { g: G.act, l: ['LinkedIn', 'LinkedIn'], h: '↗', run: () => window.open('https://www.linkedin.com/in/maksim-ovsyanikov-11b273111/', '_blank', 'noopener') },
    { g: G.act, l: ['Переключить язык RU / EN', 'Switch language RU / EN'], h: 'RU · EN', run: () => $('#langToggle').click() },
    { g: G.act, l: ['Повторить интро', 'Replay intro'], h: ['Матрица', 'The Matrix'], run: () => window.__intro() }
  ]);

  const kp = document.createElement('div');
  kp.className = 'kp'; kp.setAttribute('role', 'dialog'); kp.setAttribute('aria-modal', 'true');
  kp.innerHTML = '<div class="kp-p"><input class="kp-in" type="text" autocomplete="off" spellcheck="false" aria-label="Command"><div class="kp-l" role="listbox"></div><div class="kp-f"><span>↑↓</span><span>Enter</span><span>Esc</span></div></div>';
  document.body.appendChild(kp);
  const inp = kp.querySelector('.kp-in'), list = kp.querySelector('.kp-l');
  let shown = [], sel = 0, prevFocus = null;

  function render() {
    const q = inp.value.trim().toLowerCase();
    shown = CMDS.filter(c => !q || (tx(c.l) + ' ' + tx(c.g) + ' ' + tx(c.h || '')).toLowerCase().includes(q));
    sel = clamp(sel, 0, Math.max(0, shown.length - 1));
    let html = '', g = '';
    shown.forEach((c, i) => {
      if (tx(c.g) !== g) { g = tx(c.g); html += '<div class="kp-g">' + g + '</div>'; }
      html += '<div class="kp-i' + (i === sel ? ' sel' : '') + '" role="option" data-i="' + i + '"><span>' + tx(c.l).replace(/[&<>]/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[s])) + '</span><em>' + tx(c.h || '') + '</em></div>';
    });
    list.innerHTML = html || '<div class="kp-e">' + (lang() ? 'Nothing found' : 'Ничего не найдено') + '</div>';
    const s = list.querySelector('.sel'); if (s) s.scrollIntoView({ block: 'nearest' });
  }
  function open() {
    prevFocus = document.activeElement; inp.value = ''; sel = 0;
    inp.placeholder = lang() ? 'Type a command or search…' : 'Команда или поиск…';
    kp.classList.add('open'); document.body.style.overflow = 'hidden'; render(); inp.focus();
  }
  function close() { kp.classList.remove('open'); document.body.style.overflow = ''; if (prevFocus && prevFocus.focus) prevFocus.focus(); }
  function run(i) { const c = shown[i]; if (!c) return; close(); setTimeout(c.run, 60); }

  inp.addEventListener('input', () => { sel = 0; render(); });
  list.addEventListener('mousemove', e => { const it = e.target.closest('.kp-i'); if (it && +it.dataset.i !== sel) { sel = +it.dataset.i; list.querySelectorAll('.kp-i').forEach((n, k) => n.classList.toggle('sel', k === sel)); } });
  list.addEventListener('click', e => { const it = e.target.closest('.kp-i'); if (it) run(+it.dataset.i); });
  kp.addEventListener('mousedown', e => { if (e.target === kp) close(); });
  addEventListener('keydown', e => {
    const isOpen = kp.classList.contains('open');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); isOpen ? close() : open(); return; }
    if (!isOpen) { if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); open(); } return; }
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, shown.length); render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(1, shown.length); render(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
  });
  const kOpen = $('#kOpen'); if (kOpen) kOpen.addEventListener('click', open);
  const kHint = $('#kHint'); if (kHint) kHint.addEventListener('click', open);
  if (/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelectorAll('.kmod').forEach(n => { n.textContent = '⌘'; });
})();
