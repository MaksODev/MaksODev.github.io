/* Анимированная шапка кейса BCS: ноутбук со скрином макета в окружении живых виджетов.
   Всё построено на CSS-анимации + лёгкий параллакс от курсора. Подключается в case.html до scripts.js. */
(function () {
  'use strict';
  const lang = () => (localStorage.getItem('lang') === 'en' ? 1 : 0);
  const L = (ru, en) => (lang() ? en : ru);
  let uid = 0;

  /* обёртка виджета: .pl (параллакс) > .pp (появление) > .w (парение) */
  function W(o, inner) {
    if (o.w < 1) return '';
    const i = o.i || 0;
    return `<div class="pl" style="left:${o.x}cqw;top:${o.y}cqw;width:${o.w}cqw;--d:${o.d || 1};z-index:${o.z || 3}">
      <div class="pp" style="--i:${i}"><div class="w" style="--dur:${o.dur || 7}s;--del:${-(i * 0.9)}s;--amp:${o.amp || 1.1};--rot:${o.r || 0}deg">${inner}</div></div></div>`;
  }

  const heart = '<svg class="ht" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.8 5 6.1 5c2 0 3.4 1.1 4.2 2.4h3.4C14.5 6.1 15.9 5 17.9 5c3.3 0 5.2 3.4 3.7 6.8C19.5 16.4 12 21 12 21z"/></svg>';

  function ring(id, grad, val, label, sym) {
    return `<div class="rg"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="rg${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${grad[0]}"/><stop offset="1" stop-color="${grad[1]}"/></linearGradient></defs>
      <circle class="trk" cx="50" cy="50" r="43"/><circle class="val" cx="50" cy="50" r="43" pathLength="100" stroke="url(#rg${id})"/></svg>
      <div class="rgc">${heart}<b>${val}</b><span>${label}</span></div><em>${sym}</em></div>`;
  }

  /* общие куски для композиции «три iPhone»: центральный телефон + два наклонённых */
  const triImg = (src, end, d, card) => `<img class="tp-s" src="${src}" style="--end:${end};--dl:${d}s" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}>`;
  const triPhone = inner => `<div class="gi-ph tp"><div class="gi-sc">${inner}</div><i></i></div>`;
  const triScroll = (src, end, d, card) => triPhone(triImg(src, end, d, card));
  const triAlt = (srcs, card) => triPhone(srcs.map((x, k) => `<div class="ap-l2" style="--dl:${k * 5}s"><img src="${x}" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}></div>`).join(''));
  const triCycle = (list, card) => triPhone(list.map((x, k) => `<div class="ap-l" style="--dl:${k * 5}s"><img class="${x[1] ? 'long' : ''}" src="${x[0]}" style="--end:${x[1] || '0%'}" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}></div>`).join(''));
  const triPlace = (card, left, center, right) => {
    const P = (a, b) => card ? b : a;
    const L3 = P([26.5,9.5,14.5], [8,22,25]), C3 = P([41.5,3,17], [34,6,31]), R3 = P([59,9.5,14.5], [67,22,25]);
    return W({ x: L3[0], y: L3[1], w: L3[2], i: 0, z: 1, d: 0.5, dur: 9, r: -9 }, left) +
      W({ x: R3[0], y: R3[1], w: R3[2], i: 0, z: 1, d: 0.5, dur: 10, r: 9 }, right) +
      W({ x: C3[0], y: C3[1], w: C3[2], i: 0, z: 2, d: 0.35, dur: 8, amp: 0.5 }, center);
  };

  let SKIP = null;
  const Wk = (o, inner) => (SKIP && SKIP.has(o.i) ? '' : W(o, inner));
  function build(card) {
    if (window.coverKind === 'gpb') return buildGpb(card);
    if (window.coverKind === 'inv') return buildInv(card);
    if (window.coverKind === 'app') return buildApp(card);
    if (window.coverKind === 'mh') return buildMh(card);
    if (window.coverKind === 'ln') return buildLn(card);
    if (window.coverKind === 'bcs') return buildBcs2(card);
    uid++;
    const pos = (a, b) => { const q = card ? b : a; return { x: q[0], y: q[1], w: q[2] }; };
    const n = uid;
    const buy = L('Купить', 'Buy'), sell = L('Продать', 'Sell');
    let stars = '';
    for (let k = 0; k < 46; k++) {
      const x = (k * 53.7) % 100, y = (k * 29.3 + (k % 5) * 7) % 100, s = 0.14 + ((k * 7) % 5) * 0.06;
      stars += `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${s}cqw;height:${s}cqw;--t:${(2 + (k % 6)).toFixed(1)}s;--o:${-(k % 9)}s"></i>`;
    }
    let bars = '';
    for (let k = 0; k < 10; k++) bars += `<i class="${k < 7 ? 'on' : ''}" style="--k:${k}"></i>`;
    const petals = Array.from({ length: 8 }, (_, k) => `<ellipse cx="50" cy="27" rx="15" ry="26" transform="rotate(${k * 45} 50 50)" fill="url(#sw${n}${k % 2})" opacity=".78"/>`).join('');

    SKIP = new Set([5,7,9,10,13,14,16,17]);
    const widgets =
      /* ---------- задний план ---------- */
      Wk({ ...pos([2.5,-3.5,17], [-5,-6,22]), i: 1, z: 1, d: 0.6, dur: 9 },
        `<svg class="swirl" viewBox="0 0 100 100" aria-hidden="true"><defs>
          <linearGradient id="sw${n}0" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#86adff"/><stop offset="1" stop-color="#2a4fc4"/></linearGradient>
          <linearGradient id="sw${n}1" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f58fc6"/><stop offset="1" stop-color="#a02f7c"/></linearGradient></defs>${petals}</svg>`) +
      Wk({ ...pos([69.5,-5.5,14], [76,-8,20]), i: 2, z: 1, d: 0.7, dur: 11 }, '<div class="blob b1"></div>') +
      Wk({ ...pos([80.5,26.5,17.5], [74,60,26]), i: 3, z: 1, d: 0.8, dur: 10 }, '<div class="sph"></div>') +
      Wk({ ...pos([17.5,28.5,14.5], [-4,60,20]), i: 4, z: 1, d: 0.9, dur: 8 },
        `<svg class="dn" viewBox="0 0 100 100" aria-hidden="true"><g class="dng">
          <circle cx="50" cy="50" r="34" pathLength="100" stroke="#5B8CFF" stroke-dasharray="37 100" stroke-dashoffset="0"/>
          <circle cx="50" cy="50" r="34" pathLength="100" stroke="#F472B6" stroke-dasharray="27 100" stroke-dashoffset="-40"/>
          <circle cx="50" cy="50" r="34" pathLength="100" stroke="#FFAA4D" stroke-dasharray="27 100" stroke-dashoffset="-70"/></g></svg>`) +
      Wk({ ...pos([8.5,11.5,18], [24,3,26]), i: 5, z: 2, d: 1.1, dur: 7 },
        `<svg class="ecg" viewBox="0 0 200 60" aria-hidden="true"><defs><linearGradient id="ec${n}" x1="0" x2="1"><stop offset="0" stop-color="#3dd68c"/><stop offset="1" stop-color="#4c8dff"/></linearGradient></defs>
          <path class="base" d="M0 30H46L58 8 72 52 86 16 98 30H200"/><path class="pulse" d="M0 30H46L58 8 72 52 86 16 98 30H200" stroke="url(#ec${n})"/></svg>`) +
      /* ---------- передний план: слева ---------- */
      Wk({ ...pos([3,15.5,12], [3,17,14]), i: 6, d: 1.6, dur: 7.5, r: -3 }, ring('a' + n, ['#3dd68c', '#2bb59a'], L('9,2', '9.2'), L('Рубль', 'Ruble'), '₽')) +
      Wk({ ...pos([5,31,13], [2,43,16]), i: 7, d: 1.4, dur: 8, r: 3 },
        `<div class="gl ca-bar"><span>${L('Доходность', 'Yield')}</span><b>54%</b><div class="mt">${bars}</div></div>`) +
      Wk({ ...pos([20.5,24.5,7.5], [18,66,10]), i: 8, d: 1.8, dur: 6, r: -8 }, `<div class="chip buy"><u></u>${buy}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></div>`) +
      Wk({ ...pos([18.5,3.5,5.4], [14,6,7]), i: 9, d: 1.5, dur: 7, r: -6 },
        '<div class="doc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5" class="l"/><path d="M9 12h7M9 15h7M9 18h4" class="l"/></svg></div>') +
      Wk({ ...pos([25.2,9,3.6], [44,9,4.6]), i: 10, d: 2, dur: 5.5 }, '<div class="ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>') +
      /* ---------- передний план: справа ---------- */
      Wk({ ...pos([85,2.5,12], [82,5,14]), i: 11, d: 1.6, dur: 8, r: 3 }, ring('b' + n, ['#4c8dff', '#86adff'], L('9,2', '9.2'), L('Доллар', 'Dollar'), '$')) +
      Wk({ ...pos([74.5,12.5,10], [66,5,12]), i: 12, d: 1.9, dur: 6.5 },
        `<div class="ca-mx"><b>×2</b><span>${L('быстрее', 'faster')}</span></div>`) +
      Wk({ ...pos([88,18.5,8], [84,27,11]), i: 13, d: 1.7, dur: 6, r: 6 }, `<div class="chip sell"><u></u>${sell}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></div>`) +
      Wk({ ...pos([76,24.5,8.5], [82,43,12]), i: 14, d: 1.5, dur: 8 },
        `<div class="arc"><svg viewBox="0 0 100 60" aria-hidden="true"><defs><linearGradient id="ar${n}" x1="0" x2="1"><stop offset="0" stop-color="#f472b6"/><stop offset="1" stop-color="#ffaa4d"/></linearGradient></defs>
          <path class="trk" d="M8 54a42 42 0 0 1 84 0" pathLength="100"/><path class="val" d="M8 54a42 42 0 0 1 84 0" pathLength="100" stroke="url(#ar${n})"/></svg><b>0→15%</b></div>`) +
      Wk({ ...pos([69.5,34.5,14.5], [55,69,22]), i: 15, d: 1.3, dur: 7, r: -2 },
        `<div class="ca-cta"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5L21 3l-6.5 18-3.2-7.3z"/></svg><span>${L('Отправить клиенту', 'Send to client')}</span></div>`) +
      Wk({ ...pos([93.5,29,3.8], [91,36,4.6]), i: 16, d: 2.1, dur: 5 }, '<div class="coin">$</div>') +
      Wk({ ...pos([29.5,37.5,3.6], [42,71,4.6]), i: 17, d: 2.1, dur: 5.5 }, '<div class="coin r">₽</div>');

    SKIP = null;
    return `<div class="ca${card ? ' still on' : ''}" data-ca style="--mx:0;--my:0">
      <div class="ca-bg"></div><div class="ca-stars">${stars}</div>
      ${widgets}
      <div class="pl lapw" style="--d:0.35;z-index:2;${card ? 'left:15cqw;top:19cqw;width:70cqw' : ''}"><div class="lap-in"><div class="lap">
        <div class="lid"><i class="cam"></i><div class="scr"><img src="images/bcs-screen.webp" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}><s></s></div></div>
        <div class="base"></div></div></div></div>
    </div>`;
  }


  /* ---------- Газпромбанк: iMac + виджеты кредитной платформы ---------- */
  function buildGpb(card) {
    uid++;
    const n = uid;
    const pos = (a, b) => { const q = card ? b : a; return { x: q[0], y: q[1], w: q[2] }; };
    let stars = '';
    for (let k = 0; k < 46; k++) {
      const x = (k * 53.7) % 100, y = (k * 29.3 + (k % 5) * 7) % 100, s = 0.14 + ((k * 7) % 5) * 0.06;
      stars += `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${s}cqw;height:${s}cqw;--t:${(2 + (k % 6)).toFixed(1)}s;--o:${-(k % 9)}s"></i>`;
    }
    const bell = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>';
    const shield = '<svg class="ht" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10v-6z"/></svg>';
    const petals = Array.from({ length: 8 }, (_, k) => `<ellipse cx="50" cy="27" rx="15" ry="26" transform="rotate(${k * 45} 50 50)" fill="url(#sw${n}${k % 2})" opacity=".78"/>`).join('');
    const dbars = [100, 84, 68, 54, 42, 30].map((h, k) => `<i style="--h:${h}%;--k:${k}"></i>`).join('');
    const line = (a, b, c, d, k) => `<path class="ln" d="M${a} ${b}L${c} ${d}"/><path class="pu" d="M${a} ${b}L${c} ${d}" style="--k:${k}"/>`;
    const node = (x, y, r, col) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;

    SKIP = new Set([5,9,10,11,13,14,17,18]);
    const widgets =
      /* ---------- задний план ---------- */
      Wk({ ...pos([68,-6,14], [74,-6,22]), i: 2, z: 1, d: 0.7, dur: 11 }, '<div class="blob b1"></div>') +
      Wk({ ...pos([84,33,14], [80,58,18]), i: 3, z: 1, d: 0.8, dur: 10 }, '<div class="sph"></div>') +
      Wk({ ...pos([2.5,31.5,13], [-3,56,16]), i: 4, z: 1, d: 0.9, dur: 8 },
        `<svg class="dn" viewBox="0 0 100 100" aria-hidden="true"><g class="dng">
          <circle cx="50" cy="50" r="34" pathLength="100" stroke="#2f6bff" stroke-dasharray="40 100" stroke-dashoffset="0"/>
          <circle cx="50" cy="50" r="34" pathLength="100" stroke="#ff8fb1" stroke-dasharray="25 100" stroke-dashoffset="-43"/>
          <circle cx="50" cy="50" r="34" pathLength="100" stroke="#6ee7b7" stroke-dasharray="25 100" stroke-dashoffset="-71"/></g></svg>`) +
      Wk({ ...pos([13.5,37.5,13], [5,66,14]), i: 5, z: 2, d: 1.1, dur: 7 },
        `<svg class="ecg" viewBox="0 0 200 60" aria-hidden="true"><defs><linearGradient id="ec${n}" x1="0" x2="1"><stop offset="0" stop-color="#6ee7b7"/><stop offset="1" stop-color="#a9c6ff"/></linearGradient></defs>
          <path class="base" d="M0 48L28 40 52 44 82 26 112 32 148 14 200 8"/><path class="pulse" d="M0 48L28 40 52 44 82 26 112 32 148 14 200 8" stroke="url(#ec${n})"/></svg>`) +
      /* ---------- слева ---------- */
      Wk({ ...pos([3.5,4.5,17.5], [3,4,17.5]), i: 6, d: 1.5, dur: 8 },
        `<div class="gp-toasts">
          <div class="gp-toast" style="--o:0s"><u>${bell}</u><div><b>${L('Новое событие', 'New event')}</b><span>${L('Просрочка платежа · 2 мин назад', 'Payment overdue · 2 min ago')}</span></div></div>
          <div class="gp-toast t2" style="--o:1.1s"><u class="ok2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></u><div><b>${L('Лимит согласован', 'Limit approved')}</b><span>${L('Кредитный комитет · только что', 'Credit committee · just now')}</span></div></div></div>`) +
      Wk({ ...pos([2.5,17.5,11], [8,30,13]), i: 7, d: 1.6, dur: 7.5, r: -3 },
        `<div class="rg"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="rg${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6ee7b7"/><stop offset="1" stop-color="#2f6bff"/></linearGradient></defs>
          <circle class="trk" cx="50" cy="50" r="43"/><circle class="val" cx="50" cy="50" r="43" pathLength="100" stroke="url(#rg${n})"/></svg>
          <div class="rgc">${shield}<b>92</b><span>${L('Рейтинг', 'Rating')}</span></div><em>A+</em></div>`) +
      Wk({ ...pos([11.5,26.5,16.5], [3,46,19]), i: 8, d: 1.4, dur: 8, r: 2.5 },
        `<div class="gl gp-lim"><span>${L('Кредитный лимит', 'Credit limit')}</span><b>${L('1,2 млрд ₽', '₽1.2B')}</b><div class="bar"><i></i></div><em>${L('использовано', 'used')}<strong></strong></em></div>`) +
      Wk({ ...pos([21.5,13.5,8.6], [40,3,9]), i: 9, d: 1.8, dur: 6, r: -7 },
        `<div class="chip buy"><u></u>${L('Одобрить', 'Approve')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>`) +
      Wk({ ...pos([22.5,3,5.4], [26,4,6]), i: 10, d: 1.5, dur: 7, r: -6 },
        '<div class="doc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l5 5v15H6z"/><path d="M14 2v5h5" class="l"/><path d="M9 12h7M9 15h7M9 18h4" class="l"/></svg></div>') +
      Wk({ ...pos([27,9.5,3.4], [34,10,4]), i: 11, d: 2, dur: 5.5 }, '<div class="ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>') +
      /* ---------- справа ---------- */
      Wk({ ...pos([77,3,16.5], [62,3,17]), i: 12, d: 1.6, dur: 8, r: 2 },
        `<div class="gl gp-own"><span>${L('Схема владения', 'Ownership')}</span>
          <svg viewBox="0 0 120 76" aria-hidden="true">
            ${line(60, 12, 26, 38, 0)}${line(60, 12, 94, 38, 1)}${line(26, 38, 12, 64, 2)}${line(26, 38, 46, 64, 3)}${line(94, 38, 82, 64, 4)}${line(94, 38, 108, 64, 5)}
            ${node(60, 12, 8, '#2f6bff')}${node(26, 38, 6, '#a9c6ff')}${node(94, 38, 6, '#a9c6ff')}${node(12, 64, 4.5, '#ff8fb1')}${node(46, 64, 4.5, '#6ee7b7')}${node(82, 64, 4.5, '#ff8fb1')}${node(108, 64, 4.5, '#6ee7b7')}
          </svg></div>`) +
      Wk({ ...pos([70.5,14,10.5], [80,14,12.5]), i: 13, d: 1.9, dur: 6.5 },
        `<div class="ca-mx"><b>−76%</b><span>${L('время выгрузки', 'report time')}</span></div>`) +
      Wk({ ...pos([88.5,19.5,9.5], [80,32,10.5]), i: 14, d: 1.7, dur: 6, r: 6 },
        `<div class="chip sell"><u></u>${L('На доработку', 'Rework')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></div>`) +
      Wk({ ...pos([78.5,24.5,13], [76,44,15]), i: 15, d: 1.5, dur: 8 },
        `<div class="gl gp-exp"><span>${L('Экспертиза сделки', 'Deal expertise')}</span><b>${L('3 → 1 день', '3 → 1 day')}</b><div class="db">${dbars}</div></div>`) +
      Wk({ ...pos([65.5,35.5,18], [40,66,22]), i: 16, d: 1.3, dur: 7, r: -2 },
        `<div class="ca-cta gp-cta"><span class="bl">${bell}</span><span>${L('Подписаться на событие', 'Subscribe to event')}</span></div>`) +
      Wk({ ...pos([94,28.5,3.8], [88,52,4]), i: 17, d: 2.1, dur: 5 }, '<div class="coin">₽</div>') +
      Wk({ ...pos([28.5,37,3.6], [30,69,4]), i: 18, d: 2.1, dur: 5.5 }, '<div class="coin r">₽</div>');

    SKIP = null;
    return `<div class="ca gpb${card ? ' still on' : ''}" data-ca style="--mx:0;--my:0">
      <div class="ca-bg"></div><div class="ca-stars">${stars}</div>
      ${widgets}
      <div class="pl lapw gpbl" style="--d:0.35;z-index:2;${card ? 'left:14cqw;top:20cqw;width:72cqw' : ''}"><div class="lap-in"><div class="lap">
        <div class="lid"><i class="cam"></i><div class="scr"><img src="images/gpb-screen.webp" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}><s></s>
          <svg class="cur" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 8-6 1.6L10 19z"/></svg><i class="clk"></i></div></div>
        <div class="base"></div></div></div></div>
    </div>`;
  }

  /* ---------- Инвестиции в недвижимость: три iPhone + виджеты приложения ---------- */
  function buildInv(card) {
    uid++;
    const n = uid;
    const pos = (a, b) => { const q = card ? b : a; return { x: q[0], y: q[1], w: q[2] }; };
    let stars = '';
    for (let k = 0; k < 46; k++) {
      const x = (k * 53.7) % 100, y = (k * 29.3 + (k % 5) * 7) % 100, s = 0.14 + ((k * 7) % 5) * 0.06;
      stars += `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${s}cqw;height:${s}cqw;--t:${(2 + (k % 6)).toFixed(1)}s;--o:${-(k % 9)}s"></i>`;
    }
    const bell = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>';
    const bars = [34, 52, 64, 44, 78, 58, 30, 48, 70, 92, 22, 40].map((h, k) => `<i style="--h:${h}%;--k:${k}"></i>`).join('');
    const phone = (src, cls) => `<div class="gi-ph"><div class="gi-sc"><img class="${cls || ''}" src="${src}" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}></div><i></i></div>`;

    const widgets =
      W({ ...pos([-4,-7,19], [74,-8,24]), i: 1, z: 1, d: 0.6, dur: 9 }, '<div class="blob b1"></div>') +
      W({ ...pos([1,31,12], [-4,60,18]), i: 2, z: 1, d: 0.9, dur: 8 }, '<div class="sph"></div>') +
      W({ ...pos([85,33,11.5], [82,50,17]), i: 3, z: 1, d: 0.8, dur: 10 },
        `<svg class="dn" viewBox="0 0 100 100" aria-hidden="true"><g class="dng">
          <circle cx="50" cy="50" r="34" pathLength="100" stroke="#b8ff4d" stroke-dasharray="38 100" stroke-dashoffset="0"/>
          <circle cx="50" cy="50" r="34" pathLength="100" stroke="#14d6c4" stroke-dasharray="28 100" stroke-dashoffset="-41"/>
          <circle cx="50" cy="50" r="34" pathLength="100" stroke="#ffb547" stroke-dasharray="24 100" stroke-dashoffset="-72"/></g></svg>`) +
      W({ ...pos([72,38.5,22], [60,70,26]), i: 4, z: 1, d: 1.1, dur: 7 },
        `<svg class="ecg" viewBox="0 0 200 60" aria-hidden="true"><defs><linearGradient id="ec${n}" x1="0" x2="1"><stop offset="0" stop-color="#14d6c4"/><stop offset="1" stop-color="#b8ff4d"/></linearGradient></defs>
          <path class="base" d="M0 50L30 42 56 46 86 28 116 34 150 14 200 6"/><path class="pulse" d="M0 50L30 42 56 46 86 28 116 34 150 14 200 6" stroke="url(#ec${n})"/></svg>`) +
      /* слева */
      W({ ...pos([3,4.5,18.5], [3,5,24]), i: 5, d: 1.5, dur: 8 },
        `<div class="gp-toasts">
          <div class="gp-toast" style="--o:0s"><u class="ok2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></u><div><b>${L('Заявка отправлена', 'Request sent')}</b><span>${L('Пришлем уведомление и смс', 'We will notify you by SMS')}</span></div></div>
          <div class="gp-toast t2" style="--o:1.2s"><u>${bell}</u><div><b>${L('Выплачено заемщикам', 'Paid to borrowers')}</b><span>1 500 000 ₽</span></div></div></div>`) +
      W({ ...pos([3,18,15], [2,28,19]), i: 6, d: 1.6, dur: 7.5, r: -2 },
        `<div class="gl gi-prog"><div class="rg2"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="gr${n}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4ff6a"/><stop offset="1" stop-color="#3ee6a8"/></linearGradient></defs><circle class="trk" cx="50" cy="50" r="42"/><circle class="val" cx="50" cy="50" r="42" pathLength="100" stroke="url(#gr${n})"/></svg><b>25%</b></div>
          <div><span>${L('Собрали', 'Raised')}</span><strong>${L('10 млн из 23 млн ₽', '₽10M of ₽23M')}</strong></div></div>`) +
      W({ ...pos([6,30.5,16.5], [5,47,21]), i: 7, d: 1.4, dur: 8, r: 2 },
        `<div class="gl gi-earn"><span>${L('Ваш заработок', 'Your earnings')}</span><b>350 000 ₽</b><em>${L('доход с вычетом налогов 20%', 'net of 20% tax')}</em></div>`) +
      W({ ...pos([20.5,15.5,7.5], [26,14,10]), i: 8, d: 1.8, dur: 6, r: -6 },
        '<div class="chip gi-rate"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>4,4</div>') +
      W({ ...pos([21.5,24,6.5], [14,70,9]), i: 9, d: 1.8, dur: 6, r: 6 },
        '<div class="chip buy"><u></u>+ 23%<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17l5-5 4 4 5-7"/></svg></div>') +
      W({ ...pos([3,36.5,6.4], [28,44,8]), i: 10, d: 1.9, dur: 6, r: -4 },
        `<div class="gl gi-fid"><svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><path d="M10 28V18a8 8 0 0 1 8-8h10M52 10h10a8 8 0 0 1 8 8v10M70 52v10a8 8 0 0 1-8 8H52M28 70H18a8 8 0 0 1-8-8V52"/><path d="M29 30v6M51 30v6M40 30v12a3 3 0 0 1-3 3M28 56c7 6 17 6 24 0"/></svg><s></s></div>`) +
      W({ ...pos([26.5,38,3.6], [40,70,4.6]), i: 11, d: 2.1, dur: 5.5 }, '<div class="coin r">₽</div>') +
      /* справа */
      W({ ...pos([77,3,17.5], [74,4,22]), i: 12, d: 1.6, dur: 8, r: 2 },
        `<div class="gl gi-photo"><div class="im"><img src="images/talan-photo.jpg" alt=""><u>+ 23%</u></div><b>${L('ЖК «Аврора»', 'Aurora Residence')}</b><span>${L('Застройщик: ООО «ПИК»', 'Developer: PIK LLC')}</span></div>`) +
      W({ ...pos([80,20.5,15], [76,25,19]), i: 13, d: 1.5, dur: 7, r: -2 },
        `<div class="gl gi-bars"><span>${L('График выплат', 'Payout schedule')}</span><div class="gb">${bars}</div></div>`) +
      W({ ...pos([73.5,31.5,17], [62,60,22]), i: 14, d: 1.3, dur: 7, r: -2 },
        `<div class="ca-cta gi-cta"><span>${L('Инвестировать', 'Invest')}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>`) +
      W({ ...pos([94,28,3.8], [92,36,4.6]), i: 15, d: 2.1, dur: 5 }, '<div class="coin">₽</div>');

    return `<div class="ca inv${card ? ' still on' : ''}" data-ca style="--mx:0;--my:0">
      <div class="ca-bg"></div><div class="ca-stars">${stars}</div>
      ${widgets}
      ${W({ ...pos([26.5,9.5,14.5], [17,19,17]), i: 0, z: 1, d: 0.5, dur: 9, r: -9 }, phone('images/talan-s-fin.webp?v=1795608857'))}
      ${W({ ...pos([59,9.5,14.5], [66,19,17]), i: 0, z: 1, d: 0.5, dur: 10, r: 9 }, phone('images/talan-s-graph.webp'))}
      ${W({ ...pos([41.5,3,17], [39,11,22]), i: 0, z: 2, d: 0.35, dur: 8, amp: 0.6 }, phone('images/talan-s-card.webp', 'long'))}
    </div>`;
  }

  /* ---------- Мобильное приложение для продажи недвижимости: светлая сцена с одним iPhone ---------- */
  function buildApp(card) {
    uid++;
    const pos = (a, b) => { const q = card ? b : a; return { x: q[0], y: q[1], w: q[2] }; };
    const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>';
    const chk = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const calc = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/></svg>';
    const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-9.6-9.2C.9 7.4 2.8 4 6.1 4c2 0 3.4 1.1 4.2 2.4h3.4C14.5 5.1 15.9 4 17.9 4c3.3 0 5.2 3.4 3.7 6.8C19.5 15.4 12 20 12 20z"/></svg>';
    const cells = ['o','g','o','m','o','o','o','g','f','m','o','o','o','g','o','m','f','o'].map(c => `<i class="${c}"></i>`).join('');
    const fly = (inner, tx, ty) => `<div class="fl" style="--tx:${tx}cqw;--ty:${ty}cqw">${inner}</div>`;
    const L2 = (k, src, cls, end, d) => `<div class="ap-l" style="--dl:${d}s"><img class="${cls}" src="${src}" style="--end:${end}" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}></div>`;

    const widgets =
      W({ ...pos([-4,-8,16], [-10,-10,30]), i: 1, z: 1, d: 0.6, dur: 10 }, '<div class="ap-blob"></div>') +
      W({ ...pos([90,30,9], [86,62,20]), i: 2, z: 1, d: 0.8, dur: 9 }, '<div class="ap-ring"></div>') +
      W({ ...pos([2.5,4,7.5], [3,5,17]), i: 3, d: 1.6, dur: 8, r: -6 }, fly(`<div class="ap-tile"><img src="images/app-t-login.webp" alt=""></div>`, 24, 8)) +
      W({ ...pos([77,3,15], [60,4,0.1]), i: 4, d: 1.4, dur: 7.5, r: -3 }, fly(`<div class="ap-card"><div class="im"><img src="images/app-t-apt.jpg" alt=""><u>${star}${L('Хит продаж', 'Bestseller')}</u></div><b>13 500 000 ₽</b><span>${L('3-комн. · 102.45 м²', '3-room · 102.45 m²')}</span></div>`, 16, 6)) +
      W({ ...pos([2.5,18,10.5], [2,70,0.1]), i: 5, d: 1.8, dur: 6.5, r: 3 }, fly(`<div class="ap-card ap-grid"><span>${L('Шахматка', 'Floor grid')}</span><div class="gr">${cells}</div></div>`, 28, 0)) +
      W({ ...pos([4,33,18.5], [3,0,0.1]), i: 6, d: 1.5, dur: 8, r: 2 }, fly(`<div class="ap-card ap-emp"><img src="images/app-t-ava.jpg" alt=""><div><b>${L('Ирина Новоселова', 'Irina Novoselova')}</b><span>${L('Руководитель отдела продаж', 'Head of sales')}</span></div></div>`, 24, -6)) +
      W({ ...pos([3,0,0.1], [3,0,0.1]), i: 7, d: 1.6, dur: 8.5, r: 4 }, fly(`<div class="ap-card ap-jk"><div class="im"><img src="images/app-t-zhk.jpg" alt=""><u class="h">${heart}</u></div><b>${L('Клубный дом на Фруктовой', 'Fruktovaya Club House')}</b></div>`, -24, 8)) +
      W({ ...pos([77,17,19], [3,0,0.1]), i: 8, d: 1.9, dur: 7, r: -2 }, fly(`<div class="ap-card ap-mort"><i>${calc}</i><div><b>${L('Ипотека: 20 500 ₽/мес.', 'Mortgage: ₽20,500/mo')}</b><span>${L('Рассчитайте платеж', 'Calculate payment')}</span></div></div>`, -22, 4)) +
      W({ ...pos([77.5,30,18.5], [3,0,0.1]), i: 9, d: 1.6, dur: 7.5, r: 2 }, fly(`<div class="ap-card ap-ok"><i>${chk}</i><div><b>${L('Заявка на бронь принята', 'Booking request accepted')}</b><span>12.07 – 15.07</span></div></div>`, -20, -8)) +
      W({ ...pos([91,10,7.5], [70,3,13]), i: 10, d: 2.1, dur: 5.5, r: 6 }, fly(`<div class="ap-chip lime">${L('4-к · 156 м²', '4-room · 156 m²')}</div>`, -30, 6)) +
      W({ ...pos([4,40,6], [10,66,13]), i: 11, d: 2.1, dur: 6, r: -5 }, fly(`<div class="ap-chip dark">3D</div>`, 22, -10));

    const phoneHtml = `<div class="ap-ph"><div class="ap-sc">
        ${L2(0, 'images/app-s-home.webp?v=1793968414', 'long', '-69.97%', 0)}
        ${L2(1, 'images/app-s-zhk.webp?v=1793968414', 'long', '-64.67%', 5)}
        ${L2(2, 'images/app-s-apt.webp?v=1793968414', 'long', '-71.38%', 10)}
        ${L2(3, 'images/app-s-chess.webp?v=1793968414', '', '0%', 15)}
      </div><i></i></div>`;

    return `<div class="ca app${card ? ' still on' : ''}" data-ca style="--mx:0;--my:0">
      <div class="ca-bg"></div>
      ${widgets}
      ${triPlace(card, triScroll('images/app-s-apt.webp?v=1793968414', '-71.38%', 0, card), triCycle([['images/app-s-home.webp?v=1793968414','-69.97%'],['images/app-s-zhk.webp?v=1793968414','-64.67%'],['images/app-s-apt.webp?v=1793968414','-71.38%'],['images/app-s-chess.webp?v=1793968414','']], card), triScroll('images/app-s-zhk.webp?v=1793968414', '-64.67%', 6, card))}
    </div>`;
  }

  /* ---------- Mental Health: светлая сцена, телефон меняет экраны, вокруг — живые элементы консультации ---------- */
  function buildMh(card) {
    uid++;
    const pos = (a, b) => { const q = card ? b : a; return { x: q[0], y: q[1], w: q[2] }; };
    const star = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/></svg>';
    const chk = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const x = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-9.6-9.2C.9 7.4 2.8 4 6.1 4c2 0 3.4 1.1 4.2 2.4h3.4C14.5 5.1 15.9 4 17.9 4c3.3 0 5.2 3.4 3.7 6.8C19.5 15.4 12 20 12 20z"/></svg>';
    const ph = (src, end, d) => `<div class="ap-l" style="--dl:${d}s"><img class="${end ? 'long' : ''}" src="${src}" style="--end:${end || '0%'}" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}></div>`;
    const phone = `<div class="ap-ph"><div class="ap-sc">${ph('images/mh-s-doctors.webp?v=1795616922', '', 0)}${ph('images/mh-s-profile.jpg?v=1795616922', '', 5)}${ph('images/mh-s-chat.jpg?v=1795616922', '', 10)}${ph('images/mh-s-call.webp?v=1795616922', '', 15)}</div><i></i></div>`;
    const stars = [0, 1, 2, 3, 4].map(k => `<i style="--k:${k}">${star}</i>`).join('');

    const widgets =
      W({ ...pos([-4,-8,16], [-10,-10,30]), i: 1, z: 1, d: 0.6, dur: 10 }, '<div class="ap-blob"></div>') +
      W({ ...pos([90,30,9], [86,62,20]), i: 2, z: 1, d: 0.8, dur: 9 }, '<div class="ap-ring"></div>') +
      W({ ...pos([3,4,21], [3,4,22]), i: 3, d: 1.5, dur: 8, r: -3 },
        `<div class="ap-card mh-call"><img src="images/mh-a-pavel.jpg?v=1793967984" alt=""><div><b>${L('Колесников Павел', 'Pavel Kolesnikov')}</b><span>${L('Видеовызов', 'Video call')}</span></div><u class="no">${x}</u><u class="yes">${chk}</u></div>`) +
      W({ ...pos([3.5,18,19], [2,0,0.1]), i: 4, d: 1.4, dur: 7.5, r: 2 },
        `<div class="ap-card mh-chat"><div class="b1"><span>${L('Добрый день! Начнем?', 'Good day! Shall we start?')}</span></div><div class="b2"><span>${L('Да, я готов начать', 'Yes, I am ready')}</span></div><div class="b3"><i></i><i></i><i></i></div></div>`) +
      W({ ...pos([5,33,16], [4,52,20]), i: 5, d: 1.6, dur: 7, r: -2 },
        `<div class="ap-card mh-doc"><img src="images/mh-a-joshua.jpg?v=1793967984" alt=""><div><b>${L('Джошуа Моралес', 'Joshua Morales')}</b><span>1 500 ₽ · ${L('Психотерапевт', 'Psychotherapist')}</span></div><u class="on"><s></s>${L('онлайн', 'online')}</u></div>`) +
      W({ ...pos([14,40,9], [24,68,12]), i: 6, d: 1.8, dur: 6, r: 5 },
        `<div class="ap-chip lime mh-time"><i></i><b class="cnt"></b></div>`) +
      W({ ...pos([77,3,18.5], [64,4,21]), i: 7, d: 1.6, dur: 8.5, r: 3 },
        `<div class="ap-card mh-rate"><span>${L('Оцените консультацию', 'Rate the consultation')}</span><div class="st">${stars}</div></div>`) +
      W({ ...pos([78,17,17.5], [3,0,0.1]), i: 8, d: 1.9, dur: 7, r: -2 },
        `<div class="ap-card mh-day"><span>${L('Выберите день', 'Choose a day')}</span><div class="dy"><i>12</i><i>13</i><i class="on">14</i><i>15</i><i>16</i></div></div>`) +
      W({ ...pos([77,30,19.5], [66,60,24]), i: 9, d: 1.6, dur: 7.5, r: 2 },
        `<div class="ap-card ap-ok mh-pay"><i>${chk}</i><div><b>${L('Оплата прошла', 'Payment successful')}</b><span>1 090 ₽</span></div></div>`) +
      W({ ...pos([91.5,41,6], [88,8,9]), i: 10, d: 2.1, dur: 5.5, r: 6 }, `<div class="mh-heart">${heart}</div>`) +
      W({ ...pos([24,29,8.5], [38,70,11]), i: 11, d: 2.1, dur: 6, r: -5 }, `<div class="ap-chip dark">${L('Live-режим', 'Live mode')}</div>`);

    return `<div class="ca app mh${card ? ' still on' : ''}" data-ca style="--mx:0;--my:0">
      <div class="ca-bg"></div>
      ${widgets}
      ${triPlace(card, triScroll('images/mh-s-article.webp?v=1795616922', '-17%', 0, card), triCycle([['images/mh-s-doctors.webp?v=1795616922',''],['images/mh-s-profile.jpg?v=1795616922',''],['images/mh-s-consult.webp?v=1795616922',''],['images/mh-s-chat.jpg?v=1795616922','']], card), triAlt(['images/mh-s-chat.jpg?v=1795616922','images/mh-s-call.webp?v=1795616922'], card))}
    </div>`;
  }

  /* ---------- Linea: процесс создания замечания в интерфейсе ---------- */
  function buildLn(card) {
    const chk = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    const w = card ? [13, 9, 74] : [27, 4.2, 46];
    const sh = card ? [2, 17, 18] : [13, 10, 16.5];
    const c1 = card ? [84, 14, 0] : [72, 8, 0], c2 = card ? [86, 20, 0] : [74, 13.6, 0], c3 = card ? [84, 41, 0] : [72.5, 26, 0], c4 = card ? [86, 47, 0] : [74.5, 31.5, 0];
    const sheet = '<svg viewBox="0 0 170 220" aria-hidden="true"><defs><pattern id="lng" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#0A5CFF" stroke-opacity=".08"/></pattern></defs><rect width="170" height="220" rx="12" fill="url(#lng)"/><path d="M34 52h88v62h24v66H34z" fill="none" stroke="#14171C" stroke-opacity=".75" stroke-width="2.2" stroke-linejoin="round"/><path d="M34 114h56M90 52v62" fill="none" stroke="#14171C" stroke-opacity=".45" stroke-width="1.4"/><path d="M34 34h88M34 29v10M122 29v10M18 52v128M13 52h10M13 180h10" fill="none" stroke="#0A5CFF" stroke-width="1.2"/><text x="78" y="27" font-size="9" fill="#0A5CFF" font-family="Inter,sans-serif">2 450</text><text x="8" y="120" font-size="9" fill="#0A5CFF" font-family="Inter,sans-serif" transform="rotate(-90 8 120)">3 120</text><circle cx="128" cy="150" r="9" fill="#F0483E"/><path d="M123.5 150.5l3.5 3.5 6-7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    return `<div class="ca ln${card ? ' still on' : ''}" data-ca style="--mx:0;--my:0">
      <div class="ca-bg"></div>
      <div class="pl" style="--d:0.2;left:${sh[0]}cqw;top:${sh[1]}cqw;width:${sh[2]}cqw;z-index:1"><div class="ln-sheet">${sheet}</div></div>
      <div class="pl" style="--d:1.1;left:${c1[0]}cqw;top:${c1[1]}cqw;width:12cqw;z-index:3"><div class="ln-chip"><u style="background:#F0483E"></u>${L('Новые', 'New')}<b>4</b></div></div>
      <div class="pl" style="--d:0.8;left:${c2[0]}cqw;top:${c2[1]}cqw;width:12cqw;z-index:3"><div class="ln-chip"><u style="background:#FF9A3D"></u>${L('В работе', 'In progress')}<b>7</b></div></div>
      <div class="pl" style="--d:1.3;left:${c3[0]}cqw;top:${c3[1]}cqw;width:15cqw;z-index:3"><div class="ln-chip"><u style="background:#22B36B"></u>${L('Версия 4 → 5', 'Version 4 → 5')}<b>${L('3 правки', '3 edits')}</b></div></div>
      <div class="pl" style="--d:0.6;left:${c4[0]}cqw;top:${c4[1]}cqw;width:10cqw;z-index:3"><div class="ln-chip alt"><u style="background:#0A5CFF"></u>${L('Задач создано: 3', '3 tasks created')}</div></div>
      <div class="pl lapw imacw" style="--d:0.4;left:${w[0]}cqw;top:${w[1]}cqw;width:${w[2]}cqw;z-index:2"><div class="lap-in"><div class="lap imac tab"><div class="im-head"><div class="scr ln-win"><img src="images/ln-ui-clean.webp?v=1795607113" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}>
        <i class="ln-sel"></i><i class="ln-rip"></i><i class="ln-mk">1</i>
        <div class="ln-pop">
          <div class="ph"><u></u><b>${L('Новое замечание', 'New remark')}</b></div>
          <div class="fr"><i></i><span>${L('Фрагмент приложен', 'Crop attached')}</span></div>
          <div class="tx"><span>${L('Нет размера проёма', 'No opening size')}</span><em></em></div>
          <div class="ch"><span class="c1">${L('Электрика', 'Electrical')}</span><span class="c2">${L('Высокий', 'High')}</span></div>
          <div class="bt">${L('Создать', 'Create')}</div>
        </div>
        <div class="ln-card"><i class="n">1</i><b>${L('Нет размера проёма', 'No opening size')}</b><span>${L('Электрика · ПС', 'Electrical · PS')}</span><div class="s"><u></u>${L('Высокий', 'High')}<em>${L('сейчас', 'now')}</em></div></div>
        <svg class="ln-cur" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z"/></svg>
      </div><div class="im-chin"><i></i></div></div><div class="im-neck"></div><div class="im-foot"></div></div></div></div>
    </div>`;
  }

  /* ---------- BCS: монитор, внутри работает интерфейс ребалансировки ---------- */
  function buildBcs2(card) {
    const full = !card || window.__coverLive;
    const w = card ? [5, 11, 90] : [21, 1.6, 58];
    const im = (n, cls) => `<img class="bc-s ${cls}" src="images/bcs-n-${n}.jpg?v=1794426635" alt="" ${card ? 'decoding="sync" loading="eager"' : 'decoding="async"'}>`;
    return `<div class="ca bcs2${card ? ' still on' : ''}" data-ca style="--mx:0;--my:0">
      <div class="ca-bg"></div>
      <div class="pl lapw imacw" style="--d:0.4;left:${w[0]}cqw;top:${w[1]}cqw;width:${w[2]}cqw;z-index:2"><div class="lap-in"><div class="lap imac"><div class="im-head"><div class="scr bc-scr">
        ${im('main', 'm')}${!full ? '' : im('health', 'h') + im('send', 's') + im('list', 'l') + im('plus', 'p')}
        ${!full ? '' : '<svg class="bc-cur" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z"/></svg>'}
      </div><div class="im-chin"><i></i></div></div><div class="im-neck"></div><div class="im-foot"></div></div></div></div>
    </div>`;
  }

  window.renderCoverCard = function (host, live) { window.__coverLive = !!live; host.innerHTML = build(true); window.__coverLive = false; };

  window.initCoverAnim = function () {
    const host = document.getElementById('coverAnim');
    if (!host) return;
    host.innerHTML = build(false);
    const ca = host.querySelector('.ca');
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (RM) { ca.classList.add('on', 'rm'); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) ca.classList.add('on');
      ca.classList.toggle('paused', !e.isIntersecting);
    }), { threshold: 0.2 });
    io.observe(ca);
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      ca.style.setProperty('--mx', cx.toFixed(3)); ca.style.setProperty('--my', cy.toFixed(3));
      raf = (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    ca.addEventListener('pointermove', e => {
      const r = ca.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; kick();
    });
    ca.addEventListener('pointerleave', () => { tx = 0; ty = 0; kick(); });
  };
})();
