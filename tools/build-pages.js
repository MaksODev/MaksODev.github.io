const fs = require("fs"),
  stories = require("./stories"),
  extra = require("./extras.json");
const w = {};
for (const f of ["projects", "i18n"])
  new Function("window", fs.readFileSync(f + ".js", "utf8"))(w);
const P = w.PROJECTS,
  root = "https://maksodev.github.io/",
  urls = [];
const join = (list, fn) => list.map(fn).join("\n");
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const sizes = JSON.parse(
  require("child_process").execFileSync("python3", [
    "-c",
    `import json,glob
from PIL import Image
print(json.dumps({f:Image.open(f).size for f in glob.glob('images/*.webp')}))`,
  ]),
);
for (const en of [0, 1]) {
  const t = (ru, eng) => (en ? eng : ru),
    L = (a) => (Array.isArray(a) ? a[en] : a);
  const suffix = t("", "-en"),
    link = (id) => id + suffix + ".html",
    home = link("index"),
    name = t("Максим Овсяников", "Maksim Ovsyanikov"),
    cv = `<a download href="CV${suffix}.pdf">${t("Скачать CV", "Download CV")} ↓</a>`;
  const tg = "https://t.me/maksimdesign",
    li = "https://www.linkedin.com/in/maksim-ovsyanikov-11b273111/",
    mail = "ovsyanikov_design@mail.ru";
  const work = (p) => stories[p.id],
    company = (p) => L(p.card.co),
    info = (p, i) => L(p.case.meta[i][1]);
  function page(id, title, desc, body) {
    const main = id === "index",
      url = root + (main && !en ? "" : link(id)),
      photo = root + "images/editorial-" + (main ? "bcs" : id) + "-wide.jpg";
    urls.push(url);
    const nav = join(
      [
        ["cases", "Проекты", "Work"],
        ["exp", "Опыт", "Experience"],
        ["vibe", "Эксперименты", "Experiments"],
        ["recs", "Отзывы", "References"],
      ],
      ([a, b, c]) => `<a href="${home}#${a}">${t(b, c)}</a>`,
    );
    fs.writeFileSync(
      link(id),
      `<!doctype html>
<html lang="${t("ru", "en")}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="ru" href="${root}${main ? "" : id + ".html"}"><link rel="alternate" hreflang="en" href="${root}${id}-en.html">
<meta property="og:title" content="${title}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${photo}"><meta property="og:url" content="${url}"><meta property="og:type" content="${main ? "profile" : "article"}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32.png?v=2"><link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16.png?v=2"><link rel="alternate icon" href="/favicon.ico?v=2"><link rel="preload" href="images/latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="editorial.css">${main ? '<link rel="stylesheet" href="demos.css">' : ""}
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...(main ? { "@type": "Person", name, jobTitle: "Lead Product Designer", sameAs: [li, tg], image: root + "photo-hero.webp" } : { "@type": "CreativeWork", name: title, author: { "@type": "Person", name }, image: photo }), url, description: desc })}</script>
<script defer src="editorial.js"></script></head><body>
<a class="skip" href="#main">${t("К содержанию", "Skip to content")}</a>
<header><a class="brand" href="${home}" aria-label="${name}"><img src="images/logo-3d.png" width="44" height="44" alt=""></a><nav id="menu">${nav}</nav>
<a class="language" href="${id}${t("-en", "")}.html" hreflang="${t("en", "ru")}">${t("EN", "RU")}</a><a class="contact" href="#contact">${t("Связаться", "Contact")} ↗</a><button aria-controls="menu" aria-expanded="false" id="toggle">${t("Меню", "Menu")}</button></header>
<main id="main">${body}</main>
<footer id="contact"><div><a class="signature" href="${home}" aria-label="${name}"><img width="256" height="256" src="images/logo-3d.png" alt="">${name.replace(" ", "<br>")}</a><h2>${t("Обсудим работу?", "Let’s talk.")}</h2><a href="mailto:${mail}">${mail}</a><nav><a href="${tg}">Telegram ↗</a><a href="${li}">LinkedIn ↗</a>${cv}<a href="#main">${t("Наверх", "Back to top")} ↑</a></nav></div></footer>
<dialog class="viewer" aria-label="${t("Просмотр изображения", "Image viewer")}"><div class="viewer-actions"><button class="scale">${t("Увеличить", "Zoom in")}</button><button autofocus>${t("Закрыть", "Close")} ×</button></div><div><img alt=""></div></dialog></body></html>`.replace(
        /[ \t]+$/gm,
        "",
      ),
    );
  }
  function cover(p, wide = false) {
    const path = "images/editorial-" + p.id + (wide ? "-wide" : ""),
      W = wide ? 2000 : 1600;
    const img = `<img class="cover" width="${W}" height="1000" src="${path}.webp" srcset="${path}-sm.webp ${W / 2}w, ${path}.webp ${W}w" sizes="${wide ? "96vw" : "(max-width:1020px) 94vw, 34vw"}" ${wide ? 'fetchpriority="high"' : 'loading="lazy"'} alt="${L(work(p)[0])}">`;
    if (wide && p.id === "gazprombank") {
      return `<picture><source media="(max-width:760px)" width="1600" height="1000" srcset="images/editorial-gazprombank-sm.webp 800w, images/editorial-gazprombank.webp 1600w" sizes="90vw">${img}</picture>`;
    }
    return img;
  }
  const metric = (p) =>
    `<div class="metric"><strong>${L(work(p)[2])}</strong><span>${L(work(p)[3])}</span></div>`;
  function nextProject(p) {
    return `<section class="next"><a href="${home}#cases">← ${t("Все проекты", "All projects")}</a>
    <a class="onward" href="${link(p.id)}"><div><small>${t("Следующий проект", "Next project")} · ${company(p)}</small><h2>${L(work(p)[0])} ↗</h2></div>${cover(p)}</a></section>`;
  }
  function feature(p) {
    const screens = {
      bcs: [
        ["bcs-n-main", "Ребалансировка", "Rebalancing"],
        ["bcs-n-health", "Портфель", "Portfolio"],
        ["bcs-n-send", "Отправка", "Delivery"],
      ],
      gazprombank: [
        ["gpb-summary", "Сводка", "Summary"],
        ["gpb-ownership", "Владельцы", "Ownership"],
        ["gpb-eventmgr", "События", "Events"],
      ],
      linea: [
        ["ln-s-viewer", "Чертёж", "Drawing"],
        ["ln-s-onclick", "Замечание", "Comment"],
        ["ln-s-compare", "Версии", "Versions"],
      ],
    }[p.id];
    const captions = {
      bcs: [
        t("В конструкторе для 1 500+ советников можно проверить рекомендации и изменить состав портфеля до отправки.", "Over 1,500 advisors can review recommendations and adjust a portfolio before sending a proposal."),
        t("Советник видит оба портфеля рядом и может объяснить клиенту, что изменит каждая сделка.", "Advisors compare both portfolios side by side to explain what each trade changes for the client."),
        t("ИИ готовит черновик письма с учётом того, как советник обращается к клиенту и что они уже обсудили.", "The assistant drafts an email based on tone and whether the client has already seen the proposal."),
      ],
      gazprombank: [
        t("В сводке аналитик видит ключевые показатели компании и решает, что проверить подробнее.", "The summary helps analysts review key company figures and decide where to look closer."),
        t("Схема показывает, кому принадлежит компания и как связаны её владельцы.", "The ownership chart shows who owns the company and how the owners are connected."),
        t("В менеджере событий аналитик выбирает, о каких изменениях в компании получать уведомления.", "Analysts subscribe to the company events they want to track in Event Manager."),
      ],
      linea: [
        L(work(p)[1]),
        t("Проверяющий ставит отметку на плане и сразу описывает замечание в открывшейся карточке.", "A reviewer marks a spot on the plan and adds a comment in the card that opens there."),
        t("При повторной проверке проектировщик сравнивает две версии одного чертежа.", "When reviewing a revision, the engineer compares two versions of the same drawing."),
      ],
    }[p.id];
    const path = screens
      ? "images/" + screens[0][0] + ".webp"
      : "images/editorial-" + p.id + ".webp";
    const [width, height] = sizes[path];
    return `<article class="feature" id="${p.id}">
    <div class="feature-link">
    <div class="summary"><small>${company(p)} · ${L(p.card.years)}</small>
    <h2>${L(work(p)[0])}</h2>${screens ? `<p class="screen-copy" aria-live="polite" aria-atomic="true">${join(captions,(text,j)=>`<span aria-hidden="${j!==0}">${text}</span>`)}</p>` : `<p>${L(work(p)[1])}</p>`}
    ${metric(p)}<small>${info(p, 0)} · ${L(p.card.status)}</small>
    <div class="project-actions"><a class="button case-link" href="${link(p.id)}">${t("Открыть кейс", "View case")} ↗</a>
    <a class="button prototype" href="${p.case.demo}">${t("Прототип", "Prototype")} ↗</a></div></div>
    <div class="stage ${screens ? "device" : ""}" style="--ratio:${width}/${height}"><img class="cover" width="${width}" height="${height}" src="${path}" alt="${screens ? L(screens[0].slice(1)) : L(work(p)[0])}" ${p.id === "bcs" ? 'fetchpriority="high"' : 'loading="lazy"'}></div></div>
    ${screens ? `<div class="views" hidden role="group" aria-label="${company(p)}">${join(screens, ([key, r, e], j) => `<button data-screen="images/${key}.webp" aria-pressed="${j === 0}">${t(r, e)}</button>`)}</div>` : ""}</article>`;
  }
  function figure([url, label, points], note = "") {
    const src = url.split("?")[0],
      [width, height] = sizes[src] || [0, 0],
      cap = L(label),
      detail = points?.[0]?.t ? L(points[0].t) : note;
    return `<figure><a class="zoom" href="${src}" aria-label="${esc(t("Увеличить", "Enlarge") + " · " + cap)}"><img loading="lazy" src="${src}" ${width ? `width="${width}" height="${height}"` : ""} alt="${esc(cap)}"></a><figcaption>${detail || cap}</figcaption></figure>`;
  }
  function demo(i) {
    let html = extra.demos[i].trim();
    if (en)
      html = html
        .replace(
          /data-i18n="(\w+)">([^<]*)/g,
          (m, k, txt) => ">" + (w.EN[k] || txt),
        )
        .replaceAll("Предыдущий шаг", "Previous step")
        .replaceAll("Следующий шаг", "Next step")
        .replaceAll("Шаг ", "Step ")
        .replaceAll("Анимированное демо приложения", "Animated app demo");
    return `<article>${html}<h3>${i ? "PDFShrink" : t("Дневник силача", "The Strongman’s Diary")}</h3><p>${i ? t("Сжатие PDF и изображений на Mac. Размер виден до запуска, документы остаются на устройстве.", "Compress PDFs and images locally on a Mac. Preview the file size before processing.") : t("Дневник подбирает программу тренировок и пересчитывает нагрузку по выполненным подходам. Данные хранятся на телефоне.", "A training diary that adjusts the program to completed sets and keeps workout data on the phone.")}</p>${i ? `<a download href="downloads/PDFShrink-macOS.zip">${t("Скачать для Mac", "Download for Mac")} ↓</a> · Apple Silicon · ZIP` : `<a href="${root}The-Strongman-s-Diary/">${t("Открыть приложение", "Open app")} ↗</a>`}</article>`;
  }
  const intro = t(
    "Проектирую финтех-сервисы и рабочие инструменты для сложных задач. В BCS Fintech руковожу командой дизайна.",
    "I design financial products and tools for complex workflows. I lead the design team at BCS Fintech.",
  );
  page(
    "index",
    name + " — Lead Product Designer",
    intro,
    `
<section class="hero">
<div class="available">${t("Открыт к предложениям", "Open to opportunities")}</div>
<h1><span class="portrait"><img width="940" height="885" fetchpriority="high" src="photo-hero.webp" alt=""></span>${name.replace(" ", "<br>")}<span class="role">Lead Product Designer</span></h1>
<p>${t("Проектирую Fintech и B2B-продукты, в которых сложные данные и процессы становятся понятными для людей.", "I design fintech and B2B products that make complex data and processes easier for people to understand.")}</p>
<div class="actions"><a class="button" href="#cases">${t("Смотреть проекты", "View work")} ↓</a>${cv}</div></section>
<section id="cases" class="showcase" aria-label="${t("Избранные проекты", "Selected work")}">
${join(P.slice(0, 3), feature)}</section>
<section class="showcase more"><h2>${t("Другие проекты", "More work")}</h2>${join(P.slice(3), feature)}</section>
<section id="exp"><h2>${t("Опыт", "Experience")}</h2><div>${join(
      [
        [
          "2024 — " + t("сейчас", "present"),
          "BCS Fintech",
          t(
            "Нанял и ввёл в работу двух дизайнеров. Вместе с продуктовой командой внедрял ANT параллельно с выпуском функций. Защищал стратегические инициативы перед главным акционером.",
            "I hired and onboarded two designers, partnered with product teams on the ANT rollout during feature delivery and presented strategic initiatives to the principal shareholder.",
          ),
        ],
        [
          "2022 — 2024",
          company(P[1]),
          t(
            "В команде из трёх дизайнеров отвечал за кредитный анализ, мониторинг и экспертизы. От интервью с сотрудниками довёл «Менеджер событий» до выпуска.",
            "As one of three designers, I owned credit analysis, monitoring and reviews. I took Event Manager from staff interviews through launch.",
          ),
        ],
        [
          "2020 — 2022",
          "Talan",
          t(
            "Запускал инвестиционную платформу с нуля. Наблюдал за работой проектировщиков, проверял прототипы Linea и проводил дизайн-ревью с разработчиками.",
            "I helped launch an investment platform, observed engineers at work, tested Linea prototypes and reviewed implementation with developers.",
          ),
        ],
      ],
      ([date, co, d], i) =>
        `<article><span class="years">${date}</span><div><h3>${co}</h3><small>${info(P[i === 2 ? 3 : i], 0)}</small></div><p>${d}</p></article>`,
    )}</div></section>
<section id="vibe"><h2>${t("AI и прототипирование", "AI & prototyping")}</h2><p>${t("Два собственных продукта. Я придумал сценарии и собрал работающие приложения с помощью ИИ.", "Two personal projects. I designed the workflows and built working apps with AI assistance.")}</p><div class="pair">${demo(0)}${demo(1)}</div></section>
<section id="labs"><h2>${t("Концепты и 3D", "Concepts & 3D")}</h2><div class="grid">${join(
      w.EXPS,
      (e, i) => `
<button class="concept" aria-haspopup="dialog" aria-controls="concept-${i}"><img loading="lazy" src="images/exp-${i === 2 ? 4 : i + 1}.webp" alt="">${t(e.tRu, e.tEn)} ↗</button>
<dialog class="concept-modal" id="concept-${i}" aria-labelledby="title-${i}">
<div class="modal-bar"><h3 id="title-${i}">${t(e.tRu, e.tEn)}</h3><button autofocus aria-label="${t("Закрыть", "Close")}">×</button></div>
<div class="modal-body"><p>${t(e.dRu, e.dEn)}</p>${join(e.shots, ([src, r, u]) => figure([src, [r, u]]))}</div></dialog>`,
    )}</div></section>
<section id="recs"><h2>${t("Отзывы коллег", "Colleague references")}</h2><div class="pair">${join(
      ["rd", "ra"],
      (k) => {
        let val = (s) => (en ? w.EN : extra)[k + "_" + s],
          b = val("b"),
          end = b.indexOf("</p>") + 4;
        return `<article><h3>${val("n")}</h3><small>${val("r")} · ${val("d")}</small><blockquote>${b.slice(0, end)}<details><summary>${t("Полный отзыв", "Full reference")}</summary>${b.slice(end)}</details></blockquote></article>`;
      },
    )}</div></section>`,
  );

  for (let [i, p] of P.entries()) {
    const [title, desc, , , problem, chapters] = work(p),
      c = p.case,
      v = c.v2,
      figs = c.stages ? c.stages.flatMap((s) => s.figs) : c.figs,
      next = P[(i + 1) % P.length];
    const impact = v.impact.slice(1, 3),
      mine = v.mine.slice();
    if (i === 0) impact.push(v.impact[3]);
    if (i === 3)
      impact.splice(
        0,
        2,
        [
          ["14 → 5 мин", "14 → 5 min"],
          ["От входа до заявки", "From sign-in to application"],
        ],
        [
          ["Web + mobile", "Web + mobile"],
          ["Общая библиотека компонентов", "Shared component library"],
        ],
      );
    const lessons = [
      [
        "В следующий раз я бы измерял каждый этап конструктора с первого месяца. В начале нам не хватало данных, чтобы понять, какой шаг замедляет советника.",
        "I would instrument each step of the builder from day one. Early on, we lacked the data to identify which steps slowed advisors down.",
      ],
      [
        "Теперь я начинаю проектирование рабочих систем с карты статусов и исключений. Она показывает, кому и когда нужна информация.",
        "I now start with a map of statuses and exceptions to identify who needs each update and when.",
      ],
      [
        "При повторной проверке особенно важны значения по умолчанию. Каждое лишнее поле приходится заполнять для каждого замечания.",
        "Defaults matter on repeated reviews. Every unnecessary field adds work to every issue.",
      ],
      [
        "Критерии отбора функций для первой версии стоит согласовать до начала разработки. Во время запуска нам приходилось пересматривать их на ходу.",
        "I would agree on release criteria before development. During this launch we kept revisiting scope as we went.",
      ],
      [
        "Выбор квартиры занимает несколько визитов. Поэтому я сначала проработал сохранение расчётов, папок и избранного между сессиями.",
        "Choosing a home takes several visits. I started by designing how folders, saved properties and estimates persist across sessions.",
      ],
      [
        "Я начал с ожидания, ошибок и подтверждений. Пока идёт проверка карты или подключается специалист, человеку важно понимать, что происходит.",
        "I started with waiting, error and confirmation states. People need to know what is happening while a card is verified or a practitioner joins.",
      ],
    ];
    if (i === 2)
      mine[0] = [
        "Собирал требования заказчика.",
        "I gathered requirements from the client.",
      ];
    if (i === 2) mine.splice(1, 3,
 ["Спроектировал прототип, 12 веб-экранов и 5 мобильных экранов.","I designed the prototype, 12 web screens and 5 mobile screens."],
 ["Проверял прототип с пользователями и проводил дизайн-ревью вместе с разработчиками.","I tested the prototype with users and reviewed implementation with developers."]);
    if (i === 1)
      mine[0] = [
        "С нуля спроектировал мониторинг, кредитный анализ и экспертизы.",
        "I designed the monitoring, credit analysis and specialist review modules from scratch.",
      ];
    if (!i)
      mine.splice(
        0,
        mine.length,
        [
          "Отвечал за конструктор предложений, ребалансировку и мобильные сценарии.",
          "I led design for the proposal builder, rebalancing and mobile workflows.",
        ],
        [
          "Разработал единые правила для ошибок и уведомлений.",
          "I defined common patterns for errors and notifications.",
        ],
      );
    const leadership = !i
      ? `<section id="team" class="leadership split"><h2>${t("Первая команда дизайна в BCS Fintech", "Building the first design team at BCS Fintech")}</h2><div>
 <p>${t("Я нанял двух дизайнеров, помог им войти в проект и наладил совместную работу с департаментом продуктового развития. Стратегические инициативы защищал перед главным акционером.", "I hired and onboarded two designers, set up collaboration with product development and presented strategic initiatives to the principal shareholder.")}</p>
 <p>${t("Мы переходили на компоненты ANT, пока команда выпускала новые функции. Чтобы не останавливать разработку, часть экранов ещё квартал работала на прежних компонентах.", "We rolled out ANT while the team continued shipping features. To keep delivery moving, we left some screens on the previous components for another quarter.")}</p></div></section>`
      : "";
    if (i === 1)
      impact[0] = [
        ["Сразу", "Instant"],
        [
          "Доставка важных уведомлений раньше занимала до двух дней.",
          "Critical alerts previously took up to two days to arrive.",
        ],
      ];
    if (i === 2)
      impact[1] = [
        ["15 человек", "15 people"],
        [
          "5 проверяющих и 10 исполнителей на момент запуска в 2022 году",
          "5 reviewers and 10 assignees at launch in 2022",
        ],
      ];
    const questions = {
      bcs: [
        ["Свободная форма или пошаговая сборка?", "Free-form or guided entry?"],
        [
          "Сколько контроля оставить советнику?",
          "How much control should advisors retain?",
        ],
        null,
        ["Какие задачи перенести на телефон?", "Which tasks belong on mobile?"],
      ],
      gazprombank: [
        ["Все статусы или только ключевые?", "Which statuses matter?"],
        ["Где заканчивается автоматизация?", "Which checks need a specialist?"],
        [
          "Перенести процесс или изменить его?",
          "Replicate the workflow or redesign it?",
        ],
      ],
      linea: [
        ["Где фиксировать замечание?", "Where should comments live?"],
        ["Как передавать исправления?", "How should revisions be shared?"],
        [
          "Где хранить документы и обсуждения?",
          "Where should documents and discussions live?",
        ],
      ],
      talan: [
        ["Что проверять на прототипе?", "What should the prototype test?"],
        ["Достаточно ли одной цифры?", "Is a single figure enough?"],
        ["Что включить в первый релиз?", "What belongs in the first release?"],
      ],
      mortgage: [
        ["Какие детали показывать сразу?", "What should buyers see first?"],
        [
          "Как часто обновлять статусы?",
          "How often should availability refresh?",
        ],
        ["Как организовать навигацию?", "How should buyers navigate?"],
      ],
      mentalhealth: [
        ["Что оставить в фильтре?", "What belongs in the filter?"],
        ["Какие данные нужны при входе?", "What is needed to sign in?"],
        null,
        ["Сколько данных хранить в профиле?", "What belongs in the profile?"],
      ],
    };

    // Keep every original board accessible, with the key decision visible first.
    function scene(art, j) {
      const shot = (key, ru, en) => figure(["images/" + key + ".webp", [ru, en]]);
      const gallery = (items) => items.length ? `<details class="gallery"><summary><span>${t("Ещё экраны", "More screens")} (${items.length})</span><span>${t("Свернуть", "Show less")}</span></summary><div class="pair">${join(items, a => figure(a))}</div></details>` : "";
      const [first, second, ...rest] = art;
      if (p.id === "bcs" && j === 1) {
        const labels = [t("До", "Before"), t("После", "After")];
        return `<div class="revision">
          <div class="revision-buttons" hidden role="group" aria-label="${t("Версия конструктора", "Builder version")}">${join(labels, (label, k) => `<button aria-pressed="${k === 1}">${label}</button>`)}</div>
          <div class="revision-frames">${join(c.ba, (src, k) => figure([src, k ? ["После · сравнение портфелей при ребалансировке", "After · comparing holdings during rebalancing"] : ["До · исходный сценарий ребалансировки", "Before · original rebalancing workflow"]]))}</div>
        </div>${figure(first)}${gallery(art.slice(1))}`;
      }
      if (p.id === "gazprombank" && j === 0)
        return `<div class="credit-path">${figure(first)}${figure(second)}</div>${gallery(rest)}`;
      if (p.id === "linea" && j === 0)
        return `<div class="drawing-review">${shot("ln-plan","Отметки на плане", "Markers on the plan")}${figure(second)}</div>${gallery([first,...rest])}`;
      if (p.id === "talan" && j === 1)
        return `<div class="payouts">${shot("talan-s-fin","Баланс и предложения", "Balance and offers")}${shot("talan-s-graph","Выплаты по месяцам", "Monthly payouts")}</div>${gallery(art)}`;
      if (p.id === "mortgage" && j === 0)
        return `<div class="apartment"><div class="listing" tabindex="0" role="region" aria-label="${t("Карточка квартиры", "Apartment listing")}"><img loading="lazy" src="images/app-s-apt.webp" width="375" height="2837" alt="${t("Планировка, цена и условия покупки","Floor plan, price and purchase terms")}"></div></div><p class="scroll-hint">${t("Прокрутите карточку квартиры, чтобы посмотреть условия покупки.", "Scroll the apartment listing to see the purchase terms.")}</p>${gallery(art)}`;
      if (p.id === "mentalhealth" && j === 3)
        return `<div class="consultation">${shot("mh-s-doctors","Выбор врача","Choosing a specialist")}${shot("mh-s-consult","Мои консультации","My consultations")}${shot("mh-s-call","Видеозвонок","Video call")}</div>${gallery(art)}`;
      return figure(first) + gallery(art.slice(1));
    }
    function chapter([indices, r, u, ru, eng, d], j) {
      const choice = v.decisions[d],
        art = indices.map((k) => figs[k]);
      return `<section class="chapter" id="part${j}"><div class="split"><h2><span class="chapter-number" aria-hidden="true">0${j + 1}</span>${t(r, u)}</h2><div><p>${t(ru, eng)}</p>
 ${choice ? `<details><summary>${L(questions[p.id]?.[j] || choice.q)}</summary><p>${L(choice.opts).replace("минимальный набор и дожим после", "минимальный набор с доработкой после запуска").replace("узкие флоу", "отдельные сценарии")}</p></details>` : ""}</div></div>
 ${scene(art,j)}</section>`;
    }
    page(
      p.id,
      L(title) + " — " + company(p) + " · " + name,
      L(desc),
      `<article class="story story-${p.id}">
 <section class="opening"><a href="${home}#cases">← ${t("Все проекты", "All projects")}</a><div class="by">${company(p)} · ${L(p.card.status)}${c.note ? " · " : ""}${c.note ? L(c.note) : ""}</div>
 <h1>${L(title)}</h1><div class="split"><p>${L(desc)}</p>${metric(p)}</div>
 ${cover(p, true)}
 <dl>${join(c.meta, ([k, m], j) => `<div><dt>${i === 3 && j === 2 ? t("Масштаб", "Scope") : L(k)}</dt><dd>${L(m)}</dd></div>`)}</dl>
 <div class="actions"><a class="button" href="${c.demo}">${t("Открыть прототип", "Open prototype")} ↗</a><button class="print">${t("Печать / PDF", "Print / PDF")}</button></div></section>
 <section class="brief split"><div><h2>${t("Задача", "Challenge")}</h2><p>${L(problem)}</p></div><div><h2>${t("Мой вклад", "My role")}</h2><ul>${join(mine, (x) => `<li>${L(x)}</li>`)}</ul></div></section>
 <nav class="contents">${join(chapters, ([_, r, u], j) => `<a href="#part${j}">0${j + 1} · ${t(r, u)} ↓</a>`)}${leadership?`<a href="#team">${t("Команда и процессы","Team and process")} ↓</a>`:""}</nav>
 ${join(chapters, chapter)}${leadership}
 <section class="results"><h2>${i === 5 ? t("Объём проекта", "Design scope") : t("Результаты команды", "Team outcomes")}</h2>
 <div class="grid outcomes">${i === 5 ? "" : metric(p)}${join(impact, ([a, b]) => `<div class="metric"><strong>${L(a)}</strong><span>${L(b)}</span></div>`)}</div><p class="lesson">${L(lessons[i])}</p></section>
 ${nextProject(next)}</article>`,
    );
  }
}
fs.writeFileSync(
  "sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    join(urls, (url) => "<url><loc>" + url + "</loc></url>") +
    "</urlset>",
);
fs.writeFileSync(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + root + "sitemap.xml\n",
);
fs.writeFileSync(
  "case.html",
  '<!doctype html><html lang="ru"><meta charset="utf-8"><title>Проекты</title><script src="route.js" defer></script><a href="index.html#cases">Все проекты</a></html>',
);
fs.writeFileSync(
  "route.js",
  `const id=new URLSearchParams(location.search).get('p')
location.replace(${JSON.stringify(P.map((p) => p.id))}.includes(id)?id+'.html'+location.hash:'index.html#cases')
`,
);
