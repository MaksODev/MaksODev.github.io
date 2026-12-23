const $ = (s) => document.querySelector(s),
  stage = $("#stage"),
  panel = $("#panel"),
  tip = $("#tip");
const companies = [
  "Монтажавто",
  "Ромашка",
  "Кальцит",
  "Моторы",
  "Босбери",
  "Алькантара",
];
const shares = [30, 15, 15, 25, 15],
  scores = [67, 54, 34, 25, 15],
  brands = ["M", "Р", "К", "М", "Б", "А"];
const metrics = ["Выручка", "Прибыль", "Активы", "Ликвидность"],
  micons = ["banknote", "trending-up", "layers", "droplet"];
const fmt = (x) => x.toLocaleString("ru-RU", { maximumFractionDigits: 2 }),
  seq = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""),
  num = (n) => String(n).padStart(2, "0");
const icon = (n, s = 18) =>
  `<svg class="icon" width="${s}" height="${s}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const btn = (a, t, c = "", l = "") =>
  `<button type="button" class="${c}" data-act="${a}" ${l ? `title="${l}" aria-label="${l}"` : ""}>${t}</button>`;
const ib = (a, i, l, c = "round", s = 18) => btn(a, icon(i, s), c, l);

let client = 0,
  period = 0,
  measure = 0,
  sortBy = 0,
  read = false,
  hidden = [];
let uid = 0;
const periods = ["2024 год", "2023 год", "2022 год"];
const company = () => `ООО «${companies[client]}»`,
  id = () => selected.key,
  year = () => 2024 - period;
const data = (p = period) =>
  [
    [24, 4, 34, 24],
    [23.16, 3.86, 30, 23.4],
    [19.3, 3.2, 28, 21.5],
    [16, 2.7, 23, 20],
    [14, 2.2, 21, 19],
    [12, 2, 20, 18],
    [10, 1.8, 17, 17],
    [9, 1.5, 15, 16],
    [8, 1.4, 14, 15],
    [7, 1.2, 11, 14],
    [6, 1, 10, 13],
  ][p].map((x, i) => +(x * (1 - client * 0.081)).toFixed(i === 2 ? 0 : 2));
const rating = (p = period) => [800, 830, 785, 769][p] - client * 33;
function delta(i) {
  if (i < 4) {
    let a = data()[i],
      b = data(period + 1)[i];
    return (
      "+" +
      fmt(Math.round((i < 2 ? (a / b - 1) * 100 : a - b) * 10) / 10) +
      (i < 2 ? "%" : i === 3 ? " п.п." : "")
    );
  }
  let d = (rating() / rating(period + 1) - 1) * 100;
  return (d < 0 ? "−" : "+") + fmt(Math.round(Math.abs(d) * 10) / 10) + "%";
}
const unit = (i) => ["млрд ₽", "млрд ₽", "", "%"][i];
const val = (i) =>
  `${fmt(data()[i])}${i == 3 ? "%" : ` <small>${unit(i)}</small>`}`;
const change = (i) =>
  `<span class="change ${delta(i)[0] == "−" ? "neg" : ""}">${icon(delta(i)[0] == "−" ? "arrow-down-right" : "arrow-up-right", 14)}${delta(i).slice(1)}</span>`;
const more = (a, l = "Подробнее") => ib(a, "arrow-up-right", l, "more", 17);
const cap = (t, a, i = "") =>
  `<div class="cap">${i ? icon(i) : ""}<h3>${t}</h3>${a ? more(a, t + " · подробнее") : ""}</div>`;
const tile = (cls, html) => `<section class="tile ${cls}">${html}</section>`;
function brand() {
  return `<button class="brand" data-act="nav7" aria-label="Credo — Рабочий стол"><svg viewBox="0 0 32 32" width="32" height="32"><path fill="currentColor" d="M29 4H15C-1 4-4 28 13 28h10l3-6H14C6 22 7 10 15 10h11zm-4 9H15a3 3 0 1 0 0 6h7z"/></svg><b>credo</b></button>`;
}

const calendar = () =>
  btn(
    "period",
    icon("calendar-days", 16) + periods[period] + icon("chevron-down", 14),
    "pill",
  );
function title(kicker = "Кредитный анализ", action = "Карточка клиента") {
  return `<div class="title"><div><div class="eyebrow">${kicker} <span>·</span> ID ${id()}</div><h1>${company()}</h1></div><div class="actions">${calendar()}${btn(action === "Скачать отчёт" ? "download" : "nav2", action + icon(action === "Скачать отчёт" ? "download" : "arrow-up-right", 16), "pill primary")}</div></div>`;
}

const svg = (w, h, inside, c = "", p = "xMidYMid meet") =>
  `<svg class="${c}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${p}" aria-hidden="true">${inside}</svg>`;
const gradient = (id, a = "currentColor", b = a, o = 0.23, z = 0) =>
  `<defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${a}" stop-opacity="${o}"/><stop offset="1" stop-color="${b}" stop-opacity="${z}"/></linearGradient></defs>`;
function curve(pts) {
  return pts.reduce((s, [x, y], i) => {
    if (!i) return `M${x} ${y}`;
    let [px, py] = pts[i - 1],
      m = (px + x) / 2;
    return s + `C${m} ${py} ${m} ${y} ${x} ${y}`;
  }, "");
}
function spark(i, style = 0) {
  let a = [
    [8, 10, 9, 16, 14, 22, 17, 14, 19, 21, 28, 25, 33],
    [8, 6, 14, 10, 17, 19, 15, 24, 21, 19, 22, 31, 29],
    [12, 17, 12, 16, 11, 15, 19, 25, 21, 28, 23, 26, 34],
    [7, 14, 12, 19, 17, 22, 16, 21, 27, 25, 35, 29, 33],
  ][i];
  let id = "s" + uid++,
    pts = a.map((y, j) => [j * 8, 40 - y]),
    d = curve(pts);
  return svg(
    96,
    42,
    style === 1 || style === 3
      ? a
          .map(
            (y, j) =>
              `<rect x="${j * 7.5}" y="${40 - y}" width="${style === 1 ? 5 : 2}" height="${y}" rx="1.5" opacity="${j < 9 ? 0.36 : 1}"/>`,
          )
          .join("") +
          (style === 1
            ? `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4"/>`
            : "")
      : gradient(id) +
          `<path d="${d} V42H0Z" fill="url(#${id})"/><path d="${style === 2 ? "M" + pts.join(" L") : d}" fill="none" stroke="currentColor" stroke-width="2"/>`,
    "spark",
    "none",
  );
}
function arc(full = false) {
  let count = full ? 72 : 62,
    r = 117;
  return svg(
    300,
    full ? 300 : 160,
    seq(count, (j) => {
      let a = (j / (count - 1)) * (full ? 355 : 180) - 90;
      return `<rect transform="rotate(${a} 150 145)" x="148.1" y="12" width="3.8" height="${j % 5 == 0 ? 32 : 25}" rx="1.9" fill="${j / count < rating() / 1000 ? "var(--accent)" : "var(--track)"}" opacity="${0.43 + (0.57 * j) / count}"/>`;
    }) +
      `<circle cx="${150 + r * Math.sin((((rating() / 1000) * (full ? 355 : 180) - 90) * Math.PI) / 180)}" cy="${145 - r * Math.cos((((rating() / 1000) * (full ? 355 : 180) - 90) * Math.PI) / 180)}" r="7" stroke="var(--card)" stroke-width="3" fill="var(--ink)"/>`,
    "gauge",
  );
}
// Round end caps extend past the arc. Leave two CSS pixels between them
// at the current size of each chart, including the enlarged dialog.
const ringSizes = new ResizeObserver(entries => {
  for (const {target, contentRect} of entries) {
    const size = Math.min(contentRect.width, contentRect.height);
    if (!size) continue;
    const inset = Math.asin((12 + 180 / size) / 74);
    const point = angle => [90 + 74 * Math.sin(angle), 90 - 74 * Math.cos(angle)];
    let start = 0;
    target.querySelectorAll("path").forEach((arc, i) => {
      const end = start + shares[i] * Math.PI / 50;
      arc.setAttribute("d", `M${point(start + inset)} A74 74 0 0 1 ${point(end - inset)}`);
      start = end;
    });
  }
});
function observeRings() {
  ringSizes.disconnect();
  document.querySelectorAll(".ring").forEach(el => ringSizes.observe(el));
}
function ring() {
  return svg(
    180, 180,
    shares.map((x, j) =>
      `<path stroke="var(--c${j})" stroke-width="24" stroke-linecap="round" fill="none" data-tip="${companies[j + 1]} · ${x}%"/>`
    ).join("") +
      `<text x="90" y="92" text-anchor="middle" fill="var(--ink)" font-size="29" font-weight="550">100%</text><text x="90" y="110" text-anchor="middle" fill="var(--muted)" font-size="12">рынка</text>`,
    "ring",
  );
}
function radar() {
  const pts = (d) =>
    Array.from({ length: 6 }, (_, j) => [
      122 + Math.sin((j * Math.PI) / 3) * d[j],
      105 - Math.cos((j * Math.PI) / 3) * d[j],
    ]);
  return svg(
    244,
    210,
    seq(
      5,
      (j) =>
        `<polygon points="${pts(Array(6).fill((j + 1) * 16)).join(" ")}" fill="none" stroke="var(--line)"/>`,
    ) +
      pts(Array(6).fill(80))
        .map(([x, y]) => `<path d="M122 105L${x} ${y}" stroke="var(--line)"/>`)
        .join("") +
      [
        [78, 49, 60, 65, 41, 70],
        [45, 78, 40, 47, 63, 38],
        [27, 25, 50, 33, 45, 24],
        [32, 21, 19, 34, 18, 26],
        [12, 17, 20, 10, 18, 13],
      ]
        .map(
          (p, j) =>
            `<polygon points="${pts(p).join(" ")}" fill="var(--c${j})" fill-opacity=".15" stroke="var(--c${j})" stroke-width="2" data-tip="${companies[j + 1]} · ${scores[j]} баллов"/>`,
        )
        .join("") +
      pts(Array(6).fill(99))
        .map(
          ([x, y], j) =>
            `<text x="${x}" y="${y + 4}" font-size="10" text-anchor="middle" fill="var(--muted)">${["Выбор", "Цена", "Вид", "Реклама", "Спрос", "Качество"][j]}</text>`,
        )
        .join(""),
    "radar",
  );
}
function trendValues(m = measure) {
  return m === 0
    ? [3, 4, 6, 7, 12, 15, 17].slice(2 - period, 7 - period)
    : [8, 6, 4, 2, 0].map((n) => data(period + n)[m - 1]);
}
const series = ["Объём отрасли", ...metrics];
function chart(style = 0) {
  let a = trendValues(),
    top = Math.ceil(Math.max(...a) / 4) * 4 || 4,
    id = "g" + uid++,
    pts = a.map((x, i) => [60 + i * 120, 176 - (176 * x) / top]),
    d = style === 3 ? "M" + pts.join("L") : curve(pts);
  const bars = style === 1 || style === 4 || style === 5;
  const wave = style !== 1 && style !== 4;
  const line = gradient(id) +
    `<path fill="url(#${id})" d="${d}V176H60Z"/><path d="${d}" class="draw" pathLength="1" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" fill="none"/>`;
  const columns = a.map((value, i) =>
    `<span style="--level:${100 * value / top}%;--d:${i * 55}ms">
      ${bars ? '<i class="bar"></i>' : ''}
      ${wave ? '<i class="point"></i>' : ''}
    </span>`
  ).join("");
  let lines = seq(61, (j) => {
    let t = j / 15,
      k = Math.min(3, Math.floor(t)),
      x = 60 + j * 8,
      y =
        pts[k][1] * (1 - (t - k)) +
        pts[k + 1][1] * (t - k) +
        9 * Math.sin(j * 1.1) +
        5 * Math.cos(j * 0.57);
    return `<rect x="${x - 2.2}" y="${y}" width="4.4" height="${176 - y}" rx="2" fill="currentColor" opacity="${0.42 + (0.5 * j) / 60}"/>`;
  });
  return `<div class="plot"><div class="yaxis">${seq(5, (j) => `<span>${fmt(((4 - j) * top) / 4)}</span>`)}</div><div class="plane">${seq(5, (j) => `<i style="top:${j * 25}%"></i>`)}
<div class="columns${style === 4 ? " solid" : ""}">${columns}</div>
${wave ? svg(600, 176, (style === 2 ? lines : "") + line, "plotSvg", "none") : ""}
<div class="xaxis">${a.map((x, j) => `<span data-tip="${year() - 8 + j * 2} · ${fmt(x)} ${measure === 4 ? "%" : measure === 3 ? "" : "млрд ₽"}"><b>${year() - 8 + j * 2}</b></span>`).join("")}</div></div></div>`;
}

function kpi(i, style = 0) {
  return btn(
    "kpi" + i,
    `<div class="label"><i>${icon(micons[i], 17)}</i>${metrics[i]}${icon("arrow-up-right", 16)}</div><div class="kvalue"><strong>${val(i)}</strong>${spark(i, style)}</div><div class="comparison">${change(i)}<span>к ${year() - 1} году</span></div>`,
    "tile kpi k" + i,
  );
}
function kpis(style = 0) {
  return `<div class="kpis">${seq(4, (i) => kpi(i, style))}</div>`;
}
function score(mode = 0) {
  return tile(
    "score score" + mode,
    cap("Кредитный рейтинг", "score", "shield-check") +
      `<div class="meter">${mode === 0 || mode === 1 ? arc(mode === 1) : ""}<div class="points"><strong>${rating()}</strong><span>из 1 000</span></div></div>${mode === 2 ? `<div class="scale"><i style="width:${rating() / 10}%"></i></div>` : ""}<div class="foot">${change(4)}<span>Прогноз <b>+${24 + period * 4} ${period === 1 ? "баллов" : "балла"}</b></span></div>`,
  );
}
function graph(mode = 0) {
  return tile(
    "graph",
    `<div class="cap">${btn("measure", series[measure] + icon("chevron-down", 16), "select")}${more("graph", "Развернуть график")}</div><div class="headline"><strong>${fmt(trendValues()[4])}${measure === 4 ? "%" : ""} <small>${measure < 3 ? "млрд ₽" : ""}</small></strong><span class="change">${icon("arrow-up-right", 14)}${fmt((trendValues()[4] / trendValues()[3] - 1) * 100)}%</span><span class="muted">за 2 года</span></div>` +
      chart(mode),
  );
}
function legend(list = shares) {
  return `<div class="legend">${list.map((n, i) => btn("peer" + i, `<i style="background:var(--c${i})"></i>${companies[i + 1]}<b>${n}${list === shares ? "%" : ""}</b>`)).join("")}</div>`;
}
const market = (mode = 0) =>
  tile(
    "market " + (mode ? "stack" : ""),
    cap("Доли рынка", "market", "chart-pie") +
      `<div class="share">${mode ? `<div class="stripe">${shares.map((n, j) => `<i style="width:${n}%;background:var(--c${j})" data-tip="${companies[j + 1]} · ${n}%"></i>`).join("")}</div>` : ring()}${legend()}</div>`,
  );

function table() {
  let rows = [0, 1, 2, 3, 4];
  if (sortBy) rows.sort((a, b) => shares[b] - shares[a]);
  return tile(
    "peers",
    cap("Конкурентная среда", "compare", "building-2") +
      `<div class="dataRow th"><span>Компания</span>${btn("sort1", "Доля рынка" + icon("arrow-up-down", 13), sortBy ? "sorted" : "")}${btn("sort0", "Баллы" + icon("arrow-up-down", 13), sortBy ? "" : "sorted")}<span></span></div>` +
      rows
        .map((i) =>
          btn(
            "peer" + i,
            `<span><i class="logo l${i}">${brands[i + 1]}</i>${companies[i + 1]}</span><span><em><i style="width:${shares[i] * 3}%;background:var(--c${i})"></i></em>${shares[i]}%</span><b>${scores[i]}</b>${icon("chevron-right", 14)}`,
            "dataRow",
          ),
        )
        .join(""),
  );
}

function tasks() {
  return tile(
    "tasks",
    cap("Ближайшие события", "nav6", "calendar-days") +
      ["Проверка отчётности", "Пересмотр рейтинга", "Кредитный комитет"]
        .map((t, j) =>
          btn(
            "event" + j,
            `<b>${13 + 2 * j}</b><span>${t}<small>${13 + 2 * j} декабря · ${10 + 2 * j}:00</small></span>${icon("chevron-right", 16)}`,
            "event",
          ),
        )
        .join(""),
  );
}

function spotlight() {
  return tile(
    "spot",
    `<img class="art hero-object" src="growth.png" alt="" draggable="false">
    <div class="cap">${icon("shield-check")}Кредитный рейтинг</div>
    <div class="big">${rating()} <small>/ 1 000</small></div>
    <div class="sub">${change(4)} к ${year() - 1} году</div>
    ${btn("score", "Прогноз +" + (24 + period * 4) + icon("arrow-up-right", 16), "pill")}`,
  );
}

function show(title, body, style = "") {
  tip.hidden = true;
  document.body.append(tip);
  panel.className = style;
  panel.innerHTML = `<div class="dialogHead"><h2 id="modal-heading">${title}</h2>${ib("close", "x", "Закрыть")}</div><div class="body">${body}</div>`;
  if (!panel.open) panel.showModal();
  observeRings();
  panel.scrollTop = 0;
}
function notice(t) {
  let n = $("#toast");
  n.textContent = t;
  n.className = "shown";
  clearTimeout(notice.id);
  notice.id = setTimeout(() => (n.className = ""), 2100);
}
const row = (l, r) => `<div class="row"><span>${l}</span><b>${r}</b></div>`;
const option = (a, l, r = "", active = false) =>
  btn(
    a,
    l + `<span>${r}</span>` + icon(active ? "check" : "chevron-right", 17),
    "option " + (active ? "chosen" : ""),
  );
function clientList(search = false) {
  return show(
    search ? "Поиск клиентов" : "Кредитные анализы",
    `<input type="search" id="query" autofocus aria-label="Поиск по названию или ID" placeholder="Название компании или ID"><div id="results"></div>`,
  );
}
function filter(q = "") {
  let rows = companies
    .map((x, j) =>
      `${x} ${3234234 + j}`.toLowerCase().includes(
        q
          .trim()
          .toLowerCase()
          .replace(/^ооо\s*/, "")
          .replace(/[«»]/g, ""),
      )
        ? option(
            "client" + j,
            icon("building-2") + x,
            `ID ${3234234 + j}`,
            client === j,
          )
        : "",
    )
    .join("");
  $("#results").innerHTML =
    rows || "<p>Компаний с таким названием или ID нет.</p>";
}

function download() {
  let csv = [
    [
      "Клиент",
      "ID",
      "Год",
      ...metrics.map((m, i) => m + " " + unit(i)),
      "Рейтинг",
    ],
    [company(), id(), year(), ...data().map(fmt), rating()],
  ]
    .map((r) => r.join(";"))
    .join("\r\n");
  let link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  );
  link.download = `Credo-${id()}-${year()}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  notice("Подготовлен отчёт CSV");
}
function settings() {
  let list = [
      "score",
      "spot",
      "kpi",
      "ledger",
      "graph",
      "market",
      "peers",
      "tasks",
      "comparisonChart",
    ],
    titles = [
      "Рейтинг",
      "Прогноз рейтинга",
      "Показатели",
      "Отчётность",
      "Динамика",
      "Доли рынка",
      "Конкуренты",
      "События",
      "Сравнение",
    ];
  show(
    "Виджеты",
    `<p>Показать на экране «${nav[screen][1]}»</p>` +
      list
        .map((x, i) =>
          stage.querySelector("." + x)
            ? btn(
                "hide" + x,
                `${titles[i]}${icon(hidden.includes(x) ? "plus" : "check")}`,
                "option switch " + (hidden.includes(x) ? "" : "chosen"),
              )
            : "",
        )
        .join("") +
      btn("close", "Готово", "ok"),
  );
}

const nav = [
  ["chart-no-axes-combined", "Сводная информация", "summary"],
  ["files", "Кредитные анализы", "list"],
  ["building-2", "Общая информация", "info"],
  ["network", "Структура бизнеса", "biz"],
  ["workflow", "Схема владения", "owner"],
  ["wallet", "Структура лимита", "limit"],
  ["calendar-days", "Менеджер событий", "events"],
  ["panels-top-left", "Рабочий стол", "home"],
];
const analysts = [
  "Переславль Злесский",
  "Светлана Голдырева",
  "Игорь Севастьянов",
];
const states = ["В работе", "На согласовании", "Завершён"];
const types = ["Заключение КБ", "Краткая справка", "Профессиональное суждение"];
const records = companies.map((_, i) => ({
  client: i,
  owner: [0, 0, 1, 2, 0, 0][i],
  status: [0, 1, 0, 2, 0, 2][i],
  type: [0, 0, 1, 2, 0, 1][i],
  date: ["12.12", "10.12", "08.12", "05.12", "02.12", "28.11"][i] + ".2024",
  key: 3234234 + i,
}));
let screen = 0,
  selected = records[0],
  favorites = new Set([3234234, 3234237]),
  recent = [3234234, 3234235],
  scope = 2,
  statusFilter = -1,
  query = "",
  activeEvent = 0,
  scale = 1;
const updates = new Set(),
  collapsed = new Set(),
  notes = new Map(),
  subscriptions = new Map();
const escapeText = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const grid = (style, html) => `<div class="grid ${style}">${html}</div>`;
const primary = (a, t, ic = "arrow-up-right") =>
  btn(a, t + icon(ic, 16), "pill primary");
const heading = (label, headline, actions = "") =>
  `<div class="title"><div><div class="eyebrow">${label}</div><h1>${headline}</h1></div><div class="actions">${actions}</div></div>`;
const clientHead = (actions = "") =>
  heading(
    btn("nav0", company()) + ` · ID ${selected.key}`,
    nav[screen][1],
    actions,
  );
const stat = (ic, label, value, caption) =>
  tile(
    "stat",
    `<span>${icon(ic, 18)}${label}</span><strong>${value}</strong><small>${caption}</small>`,
  );
const detail = (items) => items.map(([a, b]) => row(a, b)).join("");
const statusBadge = (i) => `<span class="badge state${i}">${states[i]}</span>`;
const clientName = (i) => `ООО «${companies[i]}»`;
const money = (x) => fmt(x) + " млрд ₽";
const companyMark = (i) => `<i class="logo l${i % 5}">${brands[i]}</i>`;
function header() {
  return `<header>${brand()}<nav aria-label="Разделы">${[7, 1, 0, 2, 3, 4, 5, 6].map((i) => ib("nav" + i, nav[i][0], nav[i][1], screen === i ? "active" : "", 19)).join("")}</nav><div class="actions">${ib("menu", "layout-grid", "Все модули", "smallMenu")}${btn("search", icon("search") + "<span>Поиск</span><kbd>⌘ K</kbd>", "search", "Поиск")}${ib("notice", "bell", "Уведомления", "round " + (read ? "" : "unread"))}${btn("profile", "ПЗ", "avatar", "Профиль аналитика")}</div></header>`;
}
function overview() {
  return (
    title() +
    grid("orbital", spotlight() + kpis(3)) +
    grid("three", market() + graph() + tasks()) +
    table()
  );
}
const scopes = [
  "Мои КА",
  "КА подразделения",
  "Общие КА",
  "Недавние",
  "Избранное",
];
function filtered() {
  return records
    .filter(
      (r) =>
        [
          r.owner === 0,
          r.owner !== 2,
          true,
          recent.includes(r.key),
          favorites.has(r.key),
        ][scope] &&
        (statusFilter === -1 || r.status === statusFilter) &&
        [
          clientName(r.client),
          r.key,
          analysts[r.owner],
          types[r.type],
          7701234567 + r.client,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      scope === 3 ? recent.indexOf(a.key) - recent.indexOf(b.key) : 0,
    );
}
function registry(rows, short = false) {
  return `<div class="registry"><div class="record labels"><span>Контрагент</span><span>Тип анализа</span><span>Ответственный</span><span>Статус</span><span>Обновлён</span></div>${rows.map((r) => `<div class="recordWrap">${btn("open" + r.key, `<span>${companyMark(r.client)}<span>${clientName(r.client)}<small>ID ${r.key}</small></span></span><span>${types[r.type]}</span><span>${analysts[r.owner]}</span><span>${statusBadge(r.status)}</span><span>${r.date}</span>`, "record")}${ib("star" + r.key, "star", favorites.has(r.key) ? "Убрать из избранного" : "В избранное", "star " + (favorites.has(r.key) ? "liked" : ""))}</div>`).join("") || '<p class="empty">Анализов по этим условиям нет</p>'}</div>${short ? "" : `<div class="muted count">Показано ${rows.length} из ${records.length}</div>`}`;
}
function list() {
  return (
    heading("Рабочий стол", nav[1][1], primary("create", "Создать", "plus")) +
    tile(
      "register",
      `<div class="toolrow"><div class="switches">${scopes.map((label, i) => btn("scope" + i, label, i === scope ? "selected" : "")).join("")}</div><div class="actions"><label class="find">${icon("search", 16)}<input type="search" id="find" placeholder="Компания, ИНН или ID" aria-label="Поиск по анализам" value="${escapeText(query)}"></label>${btn("filters", icon("list-filter", 16) + (states[statusFilter] || "Фильтры"), "pill")}</div></div><div id="rows">${registry(filtered())}</div>`,
    )
  );
}
function workspace() {
  const tasksList = [
    ["Проверить проект заключения", 3234234, "Сегодня"],
    ["Согласовать кредитный анализ", 3234235, "13 декабря"],
    ["Подготовить документы к комитету", 3234238, "17 декабря"],
  ];
  return (
    heading(
      "Рабочий стол",
      "Добрый день, Переславль",
      btn("modules", icon("layout-grid", 16) + "Все модули", "pill") +
        primary("nav1", "Все анализы"),
    ) +
    grid(
      "two",
      tile(
        "deskHero",
        `<img class="art" src="growth.png" alt="">${cap("Мои анализы", "nav1", "files")}<strong>${records.filter((r) => r.owner === 0).length}</strong><div>${records.filter((r) => r.owner === 0 && r.status === 0).length} в работе · ${records.filter((r) => r.owner === 0 && r.status === 1).length} на согласовании</div>${primary("create", "Создать анализ", "plus")}`,
      ) +
        tile(
          "todo",
          cap("Мои задачи", null, "clipboard-list") +
            tasksList
              .map(([t, key, date]) =>
                btn(
                  "open" + key,
                  `<span>${t}<small>${clientName(records.find((r) => r.key === key).client)}</small></span><small>${date}</small>${icon("arrow-up-right", 16)}`,
                  "todoRow",
                ),
              )
              .join(""),
        ),
    ) +
    grid(
      "shortcuts",
      [2, 5, 6]
        .map((i) =>
          btn(
            "nav" + i,
            icon(nav[i][0], 20) + nav[i][1] + icon("arrow-up-right", 18),
            "tile shortcut",
          ),
        )
        .join(""),
    ) +
    tile(
      "register",
      cap("Последние анализы", "nav1", "files") +
        registry(records.slice(0, 4), true),
    )
  );
}
const industry = () =>
  [
    "Строительство",
    "Сельское хозяйство",
    "Производство",
    "Машиностроение",
    "Логистика",
    "Текстильное производство",
  ][client];
function info() {
  return (
    clientHead(
      btn("nav0", "Сводка", "pill") +
        primary("actions", "Доступные действия", "chevron-down"),
    ) +
    grid(
      "split",
      tile(
        "details",
        cap("Реквизиты", null, "building-2") +
          detail([
            ["Наименование", company()],
            ["ИНН", 7701234567 + client],
            ["ОГРН", 1027700123456 + client],
            ["Дата регистрации", "12.04.2008"],
            ["Отрасль", industry()],
            ["Регион", "Москва"],
            ["Клиентский сегмент", "Крупный бизнес"],
          ]),
      ) +
        `<div class="stacked">${tile(
          "details tinted",
          cap(types[selected.type], "nav0", "file-text") +
            detail([
              ["Статус", statusBadge(selected.status)],
              ["Ответственный", analysts[selected.owner]],
              ["Обновлено", selected.date],
            ]),
        )}${tile("links", [3, 4, 5, 6].map((i) => option("nav" + i, icon(nav[i][0]) + nav[i][1])).join(""))}</div>`,
    ) +
    tile(
      "details",
      cap("Отчётность", null, "clipboard-list") +
        `<div class="facts">${[
          ["Период", "IV квартал 2024"],
          ["Тип", "Консолидированная"],
          ["Стандарт", "РСБУ"],
          ["Единицы", "Миллионы рублей"],
        ]
          .map(([l, v]) => `<div>${l}<b>${v}</b></div>`)
          .join("")}</div>`,
    )
  );
}
function businessRows() {
  return [
    [industry(), company(), 60, "41.20"],
    ["Логистика", "ООО «Миро»", 25, "49.41"],
    ["Поставки", "ООО «Грация»", 10, "46.73"],
    ["Консалтинг", "ООО «Монтаж»", 5, "70.22"],
  ];
}
const progress = (percent) =>
  `<div class="progress"><i style="width:${percent}%"></i></div>`;
function business() {
  const lines = businessRows(),
    total = data()[0];
  return (
    clientHead(calendar() + primary("nav4", "Схема владения")) +
    grid(
      "split",
      tile(
        "distribution",
        cap("Структура выручки", null, "chart-pie") +
          `<strong>${money(total)}</strong><div class="stripe">${lines.map((r, i) => `<i data-tip="${r[0]} · ${r[2]}%" style="width:${r[2]}%;background:var(--c${i})"></i>`).join("")}</div><div class="legend">${lines.map(([t, , p], i) => btn("line" + i, `<i style="background:var(--c${i})"></i>${t}<b>${p}%</b>`)).join("")}</div>`,
      ) + graph(),
    ) +
    tile(
      "details",
      cap("Виды деятельности", "directory", "layers") +
        `<div class="sector labels"><span>Юридическое лицо</span><span>Направление</span><span>ОКВЭД</span><span>Выручка, млрд ₽</span><span>Доля</span></div>` +
        lines
          .map(([t, c, p, k], i) =>
            btn(
              "line" + i,
              `<span>${companyMark(i)}${c}</span><span>${t}</span><span>${k}</span><span>${fmt((total * p) / 100)}</span><span>${p}%</span>${icon("chevron-right", 15)}`,
              "sector",
            ),
          )
          .join("") +
        `<div class="update">${updates.has(client) ? "Сведения обновлены" : `Доступны новые данные из реестра ${btn("update", "Обновить", "pill")}`}</div>`,
    )
  );
}
const holders = [
  ["ООО «Сентябрь»", 50.2],
  ["Сидоров Е. С.", 33],
  ["Петров П. А.", 13.4],
  ["Иванов И. И.", 3.4],
];
function ownership() {
  const node = (t, p, a, ic) =>
    btn(a, `${icon(ic, 19)}<span>${t}<small>${p}</small></span>`, "node");
  return (
    clientHead(primary("nav5", "Структура лимита")) +
    tile(
      "diagram",
      `<div class="toolrow">${cap("Структура собственников", null, "workflow")}<div class="actions">${ib("minus", "minus", "Уменьшить")}${btn("resetScale", Math.round(scale * 100) + "%", "pill")}${ib("plus", "plus", "Увеличить")}</div></div><div class="canvas"><div class="tree" style="zoom:${scale}"><div class="branches">${holders.map(([t, p], i) => node(t, fmt(p) + "%", "holder" + i, i ? "user-round" : "building-2")).join("")}</div><div class="trunk">${node(company(), "ИНН " + (7701234567 + client), "nav2", "building-2")}</div><div class="branches children">${["ООО «Миро»", "ООО «Грация»", "ООО «Монтаж»"].map((t, i) => node(t, ["100%", "99,9%", "100%"][i], "line" + (i + 1), "building-2")).join("")}</div></div></div>`,
    ) +
    tile(
      "details",
      cap("Участники структуры", null, "user-round") +
        holders
          .map(([name, p], i) =>
            btn(
              "holder" + i,
              `<span>${name}</span><span>${i ? "Физическое лицо" : "Юридическое лицо"}</span>${progress(p)}<b>${fmt(p)}%</b>${icon("chevron-right", 16)}`,
              "holder",
            ),
          )
          .join(""),
    )
  );
}
const products = [
  [
    "Кредитная линия",
    5,
    3.2,
    ["Инвестиционный кредит", "Оборотная линия", "Овердрафт"],
  ],
  ["Банковские гарантии", 3, 1.8, ["Исполнение контракта", "Возврат аванса"]],
  [
    "Оборотное финансирование",
    4,
    2.4,
    ["Факторинг", "Закупка сырья", "Лизинг"],
  ],
];
function limits() {
  return (
    clientHead(
      btn("limitsCsv", icon("download", 16) + "Выгрузить", "pill") +
        primary("nav6", "Менеджер событий"),
    ) +
    grid(
      "numbers",
      stat("wallet", "Общий лимит", "12 млрд ₽", "8 сделок") +
        stat("layers", "Использовано", "7,4 млрд ₽", "61,7% лимита") +
        stat("circle-check", "Доступно", "4,6 млрд ₽", "38,3% лимита"),
    ) +
    tile(
      "details",
      `<div class="toolrow">${cap("Кредитный портфель", null, "briefcase-business")}${btn("expand", collapsed.size ? "Развернуть всё" : "Свернуть всё", "pill")}</div><div class="loan labels"><span>Продукт</span><span>Лимит, млрд ₽</span><span>Использовано</span><span>Срок действия</span></div>` +
        products
          .map(
            ([t, value, used, parts], i) =>
              btn(
                "group" + i,
                `<span>${icon(collapsed.has(i) ? "chevron-right" : "chevron-down", 16)}${t}</span><b>${value}</b><span>${progress((used / value) * 100)}${fmt((used / value) * 100)}%</span><span>31.12.202${6 + i}</span>`,
                "loan group",
              ) +
              (collapsed.has(i)
                ? ""
                : parts
                    .map((name, j) =>
                      btn(
                        "deal" + (i * 10 + j),
                        `<span>${name}</span><span>${fmt(j ? 1 : value - parts.length + 1)}</span><span>${fmt((used / value) * 100)}%</span><span>31.12.202${6 + i}</span>`,
                        "loan child",
                      ),
                    )
                    .join("")),
          )
          .join(""),
    ) +
    tile(
      "details",
      `<div class="toolrow">${cap("Комментарий аналитика", null, "message-square-text")}${btn("note", notes.has(client) ? "Изменить" : "Добавить", "pill")}</div><p>${escapeText(notes.get(client) || "Крупные сделки требуют проверки эксперта.")}</p>`,
    )
  );
}

const topics = [
  [
    "Удаление договора у контрагента",
    "file-text",
    "Уведомить, если договор исключён из карточки контрагента. В сообщении будут номер договора, дата и автор изменения.",
  ],
  [
    "Изменение данных контрагента",
    "building-2",
    "Изменились реквизиты, адрес или статус компании в реестре.",
  ],
  [
    "Изменение кредитного рейтинга",
    "chart-no-axes-combined",
    "Пересчитан кредитный рейтинг или обновлён прогноз по компании.",
  ],
  [
    "Изменение структуры владения",
    "workflow",
    "Изменились состав собственников или доли участников компании.",
  ],
  ["Удаление договора из сделки", "files", "Из сделки исключили договор."],
];
const channels = ["Почта", "СМС", "Звонок"];
function subscription(i) {
  return (
    subscriptions.get(client + ":" + i) ?? {
      people: i < 2 ? [0] : [],
      methods: [0],
    }
  );
}
function choices(items, values, key) {
  return items
    .map(
      (name, i) =>
        `<label class="choice"><input type="checkbox" name="${key}" value="${i}" ${values.includes(i) ? "checked" : ""}>${name}</label>`,
    )
    .join("");
}
function eventsPage() {
  const sub = subscription(activeEvent),
    [label, ic, description] = topics[activeEvent];
  return (
    clientHead(btn("modules", icon("layout-grid", 16) + "Все модули", "pill")) +
    grid(
      "eventGrid",
      tile(
        "topics",
        cap("Доступные события", null, "bell") +
          topics
            .map(([name, ic], i) =>
              btn(
                "topic" + i,
                `${icon(ic, 19)}<span>${name}<small>${subscription(i).people.length ? "Подписка активна" : "Без подписки"}</small></span>${icon("chevron-right", 16)}`,
                i === activeEvent ? "selected" : "",
              ),
            )
            .join(""),
      ) +
        tile(
          "subscription",
          `<div class="topicTitle">${icon(ic, 23)}<h2>${label}</h2></div><p>${description}</p><h3>Способы получения</h3><div class="methods">${choices(channels, sub.methods, "method")}</div><h3>Получатели</h3><div class="people">${choices(
            analysts.map(
              (name, i) =>
                `<span class="initial">${name
                  .split(" ")
                  .map((s) => s[0])
                  .join(
                    "",
                  )}</span><span>${name}${i ? "" : " · вы"}<small>${["Кредитный аналитик", "Директор дивизиона", "Менеджер"][i]}</small></span>`,
            ),
            sub.people,
            "person",
          )}</div><div class="actions">${sub.people.length ? btn("unsubscribe", sub.people.includes(0) ? "Отписаться" : "Отключить рассылку", "pill") : ""}${primary("subscribe", sub.people.length ? "Сохранить изменения" : "Подписаться", "check")}</div>`,
        ),
    )
  );
}
function refresh(animated = false) {
  uid = 0;
  const render = [
    overview,
    list,
    info,
    business,
    ownership,
    limits,
    eventsPage,
    workspace,
  ][screen];
  document.title = nav[screen][1] + " · Credo";
  stage.innerHTML = `<div class="app v2 azure ${animated ? "animate" : ""}" style="--accent:#2360d9"><div class="shell">${header()}<article>${render()}<footer><span>Демо-данные</span>${screen === 0 ? btn("settings", icon("sliders-horizontal", 15) + " Виджеты") + btn("download", icon("download", 15) + " Отчёт CSV") : ""}${btn("modules", icon("layout-grid", 15) + "Все модули")}</footer></article></div></div>`;
  observeRings();
  if (!screen) {
    hidden.forEach((c) =>
      stage.querySelectorAll("." + c).forEach((el) => {
        el.hidden = true;
        el.parentNode.classList.add("custom");
      }),
    );
    if (hidden.includes("kpi")) {
      const group = $(".kpis");
      group.hidden = true;
      group.parentNode.classList.add("custom");
    }
  }
  if (screen === 4) {
    const canvas = $(".canvas");
    canvas.scrollLeft = (canvas.scrollWidth - canvas.clientWidth) / 2;
  }
}
function go(next, write = true) {
  panel.close();
  tip.hidden = true;
  screen = next;
  if (write) {
    const url = new URL(location.href);
    url.searchParams.set("screen", nav[next][2]);
    url.searchParams.set("analysis", selected.key);
    if (embedded) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
  }
  refresh(true);
  window.scrollTo(0, 0);
}
function restoreRoute() {
  const params = new URLSearchParams(location.search);
  const route = nav.findIndex((item) => item[2] === params.get("screen"));
  selected =
    records.find((r) => r.key === Number(params.get("analysis"))) || records[0];
  client = selected.client;
  const modules = params.get("screen") === "menu";
  go(modules ? 7 : route < 0 ? 0 : route, false);
  if (modules) run("modules");
}
window.addEventListener("popstate", restoreRoute);
function openRecord(r) {
  selected = r;
  client = r.client;
  recent = [r.key, ...recent.filter((id) => id !== r.key)];
  activeEvent = 0;
  scale = 1;
  collapsed.clear();
  go(0);
}
function exportLimits() {
  const content = [
    ["Клиент", "Продукт", "Лимит, млрд ₽", "Использовано, млрд ₽"],
    ...products.map(([name, a, b]) => [company(), name, fmt(a), fmt(b)]),
  ];
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob(["\ufeff", content.map((row) => row.join(";")).join("\r\n")], {
      type: "text/csv;charset=utf-8",
    }),
  );
  link.download = "Лимиты-" + selected.key + ".csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
document.addEventListener("input", (e) => {
  if (e.target.id === "find") {
    query = e.target.value;
    $("#rows").innerHTML = registry(filtered());
  }
});
function run(a) {
  let n = +(a.match(/\d+$/) || [0])[0];
  if (a.startsWith("nav")) return go(n);
  if (a.startsWith("client"))
    return openRecord(records.find((r) => r.client === n));
  if (a.startsWith("open")) return openRecord(records.find((r) => r.key === n));
  if (a === "modules" || a === "menu")
    return show(
      "Все модули",
      `<div class="modules">${[7, 1, 0, 2, 3, 4, 5, 6].map((i) => btn("nav" + i, icon(nav[i][0], 24) + nav[i][1], screen === i ? "selected" : "")).join("")}</div>`,
      "modulePanel",
    );
  if (a === "profile")
    return show(
      "Профиль",
      row("Аналитик", analysts[0]) +
        row("Подразделение", "Корпоративный бизнес") +
        option("modules", "Все модули") +
        option("nav7", "Рабочий стол"),
    );
  if (a === "actions")
    return show(
      "Доступные действия",
      option("nav0", "Открыть сводку") +
        option("nav6", "Настроить уведомления") +
        option("download", "Скачать отчёт CSV"),
    );
  if (a.startsWith("scope")) {
    scope = n;
    refresh();
    return;
  }
  if (a.startsWith("star")) {
    if (favorites.has(n)) favorites.delete(n);
    else favorites.add(n);
    refresh();
    return;
  }
  if (a === "filters")
    return show(
      "Статус анализа",
      ["Все статусы", ...states]
        .map((s, i) => option("status" + i, s, "", statusFilter === i - 1))
        .join(""),
    );
  if (a.startsWith("status")) {
    statusFilter = n - 1;
    panel.close();
    refresh();
    return;
  }
  if (a === "create")
    return show(
      "Новый анализ",
      `<label>Контрагент<select id="subject">${companies.map((_, i) => `<option value="${i}">${clientName(i)}</option>`).join("")}</select></label><label>Тип анализа<select id="type">${types.map((t, i) => `<option value="${i}">${t}</option>`).join("")}</select></label>` +
        btn("confirm", "Создать анализ", "ok"),
    );
  if (a === "confirm") {
    const record = {
      client: +$("#subject").value,
      owner: 0,
      status: 0,
      type: +$("#type").value,
      date: "12.12.2024",
      key: 3234234 + records.length,
    };
    records.unshift(record);
    query = "";
    scope = 2;
    statusFilter = -1;
    openRecord(record);
    notice("Анализ создан");
    return;
  }
  if (a === "directory")
    return show(
      "Справочник ОКВЭД",
      businessRows()
        .map(([t, , , code], i) => option("line" + i, t, code))
        .join(""),
    );
  if (a.startsWith("line")) {
    const [t, c, p, k] = businessRows()[n];
    return show(
      t,
      detail([
        ["Организация", c],
        ["ОКВЭД", k],
        ["Доля", p + "%"],
        ["Выручка", money((data()[0] * p) / 100)],
      ]) + option("nav3", "Структура бизнеса"),
    );
  }
  if (a === "update") {
    updates.add(client);
    refresh();
    notice("Сведения сверены с реестром");
    return;
  }
  if (a.startsWith("holder"))
    return show(
      holders[n][0],
      row("Тип участника", n ? "Физическое лицо" : "Юридическое лицо") +
        row("Доля владения", fmt(holders[n][1]) + "%") +
        option("nav2", company()),
    );
  if (["plus", "minus", "resetScale"].includes(a)) {
    scale =
      a === "resetScale"
        ? 1
        : Math.min(1.6, Math.max(0.5, scale + (a === "plus" ? 0.1 : -0.1)));
    refresh();
    return;
  }
  if (a === "expand") {
    if (collapsed.size) collapsed.clear();
    else products.forEach((_, i) => collapsed.add(i));
    refresh();
    return;
  }
  if (a.startsWith("group")) {
    if (collapsed.has(n)) collapsed.delete(n);
    else collapsed.add(n);
    refresh();
    return;
  }
  if (a.startsWith("deal")) {
    let i = Math.floor(n / 10),
      j = n % 10;
    let [type, v, u, items] = products[i],
      amount = j ? 1 : v - items.length + 1;
    return show(
      items[j],
      detail([
        ["Продукт", type],
        ["Контрагент", company()],
        ["Лимит", money(amount)],
        ["Использовано", money((amount * u) / v)],
        ["Действует до", "31.12.202" + (6 + i)],
      ]),
    );
  }
  if (a === "limitsCsv") return exportLimits();
  if (a === "note")
    return show(
      "Комментарий аналитика",
      `<textarea id="note" maxlength="700" aria-label="Комментарий">${escapeText(notes.get(client) || "Крупные сделки требуют проверки эксперта.")}</textarea>` +
        btn("saveNote", "Сохранить", "ok"),
    );
  if (a === "saveNote") {
    notes.set(client, $("#note").value.trim());
    panel.close();
    refresh();
    return;
  }
  if (a.startsWith("topic")) {
    activeEvent = n;
    refresh();
    if (innerWidth <= 710) $(".subscription").scrollIntoView();
    return;
  }
  if (a === "unsubscribe" || a === "subscribe") {
    const checked = (key) =>
      [...document.querySelectorAll(`input[name="${key}"]:checked`)].map(
        (el) => +el.value,
      );
    const methods = checked("method"),
      people = checked("person");
    if (a === "subscribe" && (!people.length || !methods.length))
      return notice("Выберите способ связи и получателя");
    const saved = subscription(activeEvent);
    const remaining = saved.people.includes(0)
      ? saved.people.filter(person => person !== 0)
      : [];
    subscriptions.set(client + ":" + activeEvent, a === "unsubscribe"
      ? {people: remaining, methods: saved.methods}
      : {people, methods});
    refresh();
    notice(a === "subscribe" ? "Подписка сохранена" : remaining.length
      ? "Вы отписались. Коллеги продолжат получать уведомления"
      : "Подписка отменена");
    return;
  }
  if (a.startsWith("hide")) {
    let key = a.slice(4);
    if (
      !hidden.includes(key) &&
      panel.querySelectorAll(".switch.chosen").length === 1
    )
      return (panel.querySelector("p").textContent =
        "Оставьте хотя бы один виджет");
    hidden = hidden.includes(key)
      ? hidden.filter((x) => x !== key)
      : [...hidden, key];
    refresh();
    return settings();
  }
  if (a.startsWith("periodN") || a.startsWith("metric")) {
    if (a.startsWith("periodN")) period = n;
    else measure = n;
    panel.close();
    refresh();
    return;
  }

  if (a.startsWith("sort")) {
    sortBy = n;
    return refresh();
  }

  if (a.startsWith("peer"))
    return show(
      "ООО «" + companies[n + 1] + "»",
      row("Доля рынка", shares[n] + "%") +
        row("Оценка конкурентоспособности", scores[n] + " баллов") +
        btn(
          "client" + (n + 1),
          "Открыть анализ компании" + icon("arrow-right"),
          "ok",
        ),
    );
  if (a.startsWith("event"))
    return show(
      ["Проверка отчётности", "Пересмотр рейтинга", "Кредитный комитет"][n],
      `<p>${company()}</p>` +
        row("Дата", `${13 + n * 2} декабря ${year()}`) +
        row("Время", `${10 + n * 2}:00`) +
        row("Ответственный", "П. Злесский") +
        option("nav6", "Настроить уведомления"),
    );
  if (a.startsWith("kpi") || a === "graph") {
    let old = measure;
    if (a !== "graph") measure = n + 1;
    show(
      series[measure],
      `<p>${company()} · ${year()}</p>` +
        chart(5) +
        trendValues()
          .map((x, j) =>
            row(
              year() - 8 + 2 * j,
              fmt(x) + " " + (measure === 0 ? "млрд ₽" : unit(measure - 1)),
            ),
          )
          .reverse()
          .join(""),
    );
    measure = old;
    return;
  }

  switch (a) {
    case "close":
      return panel.close();
    case "search":
      clientList(true);
      filter();
      return $("#query").focus();
    case "download":
      return download();
    case "settings":
      return settings();
    case "period":
      return show(
        "Отчётный период",
        periods
          .map((x, j) => option("periodN" + j, x, "", period === j))
          .join(""),
      );
    case "measure":
      return show(
        "Показатель на графике",
        series
          .map((x, j) => option("metric" + j, x, "", measure === j))
          .join(""),
      );
    case "notice":
      read = true;
      refresh();
      return show(
        "Уведомления",
        `<p>Обновлены данные за ${year()} год</p>` +
          option("score", "Пересчитан кредитный рейтинг", rating()) +
          option("event0", "Проверка отчётности", "13 дек"),
      );
    case "score":
      return show(
        "Кредитный рейтинг",
        `<p>${company()} · ${year()}</p>` +
          score(0).replace(/<button[^>]*>.*?<\/button>/, "") +
          row("Текущий рейтинг", rating()) +
          row("Прогноз на следующий год", rating() + 24 + period * 4) +
          option("event1", "Пересмотр рейтинга"),
      );
    case "market":
    case "compare":
      return show(
        a === "market" ? "Доли рынка" : "Конкурентоспособность",
        `<div class="share detail">${a === "market" ? ring() : radar()}${legend(a === "market" ? shares : scores)}</div><p>${a === "market" ? "Доли пяти компаний в выборке." : "На диаграмме показаны все пять компаний. Итоговые оценки приведены в баллах."}</p>` +
          option(
            a === "market" ? "compare" : "market",
            a === "market" ? "Сравнить компании" : "Посмотреть доли",
          ),
      );
  }
}
document.addEventListener("click", (e) => {
  let a = e.target.closest("[data-act]")?.dataset.act;
  tip.hidden = true;
  if (a) run(a);
  else if (e.target === panel) {
    let r = panel.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientY < r.top ||
      e.clientX > r.right ||
      e.clientY > r.bottom
    )
      panel.close();
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "query") filter(e.target.value);
});
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    run("search");
    return;
  }

});
document.addEventListener("pointermove", (e) => {
  let t = e.target.closest("[data-tip]");
  tip.hidden = !t;
  if (!t) return;
  let root = panel.open ? panel : document.body;
  if (tip.parentNode !== root) root.append(tip);
  tip.textContent = t.dataset.tip;
  tip.style.left =
    Math.min(e.clientX + 12, innerWidth - tip.offsetWidth - 12) + "px";
  tip.style.top = Math.max(8, e.clientY - 39) + "px";
});
window.addEventListener("scroll", () => (tip.hidden = true));

const options = new URLSearchParams(location.search);
const embedded = parent !== window && options.get("embed") === "1";
if (embedded) {
  const closeDemo = () => parent.postMessage({type: "proto-close"}, "*");
  $("#return").addEventListener("click", (event) => {
    event.preventDefault();
    closeDemo();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.open) closeDemo();
  });
}
if (options.has("capture")) $(".demo").hidden = true;
if (options.has("from") && ["en", "preview", "preview-en"].includes(options.get("from"))) {
  const origin = options.get("from");
  $("#return").href = "../../" + (origin.startsWith("preview") ? "preview/" : "") + "gazprombank" + (origin.endsWith("en") ? "-en" : "") + ".html";
  $("#restart").href = "index.html?from=" + origin;
}
if (embedded) {
  const restart = new URL($("#restart").href);
  restart.searchParams.set("embed", "1");
  $("#restart").href = restart.href;
}
restoreRoute();
