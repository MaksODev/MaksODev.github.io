/* Linea: новое замечание прямо на чертеже — плашка (десктоп) или шторка (телефон) без перехода на другой экран, голос — строкой внутри неё */
(() => {
const TYPES = {
  'Нет размера': { title: 'Нет размера проёма', who: ['ПС', 'Электрик', 'Электрика'], say: 'Не указан размер проёма, нужно уточнить высоту и ширину до 3 дней' },
  'Коллизия': { title: 'Коллизия трасс', who: ['ИК', 'Инженер ОВиК', 'ОВиК'], say: 'Воздуховод пересекает кабельный лоток, нужно развести трассы' },
  'Отметка': { title: 'Не указана отметка пола', who: ['МГ', 'Архитектор', 'Архитектура'], say: 'Нет отметки чистого пола в прихожей, добавьте на лист' },
  'Норматив': { title: 'Нарушение норматива', who: ['МГ', 'Архитектор', 'Архитектура'], say: 'Ширина прохода меньше нормы, проверьте по своду правил' },
  'Обозначение': { title: 'Нет обозначения', who: ['ИК', 'Инженер ОВиК', 'ОВиК'], say: 'На листе нет обозначения стояка, добавьте в экспликацию' },
  'Другое': { title: 'Замечание без типа', who: ['ПС', 'Электрик', 'Электрика'], say: 'Проверьте этот фрагмент и уточните решение с автором' }
};
const PEOPLE = [['ПС', 'Электрик', 'Электрика'], ['МГ', 'Архитектор', 'Архитектура'], ['ИК', 'Инженер ОВиК', 'ОВиК']];
const PRIO = { 'Низкий': ['#1fb26b', 7], 'Средний': ['#ff9a2e', 5], 'Высокий': ['#f0483e', 3] };
const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg>';
const STOP = '<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2.500" fill="currentColor"/></svg>';
const X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg>';
const CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/></svg>';
const BARS = [8, 14, 22, 12, 28, 18, 32, 16, 24, 10, 26, 30, 14, 20, 34, 18, 12, 28, 22, 10, 16, 24, 12, 18, 26, 14, 30, 20, 12, 22, 16, 10];

window.Remark = {
  close(layer) { const c = layer && layer.querySelector('.rmk'); if (!c) return false; c._close(); return true; },
  mount(api, pg, sc, w) {
    const { el, ripple, toast, popover, img } = api, ST = api.state();
    const W = sc.w, H = sc.h, sheet = w.variant === 'sheet';
    const list = ST.rm || (ST.rm = []);
    const pct = (x, y, ww, hh) => `left:${x / W * 100}%;top:${y / H * 100}%;width:${ww / W * 100}%;height:${hh / H * 100}%`;
    const u = n => `calc(${n} * var(--u))`;
    const crop = (box, region) => { const k = box[0] / region[2]; return `background-image:url(${img});background-size:${u(W * k)} ${u(H * k)};background-position:${u(-region[0] * k)} ${u(-region[1] * k)}`; };
    const btn = (cls, html, label) => { const b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; };
    const tap = (n, fn) => n.addEventListener('click', e => { e.stopPropagation(); ripple(e); fn(e); });
    let card = null, dim = null, selBox = null, timer = 0;
    const [ax, ay, aw, ah] = w.area;

    /* ---------- область чертежа: клик открывает плашку здесь же ---------- */
    const area = btn('hs rm-area', '', 'Добавить замечание на чертёж');
    area.style.cssText = pct(ax, ay, aw, ah); area.style.setProperty('--rad', 16);
    pg.insertBefore(area, pg.firstElementChild.nextSibling);
    tap(area, e => { const r = pg.getBoundingClientRect(); const k = W / r.width; const x = e.detail ? (e.clientX - r.left) * k : ax + aw / 2, y = e.detail ? (e.clientY - r.top) * k : ay + ah / 2; open(x, y); });
    if (w.btn) { const b = btn('hs', '', 'Новое замечание'); b.style.cssText = pct(...w.btn); b.style.setProperty('--rad', w.btn[3] / 2); pg.appendChild(b); tap(b, () => open(ax + aw / 2, ay + ah / 2)); }

    /* ---------- добавленные замечания: маркеры, список, счётчики ---------- */
    const added = el('div', 'rm-added'); pg.appendChild(added);
    const menu = (rec, e) => popover({ x: rec ? rec.x + 20 : 0, y: rec ? rec.y + 20 : 0, title: `№${rec.n} · ${rec.title}`, items: [{ l: 'Приоритет: ' + rec.prio.toLowerCase(), s: rec.term + ' дн', toast: `Исполнитель: ${rec.who[1]}, срок ${rec.term} дн` }, { l: 'Открыть задачу', to: 'task' }] });
    function draw() {
      added.innerHTML = '';
      list.forEach(r => { const p = btn('w rm-pin', String(r.n), `Замечание ${r.n}: ${r.title}`); p.style.cssText = `${pct(r.x - 14, r.y - 14, 28, 28)};background:${PRIO[r.prio][0]}`; added.appendChild(p); tap(p, e => menu(r, e)); });
      if (!list.length) return;
      const base = w.base || 4, total = base + list.length, last = list[list.length - 1];
      if (w.list) {
        const [x, y, ww, hh] = w.list, box = el('div', 'w rm-list'); box.style.cssText = pct(x, y, ww, hh); added.appendChild(box); box.onclick = e => e.stopPropagation();
        [...list].reverse().forEach(r => { const it = btn('rm-item', `<i style="background:${PRIO[r.prio][0]}">${r.n}</i><b>${r.title}</b><span>${r.who[2]} · ${r.who[0]}</span><em><u style="background:${PRIO[r.prio][0]}"></u>${r.prio}</em><time>сейчас</time>`); box.appendChild(it); tap(it, e => menu(r, e)); });
        const old = el('div', 'rm-old'); const oh = w.old[3]; old.style.cssText = `height:${u(oh)};${crop([ww, oh], w.old)}`; box.appendChild(old);
        w.oldItems.forEach(o => { const z = btn('w rm-oz', '', o.title); z.style.cssText = `left:0;width:100%;top:${u(o.y - w.old[1])};height:${u(104)}`; old.appendChild(z); tap(z, e => popover(o.pop)); });
      }
      if (w.count) { const c = el('div', 'rm-count', `${total} новых замечаний → 3 задачи`); c.style.cssText = pct(...w.count); added.appendChild(c); }
      if (w.layer) { const c = el('div', 'rm-layer', String(total)); c.style.cssText = pct(...w.layer); added.appendChild(c); }
      if (w.sub) { const c = el('div', 'rm-sub', `вер. 4 · ${total} замечаний`); c.style.cssText = pct(...w.sub); added.appendChild(c); }
      if (w.last) { const b = btn('w rm-last', `<u style="background:${PRIO[last.prio][0]}"></u>${last.title} · ${last.who[2]}`); b.style.cssText = pct(...w.last); added.appendChild(b); tap(b, e => menu(last, e)); }
    }
    draw();

    /* ---------- сама плашка ---------- */
    function open(cx, cy) {
      const sw = sheet ? 130 : 180, sh = sheet ? 100 : 150;
      cx = Math.min(Math.max(cx, ax + sw / 2), ax + aw - sw / 2); cy = Math.min(Math.max(cy, ay + sh / 2), ay + ah - sh / 2);
      if (card) { card._move(cx, cy); return; }
      const d = { x: cx, y: cy, type: 'Нет размера', prio: 'Высокий', who: null, voice: 'off', t: 0, words: 0 };
      selBox = el('div', 'rm-sel', '<i></i><i></i><i></i><i></i><b>+</b>'); pg.appendChild(selBox);
      if (sheet) { dim = el('div', 'w rm-dim'); pg.appendChild(dim); tap(dim, () => close()); }
      card = el('div', 'w rmk' + (sheet ? ' sheet' : '')); card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Новое замечание');
      card.innerHTML = `${sheet ? '<div class="rm-grab"></div>' : ''}<div class="rm-head"><h3>Новое замечание</h3></div>
        <div class="rm-frag"><i></i><div><b>Область выбрана</b><span>Фрагмент приложен автоматически</span></div></div>
        <label>Тип ошибки</label><div class="rm-chips" data-k="type">${Object.keys(TYPES).filter((k, i) => !sheet || i < 4).map(k => `<button type="button" data-v="${k}">${k}</button>`).join('')}</div>
        <label>Приоритет</label><div class="rm-chips prio" data-k="prio">${Object.keys(PRIO).map(k => `<button type="button" data-v="${k}" style="--c:${PRIO[k][0]}">${k}</button>`).join('')}</div>
        ${sheet ? '' : '<label>Исполнитель</label>'}<div class="rm-row"><button type="button" class="rm-who"></button><div class="rm-term"></div></div>
        <div class="rm-voice" hidden><div class="rm-wave">${BARS.map(h => `<i style="height:${u(h)}"></i>`).join('')}</div><time>00:00</time><button type="button" class="rm-vx" aria-label="Удалить голосовую запись">${X}</button><p></p></div>
        <div class="rm-foot"><button type="button" class="rm-mic"></button><button type="button" class="rm-add">${sheet ? 'Добавить' : 'Добавить замечание'}</button></div>`;
      const x = btn('rm-x', X, 'Закрыть'); card.querySelector('.rm-head').appendChild(x); pg.appendChild(card); card.onclick = e => e.stopPropagation();
      const q = s => card.querySelector(s), voice = q('.rm-voice'), bars = [...voice.querySelectorAll('i')], mic = q('.rm-mic');
      const who = () => d.who || TYPES[d.type].who;
      function paint() {
        card.querySelectorAll('.rm-chips').forEach(g => [...g.children].forEach(b => { const on = d[g.dataset.k] === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }));
        const p = who(); q('.rm-who').innerHTML = `<i>${p[0]}</i><span>${p[1]}</span>`;
        q('.rm-term').innerHTML = `${sheet ? '' : CAL}<span>${sheet ? '' : 'Срок: '}${PRIO[d.prio][1]} ${PRIO[d.prio][1] < 5 ? 'дня' : 'дней'}</span>`;
        voice.hidden = d.voice === 'off'; voice.classList.toggle('rec', d.voice === 'rec');
        mic.innerHTML = d.voice === 'rec' ? STOP : MIC; mic.classList.toggle('rec', d.voice === 'rec'); mic.setAttribute('aria-label', d.voice === 'rec' ? 'Остановить запись' : d.voice === 'done' ? 'Записать заново' : 'Надиктовать голосом');
        const words = TYPES[d.type].say.split(' '), n = d.voice === 'done' && d.words >= d.total ? words.length : Math.min(d.words, words.length);
        voice.querySelector('p').textContent = n ? '«' + words.slice(0, n).join(' ') + (n < words.length ? '…' : '»') : 'Говорите — текст появится здесь…';
        voice.querySelector('time').textContent = '00:' + String(Math.floor(d.t / 4)).padStart(2, '0');
        bars.forEach((b, i) => b.classList.toggle('on', i < d.t));
        place();
      }
      function place() {
        selBox.style.cssText = pct(d.x - sw / 2, d.y - sh / 2, sw, sh);
        q('.rm-frag i').style.cssText = crop([86, 58], [d.x - 89, d.y - 60, 178, 120]);
        if (sheet) return;
        const k = W / pg.clientWidth, ch = card.offsetHeight * k, [bx, by, bw, bh] = w.bounds, cw = 400;
        /* справа от области, иначе слева; если на полотне не помещается — поверх списка, но не поверх выбранного места */
        const right = d.x + sw / 2 + 24, lf = d.x - sw / 2 - 24 - cw;
        const left = right + cw <= bx + bw ? right : lf >= bx ? lf : Math.min(right, W - cw - 12);
        const top = Math.min(Math.max(d.y - 200, by), by + bh - ch);
        card.style.left = left / W * 100 + '%'; card.style.top = top / H * 100 + '%';
      }
      function stop(state) { clearInterval(timer); d.voice = state; paint(); }
      function record() {
        d.voice = 'rec'; d.t = 0; d.words = 0; d.total = TYPES[d.type].say.split(' ').length; paint();
        clearInterval(timer);
        timer = setInterval(() => { if (!card || !card.isConnected) return clearInterval(timer); d.t++; if (d.t % 2 === 0) d.words++; if (d.words >= d.total + 2 || d.t >= bars.length + 6) { d.words = d.total; return stop('done'); } paint(); }, 250);
      }
      card.querySelectorAll('.rm-chips').forEach(g => [...g.children].forEach(b => tap(b, () => { d[g.dataset.k] = b.dataset.v; if (g.dataset.k === 'type') { d.who = null; if (d.voice !== 'off') { d.total = TYPES[d.type].say.split(' ').length; if (d.voice === 'done') d.words = d.total; } } paint(); })));
      tap(q('.rm-who'), () => { const i = PEOPLE.findIndex(p => p[0] === who()[0]); d.who = PEOPLE[(i + 1) % PEOPLE.length]; paint(); });
      tap(mic, () => d.voice === 'rec' ? (d.words = Math.max(d.words, d.total), stop('done')) : record());
      tap(q('.rm-vx'), () => stop('off'));
      tap(x, () => close());
      tap(q('.rm-add'), () => { clearInterval(timer); const n = (w.base || 4) + 1 + list.length; list.push({ n, x: d.x, y: d.y, prio: d.prio, term: PRIO[d.prio][1], who: who(), title: TYPES[d.type].title, voice: d.voice !== 'off' }); close(); draw(); toast(`Замечание №${n} добавлено${d.voice !== 'off' ? ' с голосовым комментарием' : ' на чертёж'}`); });
      card._close = close; card._move = (nx, ny) => { d.x = nx; d.y = ny; paint(); };
      paint();
    }
    function close() { clearInterval(timer); [card, dim, selBox].forEach(n => n && n.remove()); card = dim = selBox = null; }
  }
};
})();
