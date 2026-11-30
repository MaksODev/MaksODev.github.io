(function () {
  'use strict';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== превью палитр: ?theme=lime|navy|cobalt|ember ===== */
  const THEMES = {
    lime:   { '--paper': '#151613', '--paper2': '#1F201C', '--card': '#1F201C', '--ink': '#F0EEE6', '--ink2': '#B6B2A5', '--line': 'rgba(240,238,230,.16)', '--acc': '#CBE860' },
    navy:   { '--paper': '#10141D', '--paper2': '#171C27', '--card': '#171C27', '--ink': '#E9E7DF', '--ink2': '#9095A4', '--line': 'rgba(233,231,223,.16)', '--acc': '#FF6A3D' },
    cobalt: { '--paper': '#F4F1E9', '--paper2': '#EAE6DA', '--card': '#FBFAF5', '--ink': '#181611', '--ink2': '#6E6A5E', '--line': 'rgba(24,22,17,.16)', '--acc': '#2B4BEE' },
    ember:  { '--paper': '#F2EFE4', '--paper2': '#E8E4D3', '--card': '#FAF8F0', '--ink': '#15211B', '--ink2': '#5F6B62', '--line': 'rgba(21,33,27,.16)', '--acc': '#D9480F' }
  };
  const thParam = new URLSearchParams(location.search).get('theme');
  if (thParam && THEMES[thParam]) {
    document.documentElement.classList.add('theme-' + thParam);
    Object.entries(THEMES[thParam]).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
  }

  /* предпросмотр акцента: ?acc=CBE860 (сохраняется на время сессии), ?acc=reset — сбросить */
  try {
    const ap = new URLSearchParams(location.search).get('acc');
    if (ap === 'reset') sessionStorage.removeItem('acc');
    else if (ap && /^[0-9a-f]{6}$/i.test(ap)) sessionStorage.setItem('acc', '#' + ap);
    const av = sessionStorage.getItem('acc');
    if (av) document.documentElement.style.setProperty('--acc', av);
  } catch (e) {}

  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const EN = window.EN || {}, UI = window.UI, PR = window.PROJECTS || [];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* если локального файла картинки нет — подставляем временную заглушку */
  document.addEventListener('error', e => {
    const t = e.target;
    if (t.tagName !== 'IMG' || t.dataset.fb) return;
    t.dataset.fb = 1;
    const slug = (t.getAttribute('src') || 'img').split('/').pop().replace(/\.[a-z0-9]+$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    t.src = 'https://picsum.photos/seed/' + slug + '/1200/900';
  }, true);
  let lang = localStorage.getItem('lang') || 'ru';
  const T = p => (Array.isArray(p) ? p[lang === 'en' ? 1 : 0] : p);
  const U = k => UI[lang][k];
  const pad = n => String(n).padStart(2, '0');

  /* пружина «желе»: недодемпфированный разгон — карточка слегка пружинит и искажается в движении */
  const springStep = (s, target) => {
    if (RM) { s.x = target; s.v = 0; return false; }
    s.v = (s.v + (target - s.x) * 0.12) * 0.6; s.x += s.v;
    if (Math.abs(target - s.x) < 0.0006 && Math.abs(s.v) < 0.0006) { s.x = target; s.v = 0; return false; }
    return true;
  };
  const jelly = v => { const a = Math.min(0.085, Math.abs(v) * 1.5); return 'scale(' + (1 - a * 0.45).toFixed(3) + ',' + (1 + a).toFixed(3) + ') skewX(' + (Math.max(-2, Math.min(2, v * 30))).toFixed(2) + 'deg)'; };

  /* собственная плавная прокрутка (одинаково во всех браузерах) */
  let smoothRaf = 0;
  const smoothTo = (y, dur) => {
    cancelAnimationFrame(smoothRaf);
    const y0 = scrollY, d = y - y0;
    if (RM || Math.abs(d) < 2) { scrollTo({ top: y, behavior: 'instant' }); return; }
    const t0 = performance.now(), ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    (function step(now) {
      const k = Math.min(1, ((now || performance.now()) - t0) / (dur || 480));
      scrollTo({ top: y0 + d * ease(k), behavior: 'instant' });
      if (k < 1) smoothRaf = requestAnimationFrame(step);
    })(t0);
  };

  /* ступенчатая прокрутка закреплённых секций: один жест — одна карточка, после остановки карточка стоит неподвижно */
  const STEPPED = false; /* true — листать строго по одной карточке с остановкой */
  function pinStepper(stage, N) {
    if (!STEPPED || RM || N < 2) return () => {};
    let animating = false, lastWheel = 0, snapT = 0, startIdx = null;
    const total = () => Math.max(1, stage.offsetHeight - innerHeight);
    const top0 = () => stage.getBoundingClientRect().top + scrollY;
    const pos = i => top0() + i / (N - 1) * total();
    const f = () => Math.max(0, Math.min(N - 1, -stage.getBoundingClientRect().top / total() * (N - 1)));
    const pinned = () => { const r = stage.getBoundingClientRect(); return r.top <= 3 && r.bottom >= innerHeight - 3; };
    const go = i => {
      animating = true; clearTimeout(snapT);
      smoothTo(pos(i));
      const t0 = performance.now();
      (function wait() {
        const done = Math.abs(scrollY - pos(i)) < 2, quiet = performance.now() - lastWheel > 110;
        if ((done && quiet) || performance.now() - t0 > 1700) { animating = false; startIdx = null; return; }
        setTimeout(wait, 60);
      })();
    };
    const onWheel = e => {
      if (e.ctrlKey || !pinned()) return;
      lastWheel = performance.now();
      const dir = Math.sign(e.deltaY); if (!dir) return;
      const i = Math.round(f());
      if (!((dir > 0 && i < N - 1) || (dir < 0 && i > 0))) return;
      e.preventDefault();
      if (!animating) go(i + dir);
    };
    const onScroll = () => {
      if (animating || !pinned()) { if (!animating) startIdx = null; return; }
      if (startIdx === null) startIdx = Math.round(f());
      clearTimeout(snapT);
      snapT = setTimeout(() => {
        if (animating || !pinned()) return;
        let i = Math.round(f()); i = Math.max(0, Math.min(N - 1, Math.max(startIdx - 1, Math.min(startIdx + 1, i))));
        startIdx = null;
        if (Math.abs(scrollY - pos(i)) > 2) go(i);
      }, 110);
    };
    addEventListener('wheel', onWheel, { passive: false });
    addEventListener('scroll', onScroll, { passive: true });
    return () => { removeEventListener('wheel', onWheel); removeEventListener('scroll', onScroll); clearTimeout(snapT); };
  }

  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('loaded')));

  /* ===== тост ===== */
  let tt;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ===== лайтбокс (эксперименты + картинки кейсов) ===== */
  const lb = document.createElement('div'); lb.className = 'lb'; document.body.appendChild(lb);
  const closeLB = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  const openLB = html => { lb.innerHTML = html; typo(lb); lb.classList.add('open'); document.body.style.overflow = 'hidden'; const b = $('#lbClose'); if (b) b.onclick = closeLB; };
  lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeLB(); });

  /* ===== появления и счётчики ===== */
  function countUp(el) {
    const to = parseFloat(el.dataset.to), pre = el.dataset.pre || '', suf = el.dataset.suf || '', t0 = performance.now();
    if (RM) { el.textContent = pre + to + suf; return; }
    (function step(t) {
      const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(to * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    en.target.querySelectorAll('.count').forEach(countUp);
    io.unobserve(en.target);
  }), { threshold: 0.01, rootMargin: '0px 0px -4% 0px' });
  const observe = instant => $$('.rv:not(.in)').forEach(el => instant ? el.classList.add('in') : io.observe(el));

  /* ===== динамика: главная — индекс проектов (строки + превью за курсором) ===== */
  const stKind = s => { const r = String(s[0]); return /Концепт/.test(r) ? 'concept' : /редизайн|Дизайн-проект/i.test(r) ? 'redesign' : 'shipped'; };
  /* переключатель: true — слайдер со скроллом (десктоп), false — прежний список */
  const CASES_SLIDER = true;
  const sliderMQ = matchMedia('(min-height:480px)');
  let csScroll = null, csStep = null;
  function renderSlider(list) {
    const N = PR.length;
    const meta = p => {
      const m = p.case.meta || [], im = (p.case.v2 && p.case.v2.impact && p.case.v2.impact[0]) || null;
      const row = (k, v, c) => `<div class="${c}"><dt>${esc(k)}</dt><dd>${v}</dd></div>`;
      return (m[0] ? row(T(m[0][0]), esc(T(m[0][1])), 'r-role') : '') + row(U('csp'), esc(T(p.card.years)), 'r-per') +
        (p.card.status ? row(U('css'), esc(T(p.card.status)), 'r-st') : '') +
        (im ? row(U('csr'), `<b>${esc(T(im[0]))}</b><small>${esc(T(im[1]))}</small>`, 'r-res') : '');
    };
    list.classList.add('cs-on');
    list.style.setProperty('--n', N);
    list.innerHTML = `<div class="cs-stage"><div class="cs-pin">
      <div class="cs-metas">${PR.map((p, i) => `<dl class="cs-meta${i ? '' : ' on'}">${meta(p)}</dl>`).join('')}</div>
      <a class="cs-view" href="${PR[0].id}.html" aria-label="${esc(T(PR[0].card.title))}"><div class="cs-cards">${PR.map((p, i) => `<div class="cs-card"><img src="${esc(p.card.img)}?v=1793298657" alt="" decoding="async"${i > 1 ? ' loading="lazy"' : ''}></div>`).join('')}</div></a>
      <ol class="cs-items">${PR.map((p, i) => `<li class="cs-item" style="--i0:${i};--d:${i}"><button type="button" data-i="${i}"><span class="cs-t">${esc(T(p.card.type))}</span><span class="cs-n">${esc(T(p.card.title))}</span></button></li>`).join('')}</ol>
      <div class="cs-count" aria-hidden="true"><span class="cs-cur"><span class="cs-roll">${PR.map((_, i) => `<i>${pad(i + 1)}</i>`).join('')}</span></span><span class="cs-tot">/${pad(N)}</span></div>
      <p class="cs-hint mono">${U('csh')}</p>
    </div></div>`;
    const stage = list.querySelector('.cs-stage'), view = list.querySelector('.cs-view');
    const cards = [...list.querySelectorAll('.cs-card')], metas = [...list.querySelectorAll('.cs-meta')], items = [...list.querySelectorAll('.cs-item')];
    let cur = -1;
    /* анимированная карточка: играет, когда страница не скроллится */
    const hosts = {}; let idleT = 0, scrolling = false;
    const animOf = i => {
      if (hosts[i] !== undefined) return hosts[i];
      const p = PR[i], h = (p.case.anim && window.renderCoverCard) ? document.createElement('div') : null;
      if (h) {
        h.className = 'cs-anim'; window.coverKind = p.case.anim; window.renderCoverCard(h, true);
        const ca = h.querySelector('.ca'); if (ca) { ca.classList.remove('still'); ca.classList.add('on', 'paused'); }
        cards[i].appendChild(h);
      }
      return (hosts[i] = h);
    };
    const play = () => {
      Object.keys(hosts).forEach(k => { const h = hosts[k]; if (!h) return; const on = +k === cur && !moving; h.classList.toggle('on', on); const ca = h.querySelector('.ca'); if (ca) ca.classList.toggle('paused', !on); });
    };
    const GAP = 34;
    function place() {
      const hs = items.map(li => li.offsetHeight); let y = 0; const ys = hs.map(h => { const v = y; y += h + GAP; return v; });
      const a = Math.max(0, cur);
      items.forEach((li, k) => li.style.setProperty('--y', ((ys[k] + hs[k] / 2) - (ys[a] + hs[a] / 2) - hs[k] / 2).toFixed(1) + 'px'));
      list._place = place;
    }
    const set = i => {
      if (i === cur) return; cur = i;
      if (!RM) animOf(i);
      list.style.setProperty('--a', i);
      metas.forEach((m, k) => m.classList.toggle('on', k === i));
      items.forEach((it, k) => { it.style.setProperty('--d', Math.abs(k - i)); it.classList.toggle('on', k === i); });
      view.href = PR[i].id + '.html'; view.setAttribute('aria-label', T(PR[i].card.title));
      place(); play();
    };
    const STEP = () => innerHeight * 0.95;
    /* карточки скользят по экрану: центр → правый верх (прошлая) / левый низ (следующая) */
    const KD = [-2, -1, 0, 1, 2], KR = [14, 8, 0, -9, -14], KS = [0.55, 0.64, 1, 0.64, 0.55], KO = [1, 1, 1, 1, 1];
    const KX = [1.14, 1.0, null, 0.0, -0.14], KY = [-0.2, 0.02, null, 1.0, 1.2];
    const lerpK = (arr, d) => { d = Math.max(-2, Math.min(2, d)); const k = Math.min(3, Math.floor(d + 2)), u = d + 2 - k; return arr[k] + (arr[k + 1] - arr[k]) * u; };
    let ft = 0, fc = 0, glideRaf = 0, geo = null, moving = false;
    const measure = () => { const pin = view.offsetParent; if (!pin) return; geo = { cx: view.offsetLeft + view.offsetWidth / 2, cy: view.offsetTop + view.offsetHeight / 2, pl: (innerWidth - pin.offsetWidth) / 2, W: innerWidth, H: innerHeight }; };
    const draw = () => {
      if (!geo) measure();
      const g = geo;
      const X = KX.map((v, k) => v === null ? g.cx : v * g.W - g.pl), Y = KY.map((v, k) => v === null ? g.cy : v * g.H);
      cards.forEach((c, i) => {
        const d = i - fc;
        const x = lerpK(X, d) - g.cx, y = lerpK(Y, d) - g.cy;
        c.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${lerpK(KR, d).toFixed(2)}deg) scale(${lerpK(KS, d).toFixed(3)})` + (Math.abs(d) < 1.6 ? ' ' + jelly(sp.v) : '');
        c.style.opacity = lerpK(KO, d).toFixed(3);
        c.style.zIndex = 20 - Math.round(Math.abs(d) * 4);
      });
    };
    const sp = { x: 0, v: 0 };
    const glide = () => {
      sp.x = fc; const more = springStep(sp, ft); fc = sp.x;
      draw();
      glideRaf = more ? requestAnimationFrame(glide) : 0;
      if (!glideRaf && moving) { moving = false; play(); }
    };
    const calc = () => {
      const r = stage.getBoundingClientRect(), total = stage.offsetHeight - innerHeight;
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, total)));
      const nft = p * (N - 1); if (Math.abs(nft - ft) > 0.001 && !moving) { moving = true; play(); }
      ft = nft;
      set(Math.round(ft));
      if (!glideRaf) glideRaf = requestAnimationFrame(glide);
      const sec = list.closest('section'); if (sec) sec.classList.toggle('cs-started', r.top < innerHeight * 0.28);
    };
    stage.style.height = (innerHeight + STEP() * (N - 1)) + 'px';
    if (csScroll) removeEventListener('scroll', csScroll);
    let tick = 0;
    csScroll = () => { if (tick) return; tick = requestAnimationFrame(() => { tick = 0; calc(); }); };
    addEventListener('scroll', csScroll, { passive: true });
    if (csStep) csStep(); csStep = pinStepper(stage, N);
    list.addEventListener('click', e => {
      const b = e.target.closest('.cs-item button'); if (!b) return;
      const i = +b.dataset.i;
      if (i === cur) { location.href = PR[i].id + '.html'; return; }
      const top = stage.getBoundingClientRect().top + scrollY;
      smoothTo(top + i / (N - 1) * (stage.offsetHeight - innerHeight));
    });
    if (!RM) PR.forEach((_, k) => animOf(k));
    place(); set(0); measure(); calc(); fc = ft; draw(); play();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { place(); measure(); draw(); });
    addEventListener('resize', () => { place(); measure(); draw(); });
  }
  function renderIndex() {
    let list = $('#casesList'); if (!list) return;
    /* свежий узел: сбрасывает старые обработчики и курсорное превью */
    const fresh = list.cloneNode(false); fresh.removeAttribute('data-cur-bound'); fresh.className = 'idx-list'; fresh.removeAttribute('style');
    list.replaceWith(fresh); list = fresh; idxCurEl = null; cancelAnimationFrame(idxRaf);
    if (csScroll) { removeEventListener('scroll', csScroll); csScroll = null; }
    if (csStep) { csStep(); csStep = null; }
    if (CASES_SLIDER && !RM && sliderMQ.matches) { renderSlider(list); return; }
    list.innerHTML = PR.map((p, i) => {
      const c = p.card;
      return `<a class="idx-row" href="${p.id}.html" style="--i:${i}">
        <span class="idx-num">${pad(i + 1)}</span>
        <span class="idx-main"><span class="idx-title">${esc(T(c.title))}</span><span class="idx-desc">${esc(T(c.desc))}</span></span>
        <span class="idx-type">${esc(T(c.type))}${c.status ? `<em class="st st-${stKind(c.status)}">${esc(T(c.status))}</em>` : ''}</span>
        <span class="idx-year">${esc(T(c.years))}</span>
      </a>`;
    }).join('');
    initIdxCursor(list);
  }

  sliderMQ.addEventListener('change', () => renderIndex());

  /* плавающее превью: рамка с lerp-леденением следует за курсором,
     открывается вайпом, картинки строк кроссфейдят между собой */
  let idxCurEl = null, idxRaf = 0;
  function initIdxCursor(list) {
    if (!idxCurEl) {
      idxCurEl = document.createElement('div');
      idxCurEl.className = 'idx-cursor';
      idxCurEl.setAttribute('aria-hidden', 'true');
      list.appendChild(idxCurEl);
    }
    idxCurEl.innerHTML = `<div class="idx-cursor-frame">${PR.map((p, i) => `<img ${i ? 'data-' : ''}src="${esc(p.card.img)}?v=1793298657" alt="" decoding="async" class="${i ? '' : 'on'}">`).join('')}</div>`;
    if (list.dataset.curBound || RM || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    list.dataset.curBound = 1;
    const imgs = Array.from(idxCurEl.querySelectorAll('img'));
    const rows = () => Array.from(list.querySelectorAll('.idx-row'));
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, cur = 0;
    const setImg = i => { if (i === cur) return; cur = i; imgs.forEach((im, k) => im.classList.toggle('on', k === i)); };
    list.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
    let idxLoaded = false;
    list.addEventListener('mouseover', e => {
      if (!idxLoaded) { idxLoaded = true; imgs.forEach(im => { if (im.dataset.src) im.src = im.dataset.src; }); }
      const r = e.target.closest('.idx-row');
      list.classList.toggle('is-hovering', !!r);
      setImg(r ? rows().indexOf(r) : 0);
    });
    list.addEventListener('pointerleave', () => list.classList.remove('is-hovering'));
    cancelAnimationFrame(idxRaf);
    (function loop() {
      cx += (mx - cx) * 0.14; cy += (my - cy) * 0.14;
      idxCurEl.style.transform = `translate(${cx + 28}px,${cy - idxCurEl.offsetHeight / 2}px)`;
      idxRaf = requestAnimationFrame(loop);
    })();
  }

  /* ===== динамика: страница кейса ===== */
  let spyObs;
  function renderCase() {
    const root = $('#caseRoot'); if (!root) return;
    const i = PR.findIndex(p => p.id === (window.__CASE || new URLSearchParams(location.search).get('p')));
    if (i < 0) { root.innerHTML = `<section class="case-head wrap"><h1>404</h1><p class="lead">${U('nf')} · <a href="index.html#cases">${U('cases')} →</a></p></section>`; return; }
    const p = PR[i], c = p.case, nx = PR[(i + 1) % PR.length], pv = PR[(i - 1 + PR.length) % PR.length];
    document.title = T(p.card.title) + ' — ' + (lang === 'en' ? 'Maksim Ovsyanikov' : 'Максим Овсяников');
    const ul = a => `<ul class="act">${a.map(x => `<li>${esc(T(x))}</li>`).join('')}</ul>`;
    const figsHtml = a => `<div class="figs">${a.map(f => `<figure class="fig"><div class="fig-img"><img src="${esc(f[0])}?v=1794338220" alt="${esc(T(f[1]))}" loading="lazy">${f[2] ? f[2].map((n, i) => `<i class="pin" style="left:${n.x}%;top:${n.y}%" aria-hidden="true">${i + 1}</i>`).join('') : ''}</div><figcaption><span>${esc(T(f[1]))}</span></figcaption>${f[2] ? `<ol class="notes">${f[2].map(n => `<li>${esc(T(n.t))}</li>`).join('')}</ol>` : ''}</figure>`).join('')}</div>`;
    const blocks = [
      ['s1', c.ctx.map((x, k) => `<p>${esc(T(x))}</p>`).join('')],
      ['s2', ul(c.task)], ['s3', ul(c.role)], ['s4', ul(c.work)],
      ['s5', (c.v2 ? '' : `<p>${esc(T(c.solution))}</p>`) +
        (c.ba ? `<figure class="ba-wrap"><div class="ba" style="--pos:50%"><img src="${esc(c.ba[1])}" alt="" decoding="async" loading="lazy"><div class="ba-before"><img src="${esc(c.ba[0])}" alt="" decoding="async" loading="lazy"></div><div class="ba-handle"></div><span class="ba-tag ba-tag-l">${U('before')}</span><span class="ba-tag ba-tag-r">${U('after')}</span><input type="range" min="0" max="100" value="50" aria-label="${U('before')} / ${U('after')}"></div>${c.baCap ? `<figcaption>${esc(T(c.baCap))}</figcaption>` : ''}</figure>` : '') +
        (c.stages ? c.stages.map((s, k) => `<div class="stage"><h4><span>${pad(k + 1)}</span>${esc(T(s.t))}</h4><p>${esc(T(s.d))}</p>${figsHtml(s.figs)}</div>`).join('') : figsHtml(c.figs)) +
        (c.video ? `<div class="video"><iframe src="${esc(c.video)}" title="Case video" loading="lazy" allowfullscreen></iframe></div>` : '')]
    ];
    if (c.fail && c.fail.length) blocks.push(['s8', ul(c.fail)]);
    blocks.push(['s6', `<div class="results">${c.results.map(r => `<div><b>${esc(T(r[0]))}</b><span>${esc(T(r[1]))}</span></div>`).join('')}</div>` +
      (c.wb.length ? `<div class="wb">${c.wb.map(w => `<div><span class="was">${esc(T(w[0]))}</span><span class="arw">→</span><span class="bec">${esc(T(w[1]))}</span><span class="cap">${esc(T(w[2]))}</span></div>`).join('')}</div>` : '')]);
    if (c.learn) blocks.push(['s9', `<p>${esc(T(c.learn))}</p>`]);
    if (c.trade && c.trade.length) blocks.push(['s7', ul(c.trade)]);
    let fb = blocks;
    let impactHtml = '';
    if (c.v2) {
      const v = c.v2, by = k => blocks.find(x => x[0] === k);
      const goal = g => esc(T(Array.isArray(g[0]) ? g[0] : g));
      const s5 = by('s5'); if (s5) s5[0] = 'v5';
      fb = [
        ['v1', v.problem.map(x => `<p>${esc(T(x))}</p>`).join('')],
        ['v2', `<ul class="act">${v.goals.map(g => `<li>${goal(g)}</li>`).join('')}</ul>`],
        ['v3', `<div class="contrib"><div><h4>${U('v_mine')}</h4>${ul(v.mine)}</div><div><h4>${U('v_team')}</h4>${ul(v.team)}</div></div>`],
        ['v4', `<div class="decs">${v.decisions.map((d, k) => `<div class="dec"><h4>${esc(T(d.q))}</h4><dl><dt>${U('v_opts')}</dt><dd>${esc(T(d.opts))}</dd><dt>${U('v_pick')}</dt><dd><b>${esc(T(d.pick))}</b></dd><dt>${U('v_why')}</dt><dd>${esc(T(d.why))}</dd></dl></div>`).join('')}</div>`],
        by('s6'), s5, by('s8'), by('s9'), by('s7')
      ].filter(Boolean);
      impactHtml = `<div class="impact" style="--n:${v.impact.length}">${v.impact.map(x => `<div><b>${esc(T(x[0]))}</b><span>${esc(T(x[1]))}</span></div>`).join('')}</div>`;
    }
    const btnRow = `<div class="btn-row rv">${c.demo ? `<a class="btn-primary demo-btn" href="${esc(c.demo)}" target="_blank" rel="noopener"><svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 1.4v9.2L10.4 6z" fill="currentColor"/></svg>${U('demo')}</a>` : ''}<button class="btn-ghost" id="printBtn">${U('dl')}</button>${c.figma ? `<a class="btn-ghost" href="${esc(c.figma)}" target="_blank" rel="noopener">Figma →</a>` : ''}</div>`;
    root.innerHTML = `
      <section class="case-head wrap hero2">
        <div class="ch-top">
          <div class="ch-text">
            <div class="crumb rv"><a href="index.html#cases">${U('cases')}</a><i>•</i><span>${pad(i + 1)} / ${pad(PR.length)} · ${esc(T(p.card.co))}</span><span class="muted">${esc(T(c.min))}</span>${p.card.status ? `<em class="st st-${stKind(p.card.status)}">${esc(T(p.card.status))}</em>` : ''}</div>
            <h1>${c.title.map((l, k) => `<span class="lm"><span style="--d:${0.05 + k * 0.1}s">${esc(T(l))}</span></span>`).join(' ')}</h1>
            <p class="lead rv">${esc(T(c.lead))}</p>
            ${btnRow}
          </div>
          ${c.anim && window.renderCoverCard ? `<figure class="ch-mock rv"><div class="ch-frame" id="caseMock"></div></figure>` : c.cover ? `<figure class="ch-mock rv"><div class="ch-frame"><img src="${esc(c.cover)}" alt="" decoding="async" fetchpriority="high"></div></figure>` : ''}
        </div>
        ${c.v2 ? `<div class="facts rv">${impactHtml}<div class="meta4">${c.meta.map(m => `<div><b>${esc(T(m[0]))}</b><span>${esc(T(m[1]))}</span></div>`).join('')}</div>${c.note ? `<p class="case-note">${esc(T(c.note))}</p>` : ''}</div>` : `<div class="meta4 rv">${c.meta.map(m => `<div><b>${esc(T(m[0]))}</b><span>${esc(T(m[1]))}</span></div>`).join('')}</div>`}
      </section>
      <section class="case-body wrap">
        <aside class="side"><h5>${U('toc')}</h5><div class="toc">${fb.map((b, k) => `<a href="#b${k}"><span class="n">${pad(k + 1)}</span><span>${U(b[0])}</span></a>`).join('')}</div></aside>
        <article>
          ${fb.map((b, k) => `<div class="blk rv" id="b${k}"><span class="bn">${pad(k + 1)}</span><div><h3>${U(b[0])}</h3>${b[1]}</div></div>`).join('')}
        </article>
      </section>
      ${PR.length > 1 ? `<nav class="next-case"><div class="wrap"><div class="next-in"><a class="prev-card" href="${pv.id}.html"><span class="nc-a" aria-hidden="true">←</span><span class="nc-t"><i>${U('prev')}</i><b>${esc(T(pv.card.title))}</b></span></a><a class="next-card" href="${nx.id}.html"><img src="${esc(nx.card.img)}" alt="" loading="lazy"><span class="nc-t"><i>${U('next')}</i><b>${esc(T(nx.card.title))}</b>${nx.card.status ? `<em class="st st-${stKind(nx.card.status)}">${esc(T(nx.card.status))}</em>` : ''}</span><span class="nc-a" aria-hidden="true">→</span></a></div></div></nav>` : ''}`;
    demoFloat(c);
    document.body.removeAttribute('data-view');
    window.coverKind = c.anim;
    heroMock();
    $$('.ba input[type=range]').forEach(r => {
      const set = () => r.closest('.ba').style.setProperty('--pos', r.value + '%');
      r.addEventListener('input', set); set();
    });
    /* scrollspy */
    if (spyObs) spyObs.disconnect();
    const pairs = $$('.toc a').map(a => [a, a.getAttribute('href').slice(1)]);
    spyObs = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) pairs.forEach(([a, id]) => a.classList.toggle('active', id === en.target.id));
    }), { rootMargin: '-35% 0px -55% 0px' });
    pairs.forEach(([, id]) => spyObs.observe(document.getElementById(id)));
  }


  /* живой макет на первом экране кейса: та же анимация, что в карточках на главной */
  let mockOff = null;
  function heroMock() {
    if (mockOff) { mockOff(); mockOff = null; }
    const host = document.getElementById('caseMock');
    if (!host || !window.renderCoverCard) return;
    window.renderCoverCard(host, true);
    const ca = host.querySelector('.ca'); if (!ca) return;
    ca.classList.remove('still', 'paused'); ca.classList.add('on');
    if (RM) { ca.classList.add('rm'); return; }
    const io = new IntersectionObserver(es => es.forEach(e => ca.classList.toggle('paused', !e.isIntersecting)), { threshold: 0.15 });
    io.observe(ca);
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const tick = () => { cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08; ca.style.setProperty('--mx', cx.toFixed(3)); ca.style.setProperty('--my', cy.toFixed(3)); raf = (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(tick) : 0; };
    const move = e => { const r = ca.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; if (!raf) raf = requestAnimationFrame(tick); };
    const leave = () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); };
    ca.addEventListener('pointermove', move); ca.addEventListener('pointerleave', leave);
    mockOff = () => { io.disconnect(); cancelAnimationFrame(raf); };
  }

  /* закреплённая кнопка прототипа: появляется, когда кнопка в шапке кейса не на экране; прячется у подвала */
  let demoOff = null;
  function demoFloat(c) {
    if (demoOff) { demoOff(); demoOff = null; }
    const old = document.querySelector('.demo-float'); if (old) old.remove();
    if (!c.demo) return;
    const a = document.createElement('a'); a.className = 'btn-primary demo-float'; a.href = c.demo; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M2.5 1.4v9.2L10.4 6z" fill="currentColor"/></svg><span>' + U('demoShort') + '</span>';
    document.body.appendChild(a);
    let raf = 0;
    const upd = () => {
      raf = 0;
      const hero = document.querySelector('.case-head .demo-btn'); if (!hero) return;
      const r = hero.getBoundingClientRect(), H = innerHeight;
      const heroSeen = r.bottom > 70 && r.top < H - 8;
      const end = document.querySelector('.next-case') || document.querySelector('footer');
      const atEnd = end && end.getBoundingClientRect().top < H - 60;
      a.classList.toggle('on', !heroSeen && !atEnd);
      /* левый край кнопки — по линии «Содержания» (на узком экране, где оно в ряд, — по краю колонки) */
      const col = document.querySelector('.case-body .side h5') || document.querySelector('.case-body');
      if (col) a.style.left = Math.round((col.getClientRects().length ? col : document.querySelector('.case-body article')).getBoundingClientRect().left) + 'px';
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(upd); };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
    demoOff = () => { removeEventListener('scroll', req); removeEventListener('resize', req); cancelAnimationFrame(raf); };
    setTimeout(upd, 60); setTimeout(upd, 700); addEventListener('load', upd, { once: true });
  }

  /* ===== типографика: короткие слова и тире не «висят» в конце строки ===== */
  const RU_SHORT = /(^|[\s («“"—–-])(в|во|к|ко|с|со|о|об|у|и|а|но|на|по|за|из|от|до|не|ни|да|бы|ли|же|я|для|при|под|над|про|без|или|что|как)\s+(?=\S)/giu;
  const EN_SHORT = /(^|[\s (“"])(a|an|the|to|in|on|at|of|by|or|as|is|&)\s+(?=\S)/gi;
  function typoText(t) {
    for (let k = 0; k < 2; k++) t = t.replace(RU_SHORT, '$1$2 ').replace(EN_SHORT, '$1$2 ');
    return t.replace(/\s+([—–])(?=[\s ])/g, ' $1');
  }
  function typo(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (!n.nodeValue.trim() || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(n.parentNode.nodeName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(n => { const v = typoText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
  }

  /* ===== i18n ===== */
  const ruStore = {};
  $$('[data-i18n]').forEach(el => { ruStore[el.dataset.i18n] = el.innerHTML; });
  function applyLang(l, first) {
    lang = l; localStorage.setItem('lang', l); document.documentElement.lang = l;
    $$('[data-i18n]').forEach(el => { el.innerHTML = l === 'en' ? (EN[el.dataset.i18n] || ruStore[el.dataset.i18n]) : ruStore[el.dataset.i18n]; });
    const t = $('#langToggle'); if (t) t.textContent = l === 'en' ? 'RU' : 'EN';
    $$('a[data-cv]').forEach(a => { a.href = l === 'en' ? 'CV-en.pdf?v=2' : 'CV.pdf?v=2'; a.setAttribute('download', l === 'en' ? 'Maksim-Ovsyanikov-CV.pdf' : 'Овсяников-Максим-CV.pdf'); });
    renderIndex(); renderCase(); observe(!first);
    if ($('#casesList')) { /* главная: заголовок и описание страницы */
      document.title = l === 'en' ? 'Maksim Ovsyanikov — Lead Product Designer' : 'Максим Овсяников — Lead Product Designer';
      const md = document.querySelector('meta[name=description]');
      if (md) { if (!md.dataset.ru) md.dataset.ru = md.content; md.content = l === 'en' ? 'Lead Product Designer, 6+ years: BCS Fintech, Gazprombank, Talan. Complex business logic — simple interfaces.' : md.dataset.ru; }
    }
    typo(document.body);
  }
  $('#langToggle').addEventListener('click', () => applyLang(lang === 'ru' ? 'en' : 'ru'));

  /* ===== отзывы: развернуть / свернуть ===== */
  document.addEventListener('click', e => {
    const b = e.target.closest('.rec-t'); if (!b) return;
    const card = b.closest('.rec'); const open = !card.classList.contains('open');
    card.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
  });

  /* ===== бургер-меню (мобильные) ===== */
  const burger = $('#burger'), mainNav = $('#mainNav');
  if (burger && mainNav) {
    const closeMenu = () => {
      mainNav.classList.remove('open'); burger.classList.remove('on');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    burger.addEventListener('click', () => {
      const open = !mainNav.classList.contains('open');
      mainNav.classList.toggle('open', open); burger.classList.toggle('on', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mainNav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    matchMedia('(min-width:861px)').addEventListener('change', closeMenu);
  }

  /* ===== шапка, прогресс чтения, наверх, печать ===== */
  const hdr = $('#hdr'), bar = $('#progress');
  addEventListener('scroll', () => {
    hdr.classList.toggle('scrolled', scrollY > 10);
    const m = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`;
  }, { passive: true });
  const tt2 = $('#toTop'); if (tt2) tt2.addEventListener('click', () => scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }));

  document.addEventListener('click', e => {
    if (e.target.closest('#printBtn')) window.print();
    const fig = e.target.closest('.fig');
    if (fig) openLB(`<div class="lb-in"><div class="lb-head"><h3>${esc(fig.querySelector('figcaption span').textContent)}</h3><button class="lb-close" id="lbClose">${U('close')}</button></div><p></p><img class="lb-one" src="${esc(fig.querySelector('img').src)}" alt=""></div>`);
    const ex = e.target.closest('.exp');
    if (ex && window.EXPS) {
      const x = EXPS[+ex.dataset.exp], en = lang === 'en';
      openLB(`<div class="lb-in"><div class="lb-head"><h3>${en ? x.tEn : x.tRu}</h3><button class="lb-close" id="lbClose">${U('close')}</button></div><p>${en ? x.dEn : x.dRu}</p><div class="lb-grid">${x.shots.map(s => `<figure><img src="${esc(s[0])}" alt="" loading="lazy"><figcaption>${en ? s[2] : s[1]}</figcaption></figure>`).join('')}</div></div>`);
    }
  });

  /* ===== копирование почты ===== */
  const cm = $('#copyMail');
  if (cm) cm.addEventListener('click', () => {
    const m = $('.mail').textContent.trim();
    (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).catch(() => {}).then(() => toast(U('copied')));
  });

  /* ===== курсор, магнитные кнопки, наклон карточек ===== */
  if (matchMedia('(pointer:fine)').matches && !RM) {
    document.documentElement.classList.add('fine');
    const dot = $('.cur-dot'), ring = $('.cur-ring');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, sc = 1, mag, tilt;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function loop() {
      rx += (mx - rx) * 0.24; ry += (my - ry) * 0.24;
      sc += ((ring.dataset.big ? 3.6 : 1) - sc) * 0.2;
      ring.style.transform = `translate(${rx - 6}px,${ry - 6}px) scale(${sc.toFixed(3)})`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', e => { ring.dataset.big = e.target.closest('a,button,.idx-row,.postcard,.xp-card,.fig,.exp') ? 1 : ''; });
    document.addEventListener('mousemove', e => {
      const b = e.target.closest('.btn-primary,.btn-ghost');
      if (mag && mag !== b) { mag.style.transform = ''; mag = null; }
      if (b) { mag = b; const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`; }
      const t = e.target.closest('.exp,.fig');
      if (tilt && tilt !== t) { tilt.style.setProperty('--rx', '0deg'); tilt.style.setProperty('--ry', '0deg'); tilt = null; }
      if (t) { tilt = t; const r = t.getBoundingClientRect(); t.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 9 + 'deg'); t.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 9 + 'deg'); }
    });
  }


  /* ===== опыт: вертикальное скольжение карточек при скролле ===== */
  (function initExpGlide() {
    const sec = document.getElementById('exp'), line = sec && sec.querySelector('.xp-line');
    if (!line) return;
    const mq = matchMedia('(min-height:480px)');
    let stage = null, raf = 0, onScroll = null, onResize = null;
    const orig = [...line.children];
    function teardown() {
      if (!stage) return;
      removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); cancelAnimationFrame(raf); if (stage._st) stage._st();
      orig.forEach(c => { c.style.cssText = c.dataset.css || ''; line.appendChild(c); });
      if (stage._eb) sec.insertBefore(stage._eb, line);
      stage.remove(); stage = null; sec.classList.remove('xp-on');
    }
    function build() {
      if (stage) return;
      const cards = orig, N = cards.length;
      sec.classList.add('xp-on');
      stage = document.createElement('div'); stage.className = 'xp-stage';
      stage.innerHTML = '<div class="xp-pin"><div class="xp-cards"></div><div class="xp-count mono" aria-hidden="true"><b class="xp-cur">01</b><span>/' + pad(N) + '</span></div><p class="xp-hint mono">Листайте ↓</p></div>';
      const holder = stage.querySelector('.xp-cards'), cur = stage.querySelector('.xp-cur'), hint = stage.querySelector('.xp-hint');
      cards.forEach(c => { c.dataset.css = c.getAttribute('style') || ''; c.classList.add('in'); holder.appendChild(c); });
      line.appendChild(stage);
      const setHint = () => { hint.textContent = lang === 'en' ? 'Scroll ↓' : 'Листайте ↓'; }; setHint();
      stage._hint = setHint;
      const eb = sec.querySelector('.eyebrow'); if (eb) { eb.classList.add('in'); stage.querySelector('.xp-pin').insertBefore(eb, holder); stage._eb = eb; }
      const STEP = () => innerHeight * 1.0;
      const lerpK = (a, d) => { d = Math.max(-2, Math.min(2, d)); const k = Math.min(3, Math.floor(d + 2)), u = d + 2 - k; return a[k] + (a[k + 1] - a[k]) * u; };
      let ft = 0, fc = 0, hs = [], H = innerHeight, active = -1;
      const measure = () => { H = innerHeight; hs = cards.map(c => c.offsetHeight); stage.style.height = (H + STEP() * (N - 1)) + 'px'; };
      const draw = () => {
        const cy = H / 2 + 24;
        cards.forEach((c, i) => {
          const h = hs[i], d = i - fc;
          const yP1 = (H - 120 + h / 2) - cy, yM1 = (150 - h / 2) - cy;
          const narrow = innerWidth <= 900, base = narrow ? (124 + h / 2 - H / 2) : 0;
          const Y = [yM1 - 150, yM1, 0, yP1, yP1 + 150].map(v => v + base);
          c.style.transform = 'translate(-50%,-50%) translateY(' + lerpK(Y, d).toFixed(1) + 'px)' + (narrow ? '' : ' scale(' + lerpK([0.9, 0.95, 1, 0.95, 0.9], d).toFixed(3) + ')' + (Math.abs(d) < 1.6 ? ' ' + jelly(sp.v) : ''));
          c.style.opacity = (narrow && d < 0 ? Math.max(0, 1 + d * 1.8) : lerpK([0, 0.22, 1, 0.22, 0], d)).toFixed(3);
          c.style.zIndex = 20 - Math.round(Math.abs(d) * 4);
          c.style.pointerEvents = Math.abs(d) < 0.4 ? 'auto' : 'none';
        });
      };
      const sp = { x: 0, v: 0 };
      const loop = () => { sp.x = fc; const more = springStep(sp, ft); fc = sp.x; draw(); raf = more ? requestAnimationFrame(loop) : 0; };
      const calc = () => {
        const r = stage.getBoundingClientRect(), total = stage.offsetHeight - innerHeight;
        ft = Math.max(0, Math.min(1, -r.top / Math.max(1, total))) * (N - 1);
        const a = Math.round(ft); if (a !== active) { active = a; cur.textContent = pad(a + 1); }
        if (!raf) raf = requestAnimationFrame(loop);
      };
      let tk = 0;
      onScroll = () => { if (tk) return; tk = requestAnimationFrame(() => { tk = 0; calc(); }); };
      onResize = () => { measure(); draw(); };
      addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onResize);
      stage._st = pinStepper(stage, N);
      measure(); calc(); fc = ft; draw();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
    }
    const sync = () => { if (!RM && mq.matches) build(); else teardown(); };
    mq.addEventListener('change', sync); sync();
    const lt = document.getElementById('langToggle'); if (lt) lt.addEventListener('click', () => setTimeout(() => { if (stage && stage._hint) stage._hint(); }, 0));
  })();

  /* ===== отзывы: вертикальное скольжение карточек при скролле ===== */
  (function initRecsGlide() {
    const sec = document.getElementById('recs'), line = sec && sec.querySelector('.rec-grid');
    if (!line) return;
    const mq = matchMedia('(min-height:480px)');
    let stage = null, raf = 0, onScroll = null, onResize = null;
    const orig = [...line.children];
    function teardown() {
      if (!stage) return;
      removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); cancelAnimationFrame(raf); if (stage._st) stage._st();
      orig.forEach(c => { c.style.cssText = c.dataset.css || ''; line.appendChild(c); });
      if (stage._eb) sec.insertBefore(stage._eb, line);
      stage.remove(); stage = null; sec.classList.remove('xp-on');
    }
    function build() {
      if (stage) return;
      const cards = orig, N = cards.length;
      sec.classList.add('xp-on');
      stage = document.createElement('div'); stage.className = 'xp-stage';
      stage.innerHTML = '<div class="xp-pin"><div class="xp-cards"></div><div class="xp-count mono" aria-hidden="true"><b class="xp-cur">01</b><span>/' + pad(N) + '</span></div><p class="xp-hint mono">Листайте ↓</p></div>';
      const holder = stage.querySelector('.xp-cards'), cur = stage.querySelector('.xp-cur'), hint = stage.querySelector('.xp-hint');
      cards.forEach(c => { c.dataset.css = c.getAttribute('style') || ''; c.classList.add('in'); holder.appendChild(c); });
      line.appendChild(stage);
      const setHint = () => { hint.textContent = lang === 'en' ? 'Scroll ↓' : 'Листайте ↓'; }; setHint();
      stage._hint = setHint;
      const eb = sec.querySelector('.eyebrow'); if (eb) { eb.classList.add('in'); stage.querySelector('.xp-pin').insertBefore(eb, holder); stage._eb = eb; }
      const STEP = () => innerHeight * 1.0;
      const lerpK = (a, d) => { d = Math.max(-2, Math.min(2, d)); const k = Math.min(3, Math.floor(d + 2)), u = d + 2 - k; return a[k] + (a[k + 1] - a[k]) * u; };
      let ft = 0, fc = 0, hs = [], H = innerHeight, active = -1;
      const measure = () => { H = innerHeight; hs = cards.map(c => c.offsetHeight); stage.style.height = (H + STEP() * (N - 1)) + 'px'; };
      const draw = () => {
        const cy = H / 2 + 24;
        cards.forEach((c, i) => {
          const h = hs[i], d = i - fc;
          const yP1 = (H - 120 + h / 2) - cy, yM1 = (150 - h / 2) - cy;
          const narrow = innerWidth <= 900, base = narrow ? (124 + h / 2 - H / 2) : 0;
          const Y = [yM1 - 150, yM1, 0, yP1, yP1 + 150].map(v => v + base);
          c.style.transform = 'translate(-50%,-50%) translateY(' + lerpK(Y, d).toFixed(1) + 'px)' + (narrow ? '' : ' scale(' + lerpK([0.9, 0.95, 1, 0.95, 0.9], d).toFixed(3) + ')' + (Math.abs(d) < 1.6 ? ' ' + jelly(sp.v) : ''));
          c.style.opacity = (narrow && d < 0 ? Math.max(0, 1 + d * 1.8) : lerpK([0, 0.22, 1, 0.22, 0], d)).toFixed(3);
          c.style.zIndex = 20 - Math.round(Math.abs(d) * 4);
          c.style.pointerEvents = Math.abs(d) < 0.4 ? 'auto' : 'none';
        });
      };
      const sp = { x: 0, v: 0 };
      const loop = () => { sp.x = fc; const more = springStep(sp, ft); fc = sp.x; draw(); raf = more ? requestAnimationFrame(loop) : 0; };
      const calc = () => {
        const r = stage.getBoundingClientRect(), total = stage.offsetHeight - innerHeight;
        ft = Math.max(0, Math.min(1, -r.top / Math.max(1, total))) * (N - 1);
        const a = Math.round(ft); if (a !== active) { active = a; cur.textContent = pad(a + 1); }
        if (!raf) raf = requestAnimationFrame(loop);
      };
      let tk = 0;
      onScroll = () => { if (tk) return; tk = requestAnimationFrame(() => { tk = 0; calc(); }); };
      onResize = () => { measure(); draw(); };
      addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onResize);
      stage._st = pinStepper(stage, N);
      measure(); calc(); fc = ft; draw();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
    }
    const sync = () => { if (!RM && mq.matches) build(); else teardown(); };
    mq.addEventListener('change', sync); sync();
    document.addEventListener('click', e => { if (e.target.closest('.rec-t') && stage) setTimeout(() => dispatchEvent(new Event('resize')), 30); });
    const lt = document.getElementById('langToggle'); if (lt) lt.addEventListener('click', () => setTimeout(() => { if (stage && stage._hint) stage._hint(); }, 0));
  })();


  /* ===== концепты: стопка карточек — следующая наезжает на предыдущую ===== */
  (function initLabsStack() {
    const sec = document.getElementById('labs'), grid = sec && sec.querySelector('.exp-grid');
    if (!grid) return;
    const mq = matchMedia('(min-height:520px)');
    let stage = null, raf = 0, onScroll = null, onResize = null, eb = null;
    function teardown() {
      if (!stage) return;
      removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); cancelAnimationFrame(raf); if (stage._st) stage._st();
      grid.querySelectorAll('.stk-ph').forEach(w => { const im = w.firstElementChild; im.style.transform = ''; w.replaceWith(im); });
      [...grid.children].forEach(c => { c.style.cssText = c.dataset.css || ''; });
      if (eb) sec.insertBefore(eb, stage);
      sec.insertBefore(grid, stage); stage.remove(); stage = null; sec.classList.remove('stk-on');
    }
    function build() {
      if (stage) return;
      sec.classList.add('stk-on');
      stage = document.createElement('div'); stage.className = 'stk-stage';
      stage.innerHTML = '<div class="stk-pin"><p class="xp-hint mono"></p></div>';
      const pin = stage.querySelector('.stk-pin'), hint = stage.querySelector('.xp-hint');
      const setHint = () => { hint.textContent = lang === 'en' ? 'Scroll ↓' : 'Листайте ↓'; }; setHint(); stage._hint = setHint;
      sec.insertBefore(stage, grid); pin.insertBefore(grid, hint);
      eb = sec.querySelector('.eyebrow'); if (eb) { eb.classList.add('in'); pin.insertBefore(eb, grid); }
      grid.querySelectorAll('.exp > img').forEach(im => { const w = document.createElement('span'); w.className = 'stk-ph'; im.replaceWith(w); w.appendChild(im); });
      const cards = [...grid.children], N = cards.length;
      cards.forEach(c => { c.dataset.css = c.getAttribute('style') || ''; c.classList.add('in'); });
      let ft = 0, fc = 0, H = innerHeight;
      const measure = () => { H = innerHeight; stage.style.height = (H + H * 1.1 * (N - 1)) + 'px'; };
      const draw = () => {
        cards.forEach((c, i) => {
          const d = i - fc;
          let y = 0, s = 1, br = 1;
          if (d > 0) y = Math.min(1, d) * (H * 1.02);
          else { const k = Math.max(d, -3); s = 1 + k * 0.05; br = 1 + k * 0.28; y = k * -14; }
          c.style.transform = 'translate3d(-50%,' + y.toFixed(1) + 'px,0) scale(' + s.toFixed(3) + ')' + (Math.abs(d) < 1.6 ? ' ' + jelly(sp.v) : '');
          c.style.opacity = d >= 0 ? 1 : Math.max(0, 1 + d * 1.25).toFixed(3);
          c.style.zIndex = i + 1;
          c.style.pointerEvents = Math.abs(d) < 0.3 ? 'auto' : 'none';
          const im = c.querySelector('img'); if (im) im.style.transform = 'scale(1.06) translateY(' + (Math.max(-1, Math.min(1, d)) * -18).toFixed(1) + 'px)';
        });
      };
      const sp = { x: 0, v: 0 };
      const loop = () => { sp.x = fc; const more = springStep(sp, ft); fc = sp.x; draw(); raf = more ? requestAnimationFrame(loop) : 0; };
      const calc = () => {
        const r = stage.getBoundingClientRect(), total = stage.offsetHeight - innerHeight;
        ft = Math.max(0, Math.min(1, -r.top / Math.max(1, total))) * (N - 1);
        if (!raf) raf = requestAnimationFrame(loop);
      };
      let tk = 0;
      onScroll = () => { if (tk) return; tk = requestAnimationFrame(() => { tk = 0; calc(); }); };
      onResize = () => { measure(); draw(); };
      addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onResize);
      stage._st = pinStepper(stage, N);
      measure(); calc(); fc = ft; draw();
    }
    const sync = () => { if (!RM && mq.matches) build(); else teardown(); };
    mq.addEventListener('change', sync); sync();
    const lt = document.getElementById('langToggle'); if (lt) lt.addEventListener('click', () => setTimeout(() => { if (stage && stage._hint) stage._hint(); }, 0));
  })();


  /* ===== вайбкодинг: кликабельное демо (автопрокрутка продолжается) ===== */
  (function initVibeDemo() {
    document.querySelectorAll('.vc-demo').forEach(box => {
      const dots = [...box.querySelectorAll('.vc-dot')], arrows = [...box.querySelectorAll('.vc-arrow')];
      const all = () => [...new Set(box.getAnimations({ subtree: true }))].filter(a => a.animationName && /^v[cm]/.test(a.animationName));
      const starts = dots.map(d => +d.dataset.t);
      const LEN = +box.dataset.len || 18.6;
      const cur = () => { const a = all()[0]; if (!a) return 0; return ((a.currentTime || 0) / 1000) % LEN; };
      const stepNow = () => { const t = cur(); let k = 0; starts.forEach((s, i) => { if (t >= s - 0.01) k = i; }); return k; };
      const go = i => {
        i = (i + starts.length) % starts.length;
        const ms = (starts[i] + 0.02) * 1000;
        all().forEach(a => { a.currentTime = ms; if (a.playState === 'paused') a.play(); });
      };
      dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
      arrows.forEach(b => b.addEventListener('click', () => go(stepNow() + (+b.dataset.dir))));
      const fit = box.querySelector('.vm-fit'), win = box.querySelector('.vm-win');
      if (fit && win) {
        const sc = () => win.style.setProperty('--s', (fit.clientWidth / 560).toFixed(4));
        sc(); addEventListener('resize', sc);
        if (window.ResizeObserver) new ResizeObserver(sc).observe(fit);
      }
    });
  })();

  /* ===== вайбкодинг на мобильных: описание раскрывается по кнопке ===== */
  document.addEventListener('click', e => {
    const b = e.target.closest('.vc-more'); if (!b) return;
    const card = b.closest('.vc'), open = card.classList.toggle('open');
    b.setAttribute('aria-expanded', open);
    const info = card.querySelector('.vc-info'); if (info) info.scrollTop = 0;
    dispatchEvent(new Event('resize'));
  });

  /* ===== вайбкодинг: вертикальное скольжение проектов при скролле ===== */
  (function initVibeGlide() {
    const sec = document.getElementById('vibe'), line = sec && sec.querySelector('.vc-line');
    if (!line) return;
    const mq = matchMedia('(min-width:901px) and (min-height:620px), (max-width:900px) and (min-height:560px)');
    let stage = null, raf = 0, onScroll = null, onResize = null;
    const orig = [...line.children];
    function teardown() {
      if (!stage) return;
      removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); cancelAnimationFrame(raf);
      orig.forEach(c => { c.style.cssText = c.dataset.css || ''; line.appendChild(c); });
      if (stage._eb) sec.insertBefore(stage._eb, line);
      stage.remove(); stage = null; sec.classList.remove('vib-on');
    }
    function build() {
      if (stage) return;
      const cards = orig, N = cards.length;
      sec.classList.add('vib-on');
      stage = document.createElement('div'); stage.className = 'vib-stage';
      stage.innerHTML = '<div class="vib-pin"><div class="vib-cards"></div><div class="vib-count mono" aria-hidden="true"><b class="vib-cur">01</b><span>/' + pad(N) + '</span></div></div>';
      const holder = stage.querySelector('.vib-cards'), cur = stage.querySelector('.vib-cur');
      cards.forEach(c => { c.dataset.css = c.getAttribute('style') || ''; c.classList.add('in'); c.querySelectorAll('.rv').forEach(r => r.classList.add('in')); holder.appendChild(c); });
      line.appendChild(stage);
      const eb = sec.querySelector('.eyebrow'); if (eb) { eb.classList.add('in'); stage.querySelector('.vib-pin').insertBefore(eb, holder); stage._eb = eb; }
      const STEP = () => innerHeight * 1.0;
      const lerpK = (a, d) => { d = Math.max(-2, Math.min(2, d)); const k = Math.min(3, Math.floor(d + 2)), u = d + 2 - k; return a[k] + (a[k + 1] - a[k]) * u; };
      let ft = 0, fc = 0, hs = [], H = innerHeight, active = -1;
      const measure = () => { H = innerHeight; hs = cards.map(c => c.offsetHeight); stage.style.height = (H + STEP() * (N - 1)) + 'px'; };
      const draw = () => {
        const cy = H / 2 + 24;
        cards.forEach((c, i) => {
          const h = hs[i], d = i - fc;
          const yP1 = (H - 120 + h / 2) - cy, yM1 = (150 - h / 2) - cy;
          const narrow = innerWidth <= 900, top = 116 + h / 2 - H / 2;
          const Y = narrow ? [top - 220, top - 120, top, top + 120, top + 220] : [yM1 - 150, yM1, 0, yP1, yP1 + 150].map(v => v + 24);
          c.style.transform = 'translateY(calc(-50% + ' + lerpK(Y, d).toFixed(1) + 'px))' + (narrow ? '' : ' scale(' + lerpK([0.9, 0.95, 1, 0.95, 0.9], d).toFixed(3) + ')' + (Math.abs(d) < 1.6 ? ' ' + jelly(sp.v) : ''));
          c.style.opacity = Math.max(0, Math.min(1, 1 - Math.abs(d) * 2.4)).toFixed(3);
          c.style.zIndex = 20 - Math.round(Math.abs(d) * 4);
          c.style.pointerEvents = Math.abs(d) < 0.4 ? 'auto' : 'none';
        });
      };
      const sp = { x: 0, v: 0 };
      const loop = () => { sp.x = fc; const more = springStep(sp, ft); fc = sp.x; draw(); raf = more ? requestAnimationFrame(loop) : 0; };
      const calc = () => {
        const r = stage.getBoundingClientRect(), total = stage.offsetHeight - innerHeight;
        ft = Math.max(0, Math.min(1, -r.top / Math.max(1, total))) * (N - 1);
        const a = Math.round(ft); if (a !== active) { active = a; cur.textContent = pad(a + 1); cards.forEach((c, i) => { if (i !== a && c.classList.contains('open')) c.querySelector('.vc-more').click(); }); }
        if (!raf) raf = requestAnimationFrame(loop);
      };
      let tk = 0;
      onScroll = () => { if (tk) return; tk = requestAnimationFrame(() => { tk = 0; calc(); }); };
      onResize = () => { measure(); draw(); };
      addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onResize);
      measure(); calc(); fc = ft; draw();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(onResize);
    }
    const sync = () => { if (!RM && mq.matches) build(); else teardown(); };
    mq.addEventListener('change', sync); sync();
  })();


  /* ===== 3D-фигура на старте: металлик, реагирует на мышь ===== */
  (function initHero3D() {
    const box = document.querySelector('.ah-3d'); if (!box) return;
    let started = false;
    function start() {
      if (started || !window.THREE) return; started = true;
      const T = window.THREE;
      let renderer;
      try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.NoToneMapping;
      box.appendChild(renderer.domElement);
      /* холст виден только когда на нём есть кадр: пустой или уже отключаемый WebGL браузер может показать белым */
      let shown = false;
      const reveal = () => { if (shown) return; shown = true; requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('ready'))); };
      renderer.domElement.addEventListener('webglcontextlost', () => { shown = false; box.classList.remove('ready'); });
      let leaveT = 0;
      addEventListener('beforeunload', () => { box.classList.add('leaving'); clearTimeout(leaveT); leaveT = setTimeout(() => box.classList.remove('leaving'), 3000); });
      addEventListener('pageshow', () => box.classList.remove('leaving'));
      const scene = new T.Scene(), camera = new T.PerspectiveCamera(36, 1, 0.1, 50); camera.position.set(0, 0, 6.2);
      /* материал: переливающееся тёмное стекло — цвет зависит от угла взгляда и наклона поверхности */
      const mat = new T.ShaderMaterial({
        uniforms: { uT: { value: 0 } },
        vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vW = wp.xyz; vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition-wp.xyz); gl_Position = projectionMatrix*viewMatrix*wp; }',
        fragmentShader: 'varying vec3 vN; varying vec3 vV; varying vec3 vW; uniform float uT;' +
          'vec3 pal(float t){ vec3 c0=vec3(.03,.04,.08), c1=vec3(.30,.22,.78), c2=vec3(.80,.91,.38), c3=vec3(.96,.97,1.0); t=clamp(t,0.,1.); if(t<.4) return mix(c0,c1,t/.4); if(t<.75) return mix(c1,c2,(t-.4)/.35); return mix(c2,c3,(t-.75)/.25); }' +
          'void main(){ vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 v=normalize(vV); float ndv=clamp(dot(n,v),0.,1.);' +
          ' float f=pow(1.-ndv,1.6); float k=f*.75+n.y*.22+n.x*.14+.18*sin(vW.y*2.2+uT*.8);' +
          ' vec3 col=pal(k+.2);' +
          ' vec3 L1=normalize(vec3(-.5,.8,.7)), L2=normalize(vec3(.8,-.2,.5));' +
          ' float s1=pow(max(dot(reflect(-L1,n),v),0.),70.), s2=pow(max(dot(reflect(-L2,n),v),0.),40.);' +
          ' col+=vec3(1.)*s1*.9+vec3(.8,.9,1.)*s2*.45; col+=f*vec3(.80,.91,.38)*.25;' +
          ' gl_FragColor=vec4(col,1.); }',
        side: T.DoubleSide
      });
      /* твист: лента с закрученным сечением, пущенная по трилистнику (замкнутая петля с перекрещиванием) */
      const NS = 480, NR = 72, kp = [];
      for (let i = 0; i < 240; i++) { const u = i / 240 * Math.PI * 2; kp.push(new T.Vector3((Math.sin(u) + 2 * Math.sin(2 * u)) * 0.52, (Math.cos(u) - 2 * Math.cos(2 * u)) * 0.52, -Math.sin(3 * u) * 0.62)); }
      const curve = new T.CatmullRomCurve3(kp, true), fr = curve.computeFrenetFrames(NS, true), cp = [];
      for (let i = 0; i < NS; i++) cp.push(curve.getPointAt(i / NS));
      const pos = new Float32Array(NS * NR * 3), idx = [];
      for (let i = 0; i < NS; i++) for (let j = 0; j < NR; j++) { const i1 = (i + 1) % NS, j1 = (j + 1) % NR, a0 = i * NR + j, a1 = i * NR + j1, b0 = i1 * NR + j, b1 = i1 * NR + j1; idx.push(a0, b0, a1, b0, b1, a1); }
      const geom = new T.BufferGeometry(); geom.setAttribute('position', new T.BufferAttribute(pos, 3)); geom.setIndex(idx);
      const cs = [], sn = []; for (let j = 0; j < NR; j++) { const ph = j / NR * Math.PI * 2; cs.push(ph); sn.push(0); }
      let twistK = 2, phase = 0, pulse = 0;
      const deform = tm => {
        for (let i = 0; i < NS; i++) {
          const u = i / NS, P = cp[i], N = fr.normals[i], B = fr.binormals[i];
          const R = 0.27 * (1 + 0.22 * Math.sin(u * Math.PI * 6 + tm * 1.2) + pulse), lobe = 0.36 + 0.1 * Math.sin(u * Math.PI * 4 - tm);
          const tw = Math.PI * 2 * twistK * u + phase;
          for (let j = 0; j < NR; j++) {
            const ph = cs[j], r = R * (1 + lobe * Math.cos(3 * ph - tw)), p = Math.cos(ph) * r, q = Math.sin(ph) * r, o = (i * NR + j) * 3;
            pos[o] = P.x + N.x * p + B.x * q; pos[o + 1] = P.y + N.y * p + B.y * q; pos[o + 2] = P.z + N.z * p + B.z * q;
          }
        }
        geom.attributes.position.needsUpdate = true; geom.computeVertexNormals();
      };
      const mesh = new T.Mesh(geom, mat); mesh.frustumCulled = false;
      const grp = new T.Group(); mesh.position.y = 0.0; grp.add(mesh); scene.add(grp);
      const key = new T.DirectionalLight(0xffffff, 0.6); key.position.set(3, 4, 5); scene.add(key);
      const size = () => { const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; const k = Math.min(1, (w / h) / 1.2); camera.position.z = 6.2 / Math.max(.62, k * .9 + .1); camera.updateProjectionMatrix(); };
      size(); if (window.ResizeObserver) new ResizeObserver(size).observe(box); else addEventListener('resize', size);
      let mx = 0, my = 0, tx = 0, ty = 0, vis = true, raf = 0, t0 = performance.now();
      addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
      if ('IntersectionObserver' in window) new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf && !RM) raf = requestAnimationFrame(tick); }).observe(box);
      function tick(now) {
        raf = 0; if (!vis) return;
        const t = (now - t0) / 1000;
        tx += (mx - tx) * 0.06; ty += (my - ty) * 0.06;
        phase = t * 0.7 + tx * 2.2; pulse = Math.abs(ty) * 0.25; mat.uniforms.uT.value = t; deform(t);
        grp.rotation.y = t * 0.18 + tx * 0.7; grp.rotation.x = 0.25 + ty * 0.45; grp.rotation.z = 0.1;
        grp.position.x = tx * 0.15; grp.position.y = -ty * 0.1;
        renderer.render(scene, camera);
        reveal();
        if (!RM) raf = requestAnimationFrame(tick);
      }
      raf = requestAnimationFrame(tick);
    }
    if (window.THREE) start(); else addEventListener('load', start);
  })();


  /* ===== прогрев картинок: ленивые изображения подтягиваются сразу после разметки (сверху вниз) и заранее при приближении, чтобы не появлялись «пустые» места ===== */
  (function warmImages() {
    const eager = im => { if (im.loading !== 'eager') im.loading = 'eager'; };
    const run = () => {
      const q = [...document.querySelectorAll('img[loading="lazy"]')];
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { eager(e.target); io.unobserve(e.target); } }), { rootMargin: '4000px 0px' });
        q.forEach(im => io.observe(im));
      }
      let i = 0;
      const next = () => { q.slice(i, i + 2).forEach(eager); i += 2; if (i < q.length) setTimeout(next, 160); };
      next();
    };
    if (document.readyState === 'loading') addEventListener('DOMContentLoaded', () => setTimeout(run, 200), { once: true }); else setTimeout(run, 200);
  })();


  /* ===== страховка: если картинка не загрузилась с первого раза (обрыв, лимит соединений) — повторить; если блок остался скрытым — показать ===== */
  (function imgGuard() {
    const retry = im => {
      const n = +(im.dataset.retry || 0); if (n >= 3) return;
      im.dataset.retry = n + 1;
      setTimeout(() => { try { const u = new URL(im.src, location.href); u.searchParams.set('r', Date.now()); im.src = u.href; } catch (e) { im.src = im.src; } }, 400 * (n + 1));
    };
    document.addEventListener('error', e => { if (e.target && e.target.tagName === 'IMG') retry(e.target); }, true);
    const scan = () => document.querySelectorAll('img').forEach(im => { if (im.complete && im.naturalWidth === 0 && im.getAttribute('src') && im.loading !== 'lazy') retry(im); });
    const reveal = () => { const H = innerHeight; document.querySelectorAll('.rv:not(.in)').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < H * 0.96 && r.bottom > 0) el.classList.add('in'); }); };
    addEventListener('load', () => { setTimeout(scan, 1200); setTimeout(scan, 4000); setTimeout(reveal, 1500); });
    let t = 0; addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(reveal, 250); }, { passive: true });
  })();

  applyLang(lang, true);
})();

/* ===== прототип поверх страницы кейса: без новой вкладки, закрытие возвращает на то же место ===== */
(() => {
  const DEMO = /^(proto\/index\.html|bcs-demo\/)/;
  let ov = null, from = null;
  const en = () => { try { return localStorage.getItem('lang') === 'en'; } catch (e) { return false; } };
  function teardown() {
    if (!ov) return;
    const el = ov; ov = null;
    el.classList.remove('on'); el.querySelector('iframe').remove();
    document.documentElement.classList.remove('demo-on');
    setTimeout(() => el.remove(), 260);
    if (from && from.isConnected) from.focus({ preventScroll: true });
  }
  function close() { if (!ov) return; teardown(); if (history.state && history.state.demoOv) history.back(); }
  function open(href, link) {
    if (ov) return;
    from = link;
    const name = en() ? 'Interactive prototype' : 'Интерактивный прототип';
    ov = document.createElement('div'); ov.className = 'demo-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', name);
    ov.innerHTML = '<div class="demo-ov-load"><i></i><button type="button" class="btn-ghost">' + (en() ? 'Close' : 'Закрыть') + '</button></div>';
    ov.querySelector('button').onclick = close;
    const f = document.createElement('iframe'); f.title = name; f.allow = 'clipboard-write; fullscreen';
    f.addEventListener('load', () => { if (!ov) return; ov.classList.add('ready'); f.contentWindow.focus(); });
    f.src = href + (href.includes('?') ? '&' : '?') + 'embed=1';
    ov.appendChild(f); document.body.appendChild(ov);
    document.documentElement.classList.add('demo-on');
    void ov.offsetWidth; ov.classList.add('on');
    history.pushState({ demoOv: true }, '');
  }
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || !DEMO.test(a.getAttribute('href')) || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); open(a.getAttribute('href'), a);
  });
  addEventListener('message', e => { const f = ov && ov.querySelector('iframe'); if (f && e.source === f.contentWindow && e.data && e.data.type === 'proto-close') close(); });
  addEventListener('popstate', teardown);
  addEventListener('keydown', e => { if (ov && e.key === 'Escape') { e.preventDefault(); close(); } });
})();
