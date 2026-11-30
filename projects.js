/* ============================================================
   ДАННЫЕ ПРОЕКТОВ. Каждый текст — пара ["русский", "English"].
   КАК ДОБАВИТЬ ПРОЕКТ: скопируйте любой объект из PROJECTS ниже,
   поменяйте id (латиница) и тексты — карточка на главной и
   страница case.html?p=<id> появятся сами. Порядок = порядок в массиве.
   Блок trade (трейд-офы) пустой — секция скрыта, пока не заполните.
   ============================================================ */
window.PROJECTS = [
 {
  "id": "bcs",
  "card": {
   "status": [
    "Реальный проект · экраны — редизайн",
    "Real project · screens are a redesign"
   ],
   "co": "BCS Fintech",
   "years": [
    "2024 — сейчас",
    "2024 — now"
   ],
   "title": [
    "B2E-платформа для 1500+ советников",
    "B2E platform for 1,500+ advisors"
   ],
   "type": [
    "B2E · инвестиции",
    "B2E · investments"
   ],
   "desc": [
    "Задача: ускорить работу 1500+ советников и вывести сервис в мобильный канал, не останавливая продажи. Собрал команду, внедрил дизайн-систему ANT: предложения формируются вдвое быстрее, 80% сценариев на мобильных, доля ребалансировок — с 0 до 15%.",
    "Challenge: speed up 1,500+ advisors and take the service mobile without halting sales. I built the team and shipped the ANT design system: proposals are formed 2× faster, 80% of scenarios are mobile, rebalancing share went from 0 to 15%."
   ],
   "stats": [
    [
     [
      "×2",
      "×2"
     ],
     [
      "скорость предложений",
      "proposal speed"
     ]
    ],
    [
     [
      "0→15%",
      "0→15%"
     ],
     [
      "ребалансировок",
      "rebalancing"
     ]
    ],
    [
     [
      "34% → 61%",
      "34% → 61%"
     ],
     [
      "CSI платформы",
      "platform CSI"
     ]
    ]
   ],
   "tags": [
    [
     "B2E",
     "B2E"
    ],
    [
     "Инвестиции",
     "Investments"
    ],
    [
     "Дизайн-система",
     "Design system"
    ],
    [
     "Менеджмент",
     "Management"
    ]
   ],
   "img": "images/bcs-card.webp?v=1794427259"
  },
  "case": {
   "min": [
    "· 5 мин",
    "· 5 min"
   ],
   "title": [
    [
     "Платформа для",
     "A platform for"
    ],
    [
     "1500+ финансовых",
     "1,500+ financial"
    ],
    [
     "советников.",
     "advisors."
    ]
   ],
   "lead": [
    "B2E-сервис в сфере инвестиций: время формирования инвест-предложения сократили в два раза, а 80% сценариев адаптировали под мобильные.",
    "A B2E investment service: proposal creation time halved, 80% of scenarios adapted for mobile."
   ],
   "meta": [
    [
     [
      "Роль",
      "Role"
     ],
     [
      "Lead Product Designer",
      "Lead Product Designer"
     ]
    ],
    [
     [
      "Период",
      "Period"
     ],
     [
      "09.2024 — сейчас",
      "09.2024 — now"
     ]
    ],
    [
     [
      "Команда",
      "Team"
     ],
     [
      "2 дизайнера под моим руководством",
      "2 designers under my lead"
     ]
    ],
    [
     [
      "Индустрия",
      "Industry"
     ],
     [
      "Финтех · B2E · инвестиции",
      "Fintech · B2E · investments"
     ]
    ]
   ],
   "anim": "bcs",
   "demo": "bcs-demo/index.html",
   "note": ["Материалы адаптированы с учётом NDA.", "The materials are adapted in line with an NDA."],
   "v2": {
    "impact": [
     [
      [
       "46 → 21 мин",
       "46 → 21 min"
      ],
      [
       "на сборку инвест-предложения: рутина сократилась вдвое",
       "to build an investment proposal: the routine was cut in half"
      ]
     ],
     [
      [
       "3 → 1 день",
       "3 → 1 day"
      ],
      [
       "на онбординг нового советника",
       "to onboard a new advisor"
      ]
     ],
     [
      [
       "CSI 34% → 61%",
       "CSI 34% → 61%"
      ],
      [
       "удовлетворённость советников платформой",
       "advisor satisfaction with the platform"
      ]
     ],
     [
      [
       "0 → 15%",
       "0 → 15%"
      ],
      [
       "доля ребалансировок портфелей: новая функция стала регулярной",
       "share of portfolio rebalancing: a new feature became routine"
      ]
     ]
    ],
    "problem": [
     [
      "Советник собирал инвест-предложение вручную из десятков полей: в среднем 46 минут на одного клиента. Через платформу проходит до 70% продаж компании, поэтому каждая минута рутины умножалась на 1500+ человек.",
      "An advisor built an investment proposal by hand from dozens of fields: 46 minutes per client on average. Up to 70% of the company’s sales go through the platform, so every minute of routine was multiplied by 1,500+ people."
     ],
     [
      "Сервис почти не работал на мобильных, а типовые сценарии замедляла разрозненность интерфейсов: единой дизайн-системы не было.",
      "The service barely worked on mobile, and typical flows were slowed down by an inconsistent interface: there was no single design system."
     ]
    ],
    "goals": [
     [
      [
       "Скорость: сократить время сборки предложения. Метрика — минуты на одного клиента (было 46).",
       "Speed: shorten proposal building time. Metric — minutes per client (was 46)."
      ]
     ],
     [
      [
       "Мобильный канал: перенести основные сценарии на телефон. Метрика — доля адаптированных сценариев.",
       "Mobile channel: move the main flows to the phone. Metric — share of adapted flows."
      ]
     ],
     [
      [
       "Единая система: дизайн-система ANT и общие правила ошибок и уведомлений. Метрика — миграция на новые компоненты.",
       "One system: the ANT design system and shared rules for errors and notifications. Metric — migration to new components."
      ]
     ],
     [
      [
       "Новая функция: ребалансировка портфеля. Метрика — доля использования советниками.",
       "A new feature: portfolio rebalancing. Metric — advisor adoption share."
      ]
     ]
    ],
    "mine": [
     [
      "Вёл ключевые потоки: конструктор предложений, ребалансировка, мобильная версия.",
      "Led the key flows: the proposal builder, rebalancing and the mobile version."
     ],
     [
      "Исследовал ребалансировку портфеля и довёл её долю использования с 0 до 15%.",
      "Researched portfolio rebalancing and grew its share from 0 to 15%."
     ],
     [
      "Разработал единую систему ошибок и уведомлений.",
      "Designed a unified system of errors and notifications."
     ],
     [
      "Защищал стратегические инициативы перед главным акционером.",
      "Defended strategic initiatives before the main shareholder."
     ]
    ],
    "team": [
     [
      "Нанял и онбордил двух дизайнеров: первую дизайн-команду продукта.",
      "Hired and onboarded two designers: the product’s first design team."
     ],
     [
      "Выстроил совместную работу с департаментом продуктового развития.",
      "Set up joint work with the product development department."
     ],
     [
      "Внедрение ДС ANT и миграция на новые компоненты шли параллельно с разработкой функций.",
      "The ANT design system rollout and component migration ran alongside feature work."
     ]
    ],
    "decisions": [
     {
      "q": [
       "Как помочь советнику собрать предложение быстрее?",
       "How do we help an advisor build a proposal faster?"
      ],
      "opts": [
       "Оставить ручную сборку, ускорив поля · готовые рекомендации, советник только подтверждает · рекомендации с прозрачностью и ручной правкой",
       "Keep manual building, just speed up the fields · ready recommendations, the advisor only confirms · recommendations with transparency and manual edits"
      ],
      "pick": [
       "Рекомендации с прозрачностью: видны источники каждой рекомендации, логика подбора и полная ручная корректировка.",
       "Recommendations with transparency: sources of each recommendation, the selection logic and full manual editing are visible."
      ],
      "why": [
       "Первая версия (просто подтвердить) дала на пилоте лишь ×1,3, подробности ниже в «Что не сработало». С прозрачностью метрика дошла до ×2.",
       "The first version (just confirm) gave only ×1.3 in the pilot, details below in “What didn’t work”. With transparency the metric reached ×2."
      ]
     },
     {
      "q": [
       "Свободная форма или последовательный сценарий?",
       "A free-form page or a step-by-step flow?"
      ],
      "opts": [
       "Одна страница со свободным заполнением · последовательный сценарий",
       "One page with free filling · a step-by-step flow"
      ],
      "pick": [
       "Последовательный сценарий: данные клиента подтягиваются из CRM, типовые блоки собираются из компонентов ANT.",
       "A step-by-step flow: client data is pulled from the CRM, typical blocks are assembled from ANT components."
      ],
      "why": [
       "Вместе с первым решением это дало итог 46 → 21 минута на предложение.",
       "Together with the first decision this gave 46 → 21 minutes per proposal."
      ]
     },
     {
      "q": [
       "Нужен ли полный паритет десктопа и мобильного?",
       "Do desktop and mobile need full parity?"
      ],
      "opts": [
       "Перенести всё · перенести основные сценарии",
       "Move everything · move the main flows"
      ],
      "pick": [
       "Основные сценарии: 80% адаптировали под телефон, сложные аудиты оставили на десктопе.",
       "The main flows: 80% were adapted for the phone, complex audits stayed on desktop."
      ],
      "why": [
       "Полный паритет не укладывался в сроки. Цена решения: часть аудитов на телефоне недоступна.",
       "Full parity did not fit the deadlines. The price of this choice: some audits are unavailable on the phone."
      ]
     }
    ]
   },
   "ba": [
    "images/bcs-before.webp",
    "images/bcs-n-main.webp?v=1794427259"
   ],
   "baCap": [
    "Ребалансировка: было и стало",
    "Rebalancing: before and after"
   ],
   "ctx": [
    [
     "BCS — одна из крупнейших инвестиционных компаний России по объёму активов, росту и числу активных клиентов.",
     "BCS is one of Russia’s largest investment companies by assets, growth and active clients."
    ],
    [
     "Ключевой инструмент продаж — B2E-платформа с функцией аудита. Ей пользуются 1500+ финансовых советников, обеспечивающих до 70% продаж компании.",
     "The key sales tool is a B2E platform with an audit function, used by 1,500+ advisors who drive up to 70% of company sales."
    ]
   ],
   "task": [
    [
     "Советники тратили слишком много времени на формирование инвест-предложения",
     "Advisors spent too long building investment proposals"
    ],
    [
     "Сервис почти не работал на мобильных — гибкость работы советников ограничена",
     "The service barely worked on mobile — limiting advisors’ flexibility"
    ],
    [
     "Отсутствие единой дизайн-системы замедляло типовые сценарии",
     "No unified design system slowed down typical scenarios"
    ],
    [
     "Инициативы нужно было формулировать и защищать перед главным акционером",
     "Initiatives had to be formulated and defended before the main shareholder"
    ]
   ],
   "role": [
    [
     "Нанял и онбордил двух дизайнеров — первую дизайн-команду продукта",
     "Hired and onboarded two designers — the product’s first design team"
    ],
    [
     "Организовал совместную работу с департаментом продуктового развития",
     "Set up joint work with the product development department"
    ],
    [
     "Лично вёл ключевые потоки: конструктор предложений, ребалансировка, мобайл",
     "Personally led key flows: proposal builder, rebalancing, mobile"
    ],
    [
     "Защищал стратегические инициативы перед главным акционером",
     "Defended strategic initiatives before the main shareholder"
    ]
   ],
   "work": [
    [
     "Сократил время формирования инвест-предложения в 2 раза",
     "Halved the time to build an investment proposal"
    ],
    [
     "Внедрил дизайн-систему ANT и обеспечил миграцию на новые компоненты",
     "Shipped the ANT design system and migrated to new components"
    ],
    [
     "Адаптировал 80% сценариев под мобильные устройства",
     "Adapted 80% of scenarios to mobile"
    ],
    [
     "Разработал единую систему ошибок и уведомлений",
     "Designed a unified error & notification system"
    ],
    [
     "Исследовал ребалансировку портфеля и поднял долю ребалансировок с 0 до 15%",
     "Researched rebalancing and raised its share from 0 to 15%"
    ]
   ],
   "solution": [
    "Конструктор инвест-предложения стал центральным решением кейса. Исходная точка: советник собирал предложение вручную из десятков полей — в среднем 46 минут на одного клиента. Первая гипотеза — готовые рекомендации: система предлагает портфель на основе профиля клиента, советник только подтверждает. Пилот дал лишь ×1,3 к скорости: интервью показали, что автоподбор воспринимался как чёрный ящик, и советники его не доверяли. Тогда добавили прозрачность — видимые источники каждой рекомендации, пояснение логики подбора и полную ручную корректировку. После этого метрика дошла до ×2. Второй шаг — линеаризация процесса: вместо свободной формы последовательный сценарий с автоподтяжкой данных клиента из CRM, типовые блоки собирались из компонентов ANT. Мобильная адаптация шла отдельным потоком: 80% сценариев перевели на мобильные, сложные аудиты сознательно оставили на десктопе — полный паритет сорвал бы сроки. Ключевые решения защищали перед акционером замерами: 46 → 21 минута на предложение, 3 дня → 1 день онбординг нового советника, CSI платформы 34% → 61%.",
    "The proposal builder became the case’s centerpiece. Starting point: an advisor assembled each proposal manually from dozens of fields — 46 minutes per client on average. First hypothesis — ready-made recommendations: the system suggests a portfolio based on the client’s profile, the advisor just confirms. The pilot only reached ×1.3: interviews showed the auto-picking was seen as a black box advisors didn’t trust. So we added transparency — visible sources for every recommendation, an explanation of the selection logic and full manual adjustment. That took the metric to ×2. Next, we linearized the flow: instead of a free-form, a step-by-step scenario with client data auto-pulled from the CRM, typical blocks assembled from ANT components. Mobile adaptation ran as a separate track: 80% of scenarios went mobile, complex audits stayed on desktop — full parity would have broken deadlines. Every decision was defended before the shareholder with measurements: 46 → 21 minutes per proposal, 3 days → 1 day to onboard a new advisor, platform CSI 34% → 61%."
   ],
   "figs": [
    [
     "images/bcs-n-health.webp?v=1794427259",
     [
      "Здоровье части портфеля: модальное окно",
      "Portfolio health: modal"
     ],
     [
      {
       "x": 27,
       "y": 15,
       "t": [
        "Баллы здоровья до и после: советник сразу видит, чем предложение лучше текущего портфеля.",
        "Health score before and after: the advisor sees at once how the proposal beats the current portfolio."
       ]
      },
      {
       "x": 50,
       "y": 38,
       "t": [
        "Соответствие классам потребностей: текущий и предлагаемый портфель рядом, с ответом клиента в анкете.",
        "Fit to need classes: the current and proposed portfolios side by side, with the client’s questionnaire answer."
       ]
      },
      {
       "x": 60,
       "y": 56,
       "t": [
        "Рекомендация по каждой позиции — продать, купить или держать — с суммой изменения.",
        "A recommendation for each position — sell, buy or hold — with the change amount."
       ]
      }
     ]
    ],
    [
     "images/bcs-n-send.webp?v=1794427259",
     [
      "Отправка предложения",
      "Sending a proposal"
     ],
     [
      {
       "x": 23,
       "y": 40,
       "t": [
        "ИИ-помощник собирает текст письма по параметрам: на «вы» или «ты», обсуждалось ли предложение с клиентом.",
        "The AI assistant drafts the email from parameters: formal or informal address, whether the proposal was discussed with the client."
       ]
      },
      {
       "x": 72,
       "y": 24,
       "t": [
        "Презентации и вложения собираются в одном месте и уходят вместе с письмом.",
        "Presentations and attachments are gathered in one place and sent with the email."
       ]
      },
      {
       "x": 72,
       "y": 51,
       "t": [
        "Письмо редактируется тут же: клиенту уходит готовое персональное предложение.",
        "The email is edited right there: the client receives a ready personal proposal."
       ]
      }
     ]
    ],
    [
     "images/bcs-n-list.webp?v=1794427259",
     [
      "Список предложений и сделок",
      "List of proposals and deals"
     ],
     [
      {
       "x": 30,
       "y": 31,
       "t": [
        "Фильтр по статусам предложений: от черновика до реализованного.",
        "A filter by proposal status: from draft to completed."
       ]
      },
      {
       "x": 26,
       "y": 22,
       "t": [
        "Карточки-метрики открывают подробности в дровере, не уводя со страницы клиента.",
        "Metric cards open the details in a drawer without leaving the client page."
       ]
      },
      {
       "x": 60,
       "y": 42,
       "t": [
        "Предложение раскрывается до инструментов: статус и план/факт видны по каждой позиции.",
        "A proposal expands to instruments: status and plan/fact are visible for every position."
       ]
      }
     ]
    ],
    [
     "images/bcs-n-conv.webp?v=1794427259",
     [
      "Конверсия в сделку: дровер с динамикой и рекомендацией",
      "Conversion to deal: drawer with dynamics and recommendation"
     ]
    ],
    [
     "images/bcs-n-plus.webp?v=1794427259",
     [
      "Закрыл в плюс: итоги, прибыльные инструменты и срок удержания",
      "Closed in profit: totals, profitable instruments and holding period"
     ]
    ],
    [
     "images/bcs-n-minus.webp?v=1794427259",
     [
      "Закрыл в минус: убытки и причины",
      "Closed in loss: losses and causes"
     ]
    ],
    [
     "images/bcs-n-mobile.webp?v=1794427259",
     [
      "Мобильная версия: ребалансировка, здоровье портфеля, отправка, список и дровер как bottom sheet",
      "Mobile version: rebalancing, portfolio health, sending, list and drawer as bottom sheet"
     ]
    ],
    [
     "images/bcs-research-1.webp",
     [
      "Исследование: проблема, цель и база гипотез",
      "Research: problem, goal and hypothesis base"
     ]
    ],
    [
     "images/bcs-research-2.webp",
     [
      "Исследование: разбор интервью по респондентам",
      "Research: interview analysis by respondent"
     ]
    ],
    [
     "images/bcs-cjm.webp",
     [
      "CJM: исследование процесса ребалансировки",
      "CJM: rebalancing process research"
     ]
    ]
   ],
   "results": [
    [
     [
      "×2",
      "×2"
     ],
     [
      "скорость формирования инвест-предложения",
      "investment proposal speed"
     ]
    ],
    [
     [
      "34% → 61%",
      "34% → 61%"
     ],
     [
      "CSI платформы у советников",
      "advisor platform CSI"
     ]
    ],
    [
     [
      "0→15%",
      "0→15%"
     ],
     [
      "доля ребалансировок портфеля",
      "portfolio rebalancing share"
     ]
    ]
   ],
   "wb": [
    [
     [
      "46 мин",
      "46 min"
     ],
     [
      "21 мин",
      "21 min"
     ],
     [
      "формирование инвест-предложения",
      "building an investment proposal"
     ]
    ],
    [
     [
      "3 дня",
      "3 days"
     ],
     [
      "1 день",
      "1 day"
     ],
     [
      "онбординг нового советника",
      "onboarding a new advisor"
     ]
    ],
    [
     [
      "CSI 34%",
      "CSI 34%"
     ],
     [
      "CSI 61%",
      "CSI 61%"
     ],
     [
      "удовлетворённость советников платформой",
      "advisor satisfaction with the platform"
     ]
    ]
   ],
   "fail": [
    [
     "Первая версия готовых рекомендаций дала лишь ×1,3 вместо ×2: советники не доверяли автоподбору. Добавили видимые источники и ручную корректировку — после этого метрика выросла до ×2.",
     "The first version of ready-made recommendations gave only ×1.3 instead of ×2: advisors didn’t trust the auto-picks. We added visible sources and manual adjustment — the metric then reached ×2."
    ]
   ],
   "learn": [
    "Если бы начинал заново, с первого месяца завёл бы метрики каждого этапа конструктора: первые итерации оптимизировали по ощущениям, а не по данным. Следующий шаг продукта — персональные шаблоны предложений под сегменты советников.",
    "If I started over, I’d set up per-step metrics for the builder from month one: the first iterations were tuned by feel, not by data. The product’s next step is proposal templates personalized by advisor segment."
   ],
   "trade": [
    [
     "Скорость внедрения vs глубина: миграцию на ANT вели параллельно с фичами — часть экранов жила на старых компонентах ещё квартал",
     "Rollout speed vs depth: the ANT migration ran alongside feature work — some screens kept old components for another quarter"
    ]
   ]
  }
 },
 {
  "id": "gazprombank",
  "card": {
   "status": ["Выпущено", "Shipped"],
   "co": [
    "Газпромбанк",
    "Gazprombank"
   ],
   "years": [
    "2022 — 2024",
    "2022 — 2024"
   ],
   "title": [
    "Кредитная платформа банка из топ-3",
    "Credit platform of a top-3 bank"
   ],
   "type": [
    "B2B · кредитные процессы",
    "B2B · credit processes"
   ],
   "desc": [
    "Задача: убрать ручные согласования из кредитных процессов. Спроектировал с нуля (0 → 1) модули мониторинга, кредитного анализа и экспертиз залоговой службы и довёл их до релиза, добавил уведомления о критических сценариях.",
    "Challenge: remove manual coordination from credit processes. I designed the credit monitoring, credit analysis and collateral expertise modules from scratch (0 → 1), took them to release and added notifications for critical scenarios."
   ],
   "stats": [
    [
     [
      "0→1",
      "0→1"
     ],
     [
      "модуль мониторинга",
      "monitoring module"
     ]
    ],
    [
     [
      "0→1",
      "0→1"
     ],
     [
      "кредитный анализ",
      "credit analysis"
     ]
    ],
    [
     [
      "0→1",
      "0→1"
     ],
     [
      "модуль экспертиз",
      "expertise module"
     ]
    ]
   ],
   "tags": [
    [
     "Банкинг",
     "Banking"
    ],
    [
     "B2B",
     "B2B"
    ],
    [
     "Процессы",
     "Processes"
    ],
    [
     "Дизайн-система",
     "Design system"
    ]
   ],
   "img": "images/gpb-card.webp?v=1794479368"
  },
  "case": {
   "min": [
    "· 4 мин",
    "· 4 min"
   ],
   "title": [
    [
     "Кредитная",
     "The credit"
    ],
    [
     "платформа банка",
     "platform of"
    ],
    [
     "из топ-3.",
     "a top-3 bank."
    ]
   ],
   "lead": [
    "Спроектировал с нуля (0 → 1) модули мониторинга, кредитного анализа и экспертиз: разобрал узкие места, пересобрал бизнес-логику и довёл модули до релиза — операции стали заметно быстрее.",
    "I designed the monitoring, credit analysis and expertise modules from scratch (0 → 1): mapped the bottlenecks, rebuilt the business logic and shipped the modules — operations became noticeably faster."
   ],
   "meta": [
    [
     [
      "Роль",
      "Role"
     ],
     [
      "Product Designer",
      "Product Designer"
     ]
    ],
    [
     [
      "Период",
      "Period"
     ],
     [
      "12.2022 — 09.2024",
      "12.2022 — 09.2024"
     ]
    ],
    [
     [
      "Команда",
      "Team"
     ],
     [
      "3 дизайнера на всю платформу",
      "3 designers for the whole platform"
     ]
    ],
    [
     [
      "Индустрия",
      "Industry"
     ],
     [
      "Банкинг · B2B · кредитование",
      "Banking · B2B · lending"
     ]
    ]
   ],
   "anim": "gpb",
   "demo": "proto/index.html?case=gpb",
   "note": ["Материалы адаптированы с учётом NDA.", "The materials are adapted in line with an NDA."],
   "v2": {"impact": [[["25 → 6 мин", "25 → 6 min"], ["подготовка выгрузки по мониторингу", "preparing a monitoring export"]], [["до 2 дней → сразу", "up to 2 days → instantly"], ["доставка важных уведомлений адресатам", "delivery of important notifications"]], [["3 → 1 день", "3 → 1 day"], ["подготовка экспертизы по сделке", "preparing a deal expertise"]], [["3 + 1", "3 + 1"], ["модуля, спроектированных с нуля, и «Менеджер событий» выпущены в прод", "modules designed from scratch and the Event Manager shipped to production"]]], "problem": [["Платформа — основной инструмент кредитного процесса банка из топ-3 в России. Узкие места в мониторинге, кредитном анализе и экспертизах залоговой службы тормозили операции: типовые действия занимали слишком много времени.", "The platform is the main tool of the credit process of a top-3 Russian bank. Bottlenecks in monitoring, credit analysis and collateral expertise slowed operations down: typical actions took too long."], ["Важные финансовые уведомления доходили до адресатов медленно.", "Important financial notifications reached recipients slowly."]], "goals": [["Мониторинг: сократить время подготовки выгрузки. Метрика — минуты на выгрузку (было 25).", "Monitoring: shorten export preparation time. Metric — minutes per export (was 25)."], ["Экспертизы: ускорить подготовку по сделке. Метрика — дни (было 3).", "Expertise: speed up deal preparation. Metric — days (was 3)."], ["Уведомления: доставлять важное сразу. Метрика — время доставки (было до 2 дней).", "Notifications: deliver the important at once. Metric — delivery time (was up to 2 days)."], ["Единая система: дизайн-система банка для ускорения макетов и релизов.", "One system: the bank’s design system to speed up mockups and releases."]], "mine": [["Спроектировал с нуля модули мониторинга, кредитного анализа и экспертиз и лично отвечал за них.", "Designed the monitoring, credit analysis and expertise modules from scratch and owned them personally."], ["Самостоятельно провёл аудит процессов и интервью с сотрудниками.", "Ran the process audit and employee interviews on my own."], ["Проектировал «Менеджер событий» от гипотезы до релиза.", "Designed the Event Manager from hypothesis to release."]], "team": [["Один из трёх дизайнеров на всю платформу.", "One of three designers for the whole platform."], ["Участвовал в разработке и внедрении дизайн-системы банка.", "Took part in building and rolling out the bank’s design system."]], "decisions": [{"q": ["Перенести процесс как есть или пересобрать?", "Replicate the process or rebuild it?"], "opts": ["Повторить действующий процесс в новом интерфейсе · пересобрать бизнес-логику и спроектировать модули с нуля", "Replicate the current process in a new interface · rebuild the business logic and design the modules from scratch"], "pick": ["Пересборка с нуля: лишние шаги убраны, статусы прозрачны, коммуникация по сделкам переехала в «Менеджер событий», рутинные шаги автоматизированы.", "Rebuild from scratch: extra steps removed, statuses made transparent, deal communication moved to the Event Manager, routine steps automated."], "why": ["Итог по замерам: выгрузка по мониторингу 25 → 6 минут, подготовка экспертизы 3 → 1 день.", "Measured result: a monitoring export 25 → 6 minutes, expertise preparation 3 → 1 day."]}, {"q": ["Все ли статусы сделки показывать?", "Should every deal status be shown?"], "opts": ["Полная детализация · только значимые статусы", "Full detail · only the meaningful statuses"], "pick": ["Часть промежуточных статусов убрали: ясность важнее детальности.", "Some intermediate statuses were removed: clarity matters more than detail."], "why": ["Цена решения: меньше детальности в истории сделки.", "The price of this choice: less detail in the deal history."]}, {"q": ["Что автоматизировать в экспертизах?", "What to automate in expertise?"], "opts": ["Все экспертизы · только рутинные", "All expertise · only routine cases"], "pick": ["Рутинные экспертизы автоматизировали, крупные сделки оставили на ручной проверке.", "Routine expertise was automated, large deals stayed under manual review."], "why": ["Контроль экспертов над крупными сделками важнее скорости.", "Experts’ control over large deals matters more than speed."]}]},
   "ctx": [
    [
     "Газпромбанк — один из крупнейших банков России, третье место в ЦВЕ по собственному капиталу.",
     "Gazprombank is one of Russia’s largest banks, third in CEE by equity."
    ],
    [
     "В команде из трёх дизайнеров я отвечал за проектирование высоконагруженной корпоративной кредитной платформы — основного инструмента кредитного процесса.",
     "In a team of three designers I owned the design of the high-load corporate credit platform — the core tool of the credit process."
    ]
   ],
   "task": [
    [
     "Узкие места в мониторинге, кредитном анализе и экспертизах тормозили операции",
     "Bottlenecks in monitoring, credit analysis and expertise slowed operations"
    ],
    [
     "Типовые операции занимали слишком много времени",
     "Routine operations took too long"
    ],
    [
     "Важные финансовые уведомления доходили до адресатов медленно",
     "Critical financial notifications reached recipients slowly"
    ]
   ],
   "role": [
    [
     "Один из трёх дизайнеров платформы: лично отвечал за мониторинг, анализ и экспертизы",
     "One of three platform designers: personally owned monitoring, analysis and expertise"
    ],
    [
     "Самостоятельно проводил аудит процессов и интервью с сотрудниками",
     "Ran process audits and employee interviews on my own"
    ],
    [
     "Проектировал модуль «Менеджер событий» от гипотезы до релиза",
     "Designed the “Event Manager” module from hypothesis to release"
    ],
    [
     "Участвовал в разработке и внедрении дизайн-системы банка",
     "Contributed to the bank’s design system"
    ]
   ],
   "work": [
    [
     "Выявил узкие места процессов мониторинга, анализа и экспертиз",
     "Identified bottlenecks in monitoring, analysis and expertise"
    ],
    [
     "Перестроил бизнес-логику и значительно сократил время операций",
     "Rebuilt the business logic and cut operation time significantly"
    ],
    [
     "Выпустил новые модули в прод",
     "Shipped the new modules to prod"
    ],
    [
     "Запустил «Менеджер событий» для быстрой доставки важных уведомлений",
     "Launched “Event Manager” for fast delivery of critical notifications"
    ],
    [
     "Участвовал в разработке и внедрении дизайн-системы",
     "Contributed to the design system development and rollout"
    ]
   ],
   "solution": [
    "Вместо косметики — пересборка логики: лишние шаги убраны, статусы прозрачны, коммуникация по сделкам переехала в «Менеджер событий». Автоматизация рутинных шагов сняла ручной труд.",
    "No cosmetics — a logic rebuild: redundant steps removed, statuses transparent, deal communication moved to “Event Manager”. Automation took manual work off employees."
   ],
   "figs": [
    [
     "images/gpb-home.webp?v=1795616922",
     [
      "главная страница платформы",
      "platform home page"
     ]
    ],
    [
     "images/gpb-list.webp",
     [
      "список кредитных анализов",
      "credit analyses list"
     ]
    ],
    [
     "images/gpb-summary.webp",
     [
      "кредитный анализ: сводная информация",
      "credit analysis: summary"
     ]
    ],
    [
     "images/gpb-general.webp",
     [
      "кредитный анализ: общая информация",
      "credit analysis: general information"
     ]
    ],
    [
     "images/gpb-structure.webp",
     [
      "структура бизнеса и виды деятельности",
      "business structure and activities"
     ]
    ],
    [
     "images/gpb-ownership.webp",
     [
      "схема владения",
      "ownership scheme"
     ]
    ],
    [
     "images/gpb-limit.webp",
     [
      "структура лимита",
      "limit structure"
     ]
    ],
    [
     "images/gpb-eventmgr.webp",
     [
      "менеджер событий: подписки на события",
      "event manager: event subscriptions"
     ]
    ]
   ],
   "results": [
    [
     [
      "→ прод",
      "→ prod"
     ],
     [
      "модули платформы, спроектированные с нуля",
      "platform modules designed from scratch"
     ]
    ],
    [
     [
      "«Менеджер событий»",
      "“Event Manager”"
     ],
     [
      "быстрая доставка уведомлений",
      "fast notification delivery"
     ]
    ],
    [
     [
      "Дизайн-система",
      "Design system"
     ],
     [
      "ускорение макетов и релизов",
      "faster mockups and releases"
     ]
    ]
   ],
   "wb": [
    [
     [
      "25 мин",
      "25 min"
     ],
     [
      "6 мин",
      "6 min"
     ],
     [
      "подготовка выгрузки по мониторингу",
      "preparing a monitoring report"
     ]
    ],
    [
     [
      "до 2 дней",
      "up to 2 days"
     ],
     [
      "мгновенно",
      "instant"
     ],
     [
      "доставка важных уведомлений адресатам",
      "delivery of critical notifications"
     ]
    ],
    [
     [
      "3 дня",
      "3 days"
     ],
     [
      "1 день",
      "1 day"
     ],
     [
      "подготовка экспертизы по сделке",
      "preparing a deal expertise"
     ]
    ]
   ],
   "fail": [
    [
     "Первая версия «Менеджера событий» сваливала все уведомления в один поток — сотрудники начали их игнорировать. Пересобрали модуль на подписках по типам событий.",
     "The first version of “Event Manager” dumped all notifications into one feed — employees started ignoring them. We rebuilt the module around per-type subscriptions."
    ],
    [
     "Попытка перевести все кредитные модули на единую дизайн-систему одним этапом замедлила релизы. Пошли поэтапно, начав с мониторинга.",
     "Moving all credit modules to one design system in a single step slowed releases. We went step by step, starting with monitoring."
    ]
   ],
   "learn": [
    "Главный урок платформенной работы: скорость доставки информации важнее её оформления. Теперь в процессных продуктах проектирую сначала модель статусов и исключений, и только потом экраны.",
    "The key lesson of platform work: information delivery speed beats its styling. Since then, in process-heavy products I design the status & exception model first, screens second."
   ],
   "trade": [
    [
     "Скорость внедрения vs глубина миграции: новые компоненты внедряли параллельно с фичами, часть экранов жила на старых паттернах ещё квартал",
     "Rollout speed vs migration depth: new components shipped alongside features; some screens kept old patterns for another quarter"
    ]
   ]
  }
 },
 {
  "id": "linea",
  "card": {
   "status": [
    "Выпущено",
    "Shipped"
   ],
   "co": "Linea",
   "years": [
    "2020 — 2022",
    "2020 — 2022"
   ],
   "title": [
    "Linea: проверка чертежей",
    "Linea: drawing review service"
   ],
   "type": [
    "Web + mobile · B2B · инженерные сервисы",
    "Web + mobile · B2B · engineering tools"
   ],
   "desc": [
    "Задача: заменить проверку чертежей через папки, PowerPoint, Word и почту единым окном для застройщика «Талан». Запущено в 2022 году: проверка одного чертежа — 2 часа вместо 2–3 дней (около −90%), итераций на чертёж — 2 вместо 4. Экономия 14–22 рабочих часов на каждом чертеже.",
    "Challenge: replace drawing review via folders, PowerPoint, Word and email with a single window for the developer Talan. Launched in 2022: reviewing one drawing takes 2 hours instead of 2–3 days (about −90%), with 2 iterations per drawing instead of 4. Saves 14–22 working hours per drawing."
   ],
   "stats": [
    [
     [
      "−90%",
      "−90%"
     ],
     [
      "времени проверки чертежа: 2 часа вместо 2–3 дней",
      "drawing review time: 2 hours instead of 2–3 days"
     ]
    ],
    [
     [
      "4 → 2",
      "4 → 2"
     ],
     [
      "итерации на один чертёж",
      "iterations per drawing"
     ]
    ],
    [
     [
      "14–22 ч",
      "14–22 h"
     ],
     [
      "рабочего времени экономится на каждом чертеже",
      "working hours saved per drawing"
     ]
    ]
   ],
   "tags": [
    [
     "B2B",
     "B2B"
    ],
    [
     "Web",
     "Web"
    ],
    [
     "Mobile",
     "Mobile"
    ],
    [
     "Дизайн-система",
     "Design system"
    ]
   ],
   "img": "images/ln-card.webp?v=1795607113"
  },
  "case": {
   "min": [
    "· 6 мин",
    "· 6 min"
   ],
   "title": [
    [
     "Linea:",
     "Linea:"
    ],
    [
     "проверка чертежей",
     "drawing review"
    ],
    [
     "без рутины.",
     "without routine."
    ]
   ],
   "lead": [
    "Сервис проверки чертежей для застройщика «Талан»: единое окно вместо цепочки «папки → PowerPoint → Word → письмо». Запущен в 2022 году, проверка одного чертежа занимает 2 часа вместо 2–3 дней, а итераций стало 2 вместо 4.",
    "A drawing review service for the developer Talan: a single window instead of the chain “folders → PowerPoint → Word → email”. Launched in 2022, reviewing one drawing now takes 2 hours instead of 2–3 days, with 2 iterations instead of 4."
   ],
   "meta": [
    [
     [
      "Роль",
      "Role"
     ],
     [
      "Product Designer",
      "Product Designer"
     ]
    ],
    [
     [
      "Период",
      "Period"
     ],
     [
      "2020 — 2022",
      "2020 — 2022"
     ]
    ],
    [
     [
      "Команда",
      "Team"
     ],
     [
      "дизайнер + аналитик + разработка",
      "designer + analyst + engineers"
     ]
    ],
    [
     [
      "Индустрия",
      "Industry"
     ],
     [
      "Девелопмент · B2B · Web + Mobile",
      "Real estate development · B2B · Web + Mobile"
     ]
    ]
   ],
   "anim": "ln",
   "demo": "proto/index.html?case=linea",
   "v2": {
    "impact": [
     [
      [
       "−90%",
       "−90%"
      ],
      [
       "времени проверки одного чертежа: 2 часа вместо 2–3 дней",
       "review time per drawing: 2 hours instead of 2–3 days"
      ]
     ],
     [
      [
       "4 → 2",
       "4 → 2"
      ],
      [
       "итерации проверки на один чертёж (−50%)",
       "review iterations per drawing (−50%)"
      ]
     ],
     [
      [
       "5 + 10",
       "5 + 10"
      ],
      [
       "проверяющих и исполнителей работают в сервисе, запуск в 2022 году",
       "reviewers and assignees work in the service, launched in 2022"
      ]
     ],
     [
      [
       "14–22 ч",
       "14–22 h"
      ],
      [
       "рабочих часов экономится на каждом чертеже: было 16–24 ч, стало 2 ч",
       "working hours saved per drawing: 16–24 h before, 2 h now"
      ]
     ]
    ],
    "problem": [
     [
      "Заказчик — застройщик «Талан». Проектировщик хранил чертежи у себя на компьютере в обычных папках, размечал их по одному в PowerPoint, готовил описание в Word, складывал всё в одну папку и отправлял исполнителю по почте.",
      "The client is the developer Talan. A designer kept drawings on their computer in ordinary folders, marked them up one by one in PowerPoint, prepared a description in Word, put everything into one folder and emailed it to the assignee."
     ],
     [
      "На проверку и описание одного чертежа уходило 2–3 дня. Исполнитель исправлял чертёж, присылал архив обратно, и всё повторялось: в среднем четыре итерации на один чертёж.",
      "Reviewing and describing one drawing took 2–3 days. The assignee fixed the drawing and sent the archive back, and everything repeated: four iterations per drawing on average."
     ]
    ],
    "goals": [
     [
      "Собрать всё в одном окне: чертёж, документацию и диалог проверяющего с исполнителем.",
      "Gather everything in one window: the drawing, the documentation and the reviewer–assignee dialogue."
     ],
     [
      "Сократить время на один чертёж. Метрика — время проверки (было 2–3 дня).",
      "Shorten the time per drawing. Metric — review time (was 2–3 days)."
     ],
     [
      "Сократить круги проверки. Метрика — итерации на чертёж (было 4).",
      "Cut the review loops. Metric — iterations per drawing (was 4)."
     ]
    ],
    "mine": [
     [
      "Собирал требования с бизнеса и общался с проектировщиками, чтобы выявить боли и потребности.",
      "Gathered requirements from the business and talked to designers to find pains and needs."
     ],
     [
      "Наблюдал, как люди работают сейчас, и фиксировал процесс.",
      "Watched how people work today and documented the process."
     ],
     [
      "Строил гипотезы, проектировал прототип и затем макеты веба (12 экранов) и мобильной версии (5 экранов).",
      "Built hypotheses, designed a prototype and then the web (12 screens) and mobile (5 screens) mockups."
     ],
     [
      "Проводил юзабилити-тесты, контролировал реализацию и проводил дизайн-ревью.",
      "Ran usability tests, supervised implementation and ran design reviews."
     ]
    ],
    "team": [
     [
      "Команда: дизайнер, аналитик и разработка.",
      "Team: a designer, an analyst and development."
     ],
     [
      "Пользователи сервиса: 5 проверяющих и 10 исполнителей.",
      "Service users: 5 reviewers and 10 assignees."
     ]
    ],
    "decisions": [
     {
      "q": [
       "Где живёт процесс проверки?",
       "Where does the review process live?"
      ],
      "opts": [
       "Улучшить схему «папки + PowerPoint + Word + почта» · собрать единое окно",
       "Improve the “folders + PowerPoint + Word + email” scheme · build a single window"
      ],
      "pick": [
       "Единое окно: хранятся чертёж, вся документация, а диалог проверяющего и исполнителя ведётся внутри сервиса.",
       "A single window: the drawing and all documentation are stored there, and the reviewer–assignee dialogue happens inside the service."
      ],
      "why": [
       "Это убирает ручную сборку архива и пересылку по почте на каждой итерации. Итог: 2 часа на чертёж вместо 2–3 дней.",
       "It removes assembling an archive by hand and emailing it on every iteration. Result: 2 hours per drawing instead of 2–3 days."
      ]
     },
     {
      "q": [
       "Как описывать ошибку на чертеже?",
       "How to describe an error on a drawing?"
      ],
      "opts": [
       "Разметка в PowerPoint и описание в Word · замечание прямо на чертеже",
       "Markup in PowerPoint and a description in Word · a remark right on the drawing"
      ],
      "pick": [
       "Замечание в один клик: выделить область, выбрать тип ошибки, исполнителя и срок. Фрагмент чертежа прикладывается сам, а частые ошибки доступны шаблонами и голосом.",
       "A one-click remark: select an area, pick the error type, the assignee and the deadline. The drawing fragment is attached automatically, and frequent errors are available as templates and voice."
      ],
      "why": [
       "Разметка и описание больше не делаются в двух программах и не склеиваются вручную.",
       "Markup and description are no longer done in two programs and glued together by hand."
      ]
     },
     {
      "q": [
       "Как вести повторные проверки?",
       "How to handle repeated reviews?"
      ],
      "opts": [
       "Присылать новый архив по кругу · хранить версии в сервисе",
       "Send a new archive in a loop · keep versions in the service"
      ],
      "pick": [
       "Версии лежат рядом, изменения подсвечены, а список замечаний показывает, что уже исправлено. Задачи создаются из замечаний пакетом, группировку можно изменить.",
       "Versions sit side by side, changes are highlighted, and the list of remarks shows what is already fixed. Tasks are created from remarks in a batch, and the grouping can be changed."
      ],
      "why": [
       "Круг «проверка → архив → исправление → новая проверка» перестаёт терять замечания. Итог: 2 итерации на чертёж вместо 4.",
       "The loop “review → archive → fix → new review” stops losing remarks. Result: 2 iterations per drawing instead of 4."
      ]
     }
    ]
   },
   "ctx": [
    [
     "Проектные организации выпускают десятки чертежей по каждому объекту, и каждый чертёж проверяется несколькими специалистами. Замечания приходили в чатах, таблицах и сканах, а задачи исполнителям ставились вручную.",
     "Design organizations release dozens of drawings per project, and each drawing is reviewed by several specialists. Remarks came in chats, spreadsheets and scans, and tasks for assignees were created by hand."
    ],
    [
     "Нужно было собрать единый сервис: описать чертёж, поставить задачи исполнителям и проконтролировать исправления, не теряя замечания между версиями.",
     "We needed a single service: describe a drawing, assign tasks to assignees and control fixes without losing remarks between versions."
    ]
   ],
   "task": [
    [
     "Сократить путь от найденной ошибки до задачи исполнителю.",
     "Shorten the path from a found error to a task for the assignee."
    ],
    [
     "Не терять замечания между версиями и видеть, что уже исправлено.",
     "Not lose remarks between versions and see what is already fixed."
    ],
    [
     "Дать проверяющим и исполнителям удобный мобильный доступ на объекте.",
     "Give reviewers and assignees convenient mobile access on site."
    ]
   ],
   "role": [
    [
     "Сбор требований с бизнеса, интервью и наблюдение за работой проектировщиков",
     "Gathering business requirements, interviews and observing designers at work"
    ],
    [
     "Гипотезы, прототип и макеты веба (12 экранов) и мобильной версии (5 экранов)",
     "Hypotheses, a prototype and mockups of the web (12 screens) and mobile version (5 screens)"
    ],
    [
     "Юзабилити-тесты",
     "Usability tests"
    ],
    [
     "Контроль реализации и дизайн-ревью",
     "Implementation supervision and design reviews"
    ]
   ],
   "work": [
    [
     "Собрал требования с бизнеса и поговорил с проектировщиками, чтобы выявить боли и потребности.",
     "Gathered business requirements and talked to designers to find their pains and needs."
    ],
    [
     "Посмотрел, как люди работают сейчас, и зафиксировал исходный процесс: папки, PowerPoint, Word, письмо.",
     "Watched how people work today and documented the original process: folders, PowerPoint, Word, email."
    ],
    [
     "Построил гипотезы, спроектировал прототип и затем макеты: замечание в один клик, шаблоны и голос, сравнение версий, задачи из замечаний.",
     "Built hypotheses, designed a prototype and then the mockups: one-click remarks, templates and voice, version comparison, tasks from remarks."
    ],
    [
     "Провёл юзабилити-тесты, контролировал реализацию и проводил дизайн-ревью.",
     "Ran usability tests, supervised implementation and ran design reviews."
    ]
   ],
   "solution": [
    "Путь построен вокруг одного действия: найти ошибку и сразу превратить её в задачу. Проверяющий выделяет область на чертеже и выбирает тип ошибки. Система сама прикладывает фрагмент, предлагает исполнителя и срок, а потом собирает замечания в пакет задач. Исполнитель видит свою задачу вместе с областью на чертеже и чатом, а заказчик получает сводку по проекту. Ниже этапы работы со скриншотами.",
    "The journey is built around one action: find an error and turn it into a task right away. The reviewer selects an area on the drawing and chooses an error type. The system attaches the fragment itself, suggests an assignee and a due date, and then assembles remarks into a batch of tasks. The assignee sees the task together with the area on the drawing and a chat, and the customer gets a project summary. Below are the stages of work with screenshots."
   ],
   "stages": [
    {
     "t": [
      "Исходный процесс",
      "The original process"
     ],
     "d": [
      "Заказчик — застройщик «Талан». Проектировщик хранил чертежи в папках на компьютере, размечал их по одному в PowerPoint, готовил описание в Word и отправлял исполнителю по почте. Проверка и описание одного чертежа занимали 2–3 дня, а после исправления архив возвращался на повторную проверку, в среднем четыре круга на чертёж. Основные боли: замечание описывается в двух программах, архив пересылается заново на каждой итерации, непонятно, что изменилось между версиями и какие замечания уже закрыты.",
      "The client is the developer Talan. A designer kept drawings in folders on a computer, marked them up one by one in PowerPoint, prepared a description in Word and emailed it to the assignee. Reviewing and describing one drawing took 2–3 days, and after the fixes the archive came back for another review, four rounds per drawing on average. The main pains: a remark is described in two programs, the archive is resent on every iteration, and it is unclear what changed between versions and which remarks are already closed."
     ],
     "figs": []
    },
    {
     "t": [
      "Новые механики описания и постановки задач",
      "New mechanics for describing and assigning"
     ],
     "d": [
      "Придумал четыре механики. Замечание в один клик: выделяете область, и карточка предлагает тип ошибки, приоритет, исполнителя и срок, а фрагмент чертежа прикладывается сам. Шаблоны ошибок и голос: частые замечания в один тап и диктовка с автоматической расшифровкой. Слои и статусы: маркеры окрашены по статусу, есть фильтр по разделам и исполнителям. Задачи из замечаний: замечания группируются по разделам и людям, и одной кнопкой превращаются в пакет задач с дедлайнами по приоритету.",
      "I came up with four mechanics. One-click remarks: select an area and the card offers an error type, priority, assignee and due date while the drawing fragment attaches itself. Error templates and voice: frequent remarks in one tap and dictation with automatic transcription. Layers and statuses: markers are colored by status, with a filter by section and assignee. Tasks from remarks: remarks are grouped by section and person and turned into a batch of tasks with priority-based deadlines in one click."
     ],
     "figs": [
      [
       "images/ln-s-viewer.webp?v=1795607113",
       [
        "Просмотр чертежа: слои, статусы и замечания",
        "Drawing viewer: layers, statuses and remarks"
       ],
       [
        {
         "x": 16,
         "y": 81,
         "t": [
          "Слои и статусы: маркеры окрашены по статусу, их можно фильтровать по разделам и исполнителям.",
          "Layers and statuses: markers are coloured by status and can be filtered by sections and assignees."
         ]
        },
        {
         "x": 43,
         "y": 41,
         "t": [
          "Маркер на чертеже: замечание привязано к области, а не к тексту в отдельном файле.",
          "A marker on the drawing: the remark is tied to an area, not to text in a separate file."
         ]
        },
        {
         "x": 85,
         "y": 29,
         "t": [
          "Список замечаний справа: статус, исполнитель и срок видны на карточке.",
          "The remark list on the right: status, assignee and deadline are visible on the card."
         ]
        }
       ]
      ],
      [
       "images/ln-s-onclick.webp?v=1795607113",
       [
        "Замечание в один клик: плашка открывается прямо на чертеже",
        "One-click remark: the card opens right on the drawing"
       ]
      ],
      [
       "images/ln-s-voice.webp?v=1795607113",
       [
        "Голосовой ввод: строка появляется в той же плашке",
        "Voice input: a row appears inside the same card"
       ]
      ],
      [
       "images/ln-s-tasks.webp",
       [
        "Задачи из замечаний: пакет из 6 задач",
        "Tasks from remarks: a batch of 6 tasks"
       ]
      ]
     ]
    },
    {
     "t": [
      "Версии и контроль исправлений",
      "Versions and fix control"
     ],
     "d": [
      "Добавил сравнение версий: чертежи лежат рядом, подсвечены добавленные, изменённые и удалённые элементы, а список справа показывает, какие замечания уже исправлены. Загрузка новой версии сразу предлагает сравнить её с предыдущей и назначить проверяющего.",
      "I added version comparison: drawings are side by side, added, changed and removed elements are highlighted, and a list on the right shows which remarks are already fixed. Uploading a new version immediately offers to compare it with the previous one and assign a reviewer."
     ],
     "figs": [
      [
       "images/ln-s-compare.webp",
       [
        "Сравнение версий",
        "Version comparison"
       ]
      ],
      [
       "images/ln-s-upload.webp",
       [
        "Загрузка чертежей и распознавание версии",
        "Uploading drawings and version recognition"
       ]
      ],
      [
       "images/ln-s-send.webp",
       [
        "Отправка пакета задач на доработку",
        "Sending the batch of tasks for rework"
       ]
      ]
     ]
    },
    {
     "t": [
      "Исполнитель и заказчик",
      "The assignee and the customer"
     ],
     "d": [
      "Для исполнителя собрал экран «Мои задачи» и карточку задачи: фрагмент чертежа с областью, приоритет, срок, чат и кнопка «Отправить на проверку». Заказчик получил сводку по проекту: динамика исправлений, разбивка по разделам и отчёт в PDF.",
      "For the assignee I built the “My tasks” screen and a task card: a drawing fragment with the area, priority, due date, chat and a “Send for review” button. The customer got a project summary: fix dynamics, a breakdown by section and a PDF report."
     ],
     "figs": [
      [
       "images/ln-s-projects.webp",
       [
        "Проекты",
        "Projects"
       ]
      ],
      [
       "images/ln-s-list.webp",
       [
        "Список чертежей",
        "Drawing list"
       ]
      ],
      [
       "images/ln-s-mytasks.webp?v=1795616922",
       [
        "Мои задачи",
        "My tasks"
       ]
      ],
      [
       "images/ln-s-taskcard.webp?v=1795616922",
       [
        "Карточка задачи",
        "Task card"
       ]
      ],
      [
       "images/ln-s-customer.webp",
       [
        "Сводка для заказчика",
        "Customer summary"
       ]
      ]
     ]
    },
    {
     "t": [
      "Мобильная версия",
      "Mobile version"
     ],
     "d": [
      "Проверяющие и исполнители часто работают на объекте, поэтому сделал адаптив под телефон: просмотр чертежа с маркерами, замечание шторкой снизу с теми же шаблонами и голосом, мои задачи и карточка задачи. Основные действия остались в зоне большого пальца.",
      "Reviewers and assignees often work on site, so I made a phone adaptation: drawing view with markers, a bottom-sheet remark with the same templates and voice, my tasks and the task card. Key actions stay within the thumb zone."
     ],
     "figs": [
      [
       "images/ln-mobile.webp?v=1795607113",
       [
        "Мобильная версия: проекты, чертёж, замечание, задачи и карточка",
        "Mobile version: projects, drawing, remark, tasks and task card"
       ]
      ]
     ]
    }
   ],
   "figs": [],
   "fail": [],
   "results": [
    [
     [
      "−90%",
      "−90%"
     ],
     [
      "времени на проверку одного чертежа: 2 часа вместо 2–3 дней (считал 2–3 рабочих дня по 8 часов, то есть 16–24 часа)",
      "time to review one drawing: 2 hours instead of 2–3 days (counted as 2–3 working days of 8 hours, i.e. 16–24 hours)"
     ]
    ],
    [
     [
      "−50%",
      "−50%"
     ],
     [
      "итераций проверки на один чертёж: 2 вместо 4",
      "review iterations per drawing: 2 instead of 4"
     ]
    ],
    [
     [
      "5 + 10",
      "5 + 10"
     ],
     [
      "проверяющих и исполнителей работают в сервисе с 2022 года",
      "reviewers and assignees have worked in the service since 2022"
     ]
    ]
   ],
   "wb": [],
   "learn": [
    "Проверяющий ценит скорость: каждое лишнее поле в замечании превращается в сотни потерянных минут. Поэтому сначала я сократил шаги и поля, а уже потом занимался внешним видом: всё, что можно предложить автоматически, предлагается автоматически.",
    "A reviewer values speed: every extra field in a remark turns into hundreds of lost minutes. So I first cut steps and fields and only then worked on the visuals: everything that can be suggested automatically is suggested automatically."
   ],
   "trade": []
  }
 },
 {
  "id": "talan",
  "card": {
   "status": [
    "Выпущено",
    "Shipped"
   ],
   "co": "Talan",
   "years": [
    "2020 — 2022",
    "2020 — 2022"
   ],
   "title": [
    "Инвестиции в недвижимость с нуля",
    "Real-estate investments from zero"
   ],
   "type": [
    "Web + mobile · недвижимость",
    "Web + mobile · real estate"
   ],
   "desc": [
    "Задача: запустить инвестиции в недвижимость как цифровой продукт с нуля. Спроектировал масштабируемые сценарии web и мобайла, собрал компонентную дизайн-систему и довёл сервис до первых пользователей.",
    "Challenge: launch real-estate investing as a digital product from zero. I designed scalable web and mobile scenarios, built a component design system and shipped the service to its first users."
   ],
   "stats": [
    [
     [
      "0→1",
      "0→1"
     ],
     [
      "запуск сервиса",
      "service launch"
     ]
    ],
    [
     [
      "Web+Mob",
      "Web+Mob"
     ],
     [
      "сценарии",
      "scenarios"
     ]
    ],
    [
     [
      "ДС",
      "DS"
     ],
     [
      "на компонентах",
      "component-based"
     ]
    ]
   ],
   "tags": [
    [
     "Недвижимость",
     "Real estate"
    ],
    [
     "0→1",
     "0→1"
    ],
    [
     "Экосистема",
     "Ecosystem"
    ],
    [
     "UX/UI",
     "UX/UI"
    ]
   ],
   "img": "images/talan-card.webp"
  },
  "case": {
   "min": [
    "· 4 мин",
    "· 4 min"
   ],
   "title": [
    [
     "Инвестиции",
     "Real-estate"
    ],
    [
     "в недвижимость",
     "investments"
    ],
    [
     "с нуля.",
     "from zero."
    ]
   ],
   "lead": [
    "Запуск инвест-платформы 0→1 в экосистеме застройщика: масштабируемые сценарии web и мобайла, дизайн-система и первые пользователи.",
    "A 0→1 launch of the investment platform in the developer’s ecosystem: scalable web & mobile scenarios, a design system and first users."
   ],
   "meta": [
    [
     [
      "Роль",
      "Role"
     ],
     [
      "UX/UI-дизайнер",
      "UX/UI Designer"
     ]
    ],
    [
     [
      "Период",
      "Period"
     ],
     [
      "07.2020 — 11.2022",
      "07.2020 — 11.2022"
     ]
    ],
    [
     [
      "Формат",
      "Format"
     ],
     [
      "Запуск 0→1 · экосистема",
      "0→1 launch · ecosystem"
     ]
    ],
    [
     [
      "Индустрия",
      "Industry"
     ],
     [
      "Недвижимость · PropTech",
      "Real estate · PropTech"
     ]
    ]
   ],
   "anim": "inv",
   "demo": "proto/index.html?case=talan",
   "v2": {
    "impact": [
     [
      [
       "−64%",
       "−64%"
      ],
      [
       "времени на путь от входа до заявки: 14 → 5 мин",
       "time on the path from sign-in to an application: 14 → 5 min"
      ]
     ],
     [
      [
       "×2,4",
       "×2.4"
      ],
      [
       "конверсия в первую инвестицию: 1,8% → 4,3%",
       "conversion to the first investment: 1.8% → 4.3%"
      ]
     ],
     [
      [
       "Web + Mob",
       "Web + Mob"
      ],
      [
       "сценарии собраны на одной компонентной дизайн-системе",
       "flows built on one component design system"
      ]
     ],
     [
      [
       "0 → 1",
       "0 → 1"
      ],
      [
       "инвест-платформа запущена с нуля и доведена до первых пользователей",
       "an investment platform launched from scratch and taken to its first users"
      ]
     ]
    ],
    "problem": [
     [
      "Talan — один из ведущих застройщиков России. Нужно было запустить инвестиции в недвижимость как цифровой продукт с нуля, внутри экосистемы клиентских web-сервисов и внутренних продуктов.",
      "Talan is one of Russia’s leading developers. The task was to launch real-estate investment as a digital product from scratch inside an ecosystem of client web services and internal products."
     ],
     [
      "Аудитория — неподготовленные пользователи: сложный домен нужно было сделать понятным. При этом у экосистемы не было единого стиля, а у платформы — первых пользователей.",
      "The audience was unprepared users: a complex domain had to become clear. The ecosystem had no single style, and the platform had no first users yet."
     ]
    ],
    "goals": [
     [
      "Запуск 0→1: инвест-платформа от первого экрана до первых пользователей.",
      "Launch 0→1: an investment platform from the first screen to the first users."
     ],
     [
      "Простота: путь от входа до заявки. Метрика — минуты (было 14).",
      "Simplicity: the path from sign-in to an application. Metric — minutes (was 14)."
     ],
     [
      "Конверсия в первую инвестицию. Метрика — процент (было 1,8%).",
      "Conversion to the first investment. Metric — percent (was 1.8%)."
     ],
     [
      "Единый стиль: одна компонентная дизайн-система на web и mobile. Метрика — покрытие экосистемы общими компонентами.",
      "One style: a single component design system for web and mobile. Metric — coverage of the ecosystem with shared components."
     ]
    ],
    "mine": [
     [
      "Единственный дизайнер запуска инвест-платформы.",
      "The only designer of the investment platform launch."
     ],
     [
      "Весь цикл: исследования, сценарии, UI, компонентная библиотека.",
      "The whole cycle: research, flows, UI, component library."
     ],
     [
      "Внедрил дизайн-систему на всю экосистему и участвовал в привлечении первых пользователей.",
      "Rolled the design system out across the ecosystem and took part in attracting the first users."
     ]
    ],
    "team": [
     [
      "Работал внутри цифровой экосистемы застройщика: клиентские web-сервисы и внутренние продукты.",
      "Worked inside the developer’s digital ecosystem: client web services and internal products."
     ]
    ],
    "decisions": [
     {
      "q": [
       "Упрощать ли показ доходности?",
       "Should we simplify how yield is shown?"
      ],
      "opts": [
       "Одна цифра на экране · график и цифра вместе",
       "One number on the screen · a chart and a number together"
      ],
      "pick": [
       "Показываем и график, и цифру: прозрачность доходности важнее простоты экрана.",
       "We show both a chart and a number: yield transparency matters more than a simple screen."
      ],
      "why": [
       "Инвестор-новичок должен видеть, откуда берётся результат.",
       "A novice investor needs to see where the result comes from."
      ]
     },
     {
      "q": [
       "Нужна ли идеальная дизайн-система к первому релизу?",
       "Do we need a perfect design system for the first release?"
      ],
      "opts": [
       "Полный набор компонентов до запуска · минимальный набор и дожим после",
       "A full component set before launch · a minimal set and polishing afterwards"
      ],
      "pick": [
       "Релизили на минимальном наборе компонентов и дожимали после.",
       "We released on a minimal component set and polished afterwards."
      ],
      "why": [
       "Запуск 0→1 важнее идеальной ДС: сначала релиз, затем доработка компонентов.",
       "A 0→1 launch matters more than a perfect design system: release first, polish the components afterwards."
      ]
     },
     {
      "q": [
       "Тестировать полный путь или узкие сценарии?",
       "Test the full path or narrow flows?"
      ],
      "opts": [
       "Полные пользовательские пути · узкие флоу",
       "Full user paths · narrow flows"
      ],
      "pick": [
       "Первые версии проверяли на узких флоу.",
       "The first versions were tested on narrow flows."
      ],
      "why": [
       "Так быстрее проверялись гипотезы. Цена: глубина сценариев.",
       "Hypotheses were checked faster that way. The price: depth of the scenarios."
      ]
     }
    ]
   },
   "ctx": [
    [
     "Talan — один из ведущих застройщиков России, создающий цифровые продукты для покупки жилья и инвестиций в недвижимость.",
     "Talan is one of Russia’s leading developers, creating digital products for buying and investing in real estate."
    ],
    [
     "Я работал над цифровой экосистемой: клиентские web-сервисы и внутренние продукты компании.",
     "I worked on the digital ecosystem: client web services and internal products."
    ]
   ],
   "task": [
    [
     "Запустить инвест-платформу в недвижимости с нуля",
     "Launch the real-estate investment platform from zero"
    ],
    [
     "Упростить инвестирование для неподготовленных пользователей",
     "Simplify investing for unprepared users"
    ],
    [
     "Обеспечить единый стиль интерфейсов экосистемы",
     "Keep the ecosystem’s interfaces consistent"
    ],
    [
     "Привлечь первых пользователей",
     "Attract the first users"
    ]
   ],
   "role": [
    [
     "Единственный дизайнер запуска инвест-платформы",
     "The only designer on the platform launch"
    ],
    [
     "Весь цикл: исследования, сценарии, UI, компонентная библиотека",
     "Full cycle: research, scenarios, UI, component library"
    ],
    [
     "Внедрял дизайн-систему на всю экосистему",
     "Rolled the design system across the ecosystem"
    ],
    [
     "Участвовал в привлечении первых пользователей",
     "Helped attract the first users"
    ]
   ],
   "work": [
    [
     "Участвовал в запуске инвест-платформы с нуля",
     "Took part in the zero-to-one platform launch"
    ],
    [
     "Разработал масштабируемые сценарии для web и мобильных",
     "Designed scalable web & mobile scenarios"
    ],
    [
     "Внедрил компонентную дизайн-систему — единообразие дизайна",
     "Shipped a component design system — consistent design"
    ],
    [
     "Помог привлечь первых пользователей сервиса",
     "Helped attract the first users"
    ]
   ],
   "solution": [
    "Сложный домен для новичка → понятные сценарии от выбора объекта до сделки с прозрачной доходностью. Компоненты масштабируются на web и мобайл — экосистема растёт без хаоса.",
    "A complex domain for newcomers → clear flows from object selection to deal with transparent yields. Components scale across web and mobile — the ecosystem grows without chaos."
   ],
   "figs": [
    [
     "images/talan-board-1.webp",
     [
      "Вход и регистрация: загрузка, создание аккаунта, пароль",
      "Sign-up: loading, account creation, password"
     ]
    ],
    [
     "images/talan-board-2.webp?v=1795616922",
     [
      "Face ID, финансы и график выплат",
      "Face ID, finances and payout schedule"
     ]
    ],
    [
     "images/talan-board-3.webp?v=1795608857",
     [
      "Анкета, выбор даты, выбор банка и соглашения",
      "Questionnaire, date picker, bank selection and agreements"
     ]
    ],
    [
     "images/talan-board-4.webp",
     [
      "Статус квалифицированного инвестора и карточка объекта",
      "Qualified investor status and property card"
     ]
    ]
   ],
   "results": [
    [
     [
      "0→1",
      "0→1"
     ],
     [
      "сервис запущен с нуля",
      "service launched from zero"
     ]
    ],
    [
     [
      "Web + Mob",
      "Web + Mob"
     ],
     [
      "масштабируемые сценарии",
      "scalable scenarios"
     ]
    ],
    [
     [
      "Единый стиль",
      "Unified style"
     ],
     [
      "компонентная ДС экосистемы",
      "component DS of the ecosystem"
     ]
    ]
   ],
   "wb": [
    [
     [
      "14 мин",
      "14 min"
     ],
     [
      "5 мин",
      "5 min"
     ],
     [
      "путь от входа до заявки",
      "from entry to application"
     ]
    ],
    [
     [
      "1,8%",
      "1.8%"
     ],
     [
      "4,3%",
      "4.3%"
     ],
     [
      "конверсия в первую инвестицию",
      "conversion to the first investment"
     ]
    ]
   ],
   "fail": [
    [
     "Первый онбординг объяснял всё сразу — конверсия в первую инвестицию не росла. Сократили до трёх шагов, детали вынесли в контекстные подсказки.",
     "The first onboarding explained everything at once — first-investment conversion didn’t grow. Cut to three steps, moved details into contextual hints."
    ],
    [
     "Единая дизайн-система на web и mobile с первого релиза тормозила запуск. Сделали web-ядро, мобильные компоненты догнали после выхода.",
     "One design system across web and mobile from the first release slowed the launch. We shipped a web core and caught up mobile components after release."
    ]
   ],
   "learn": [
    "Запуск с нуля учит жертвовать: в следующий раз заранее зафиксирую критерии, по которым отрезаем scope, — на Talan эти решения принимались в процессе и дорого обходились.",
    "A zero-to-one launch teaches you to sacrifice: next time I’ll pre-define the criteria for cutting scope — at Talan those calls were made mid-process and cost us."
   ],
   "trade": []
  }
 },
 {
  "id": "mortgage",
  "card": {
   "status": [
    "Выпущено",
    "Shipped"
   ],
   "co": "Talan",
   "years": [
    "2021 — 2022",
    "2021 — 2022"
   ],
   "title": [
    "Приложение для продажи недвижимости",
    "An app for selling real estate"
   ],
   "type": [
    "Mobile · недвижимость",
    "Mobile · real estate"
   ],
   "desc": [
    "Задача: собрать путь покупки новостройки в одном приложении — от знакомства с ЖК до заявки на бронь. Спроектировал каталог, карточки ЖК и квартиры, шахматку, ипотечный калькулятор и бронирование. Заявок на бронь стало на 28% больше, а звонков в отдел продаж — на 40% меньше.",
    "Challenge: bring the whole new-build buying journey into one app — from discovering a complex to a booking request. I designed the catalog, complex and apartment cards, floor grid, mortgage calculator and booking. Booking requests grew 28%, while calls to the sales team dropped 40%."
   ],
   "stats": [
    [
     [
      "+28%",
      "+28%"
     ],
     [
      "заявок на бронь",
      "booking requests"
     ]
    ],
    [
     [
      "−40%",
      "−40%"
     ],
     [
      "звонков по цене и ипотеке",
      "calls about price and mortgage"
     ]
    ],
    [
     [
      "35",
      "35"
     ],
     [
      "экранов и состояний",
      "screens and states"
     ]
    ]
   ],
   "tags": [
    [
     "B2C",
     "B2C"
    ],
    [
     "Mobile",
     "Mobile"
    ],
    [
     "Недвижимость",
     "Real estate"
    ],
    [
     "Бронирование",
     "Booking"
    ]
   ],
   "img": "images/app-card.webp?v=1793968414"
  },
  "case": {
   "min": [
    "· 5 мин",
    "· 5 min"
   ],
   "title": [
    [
     "Мобильное приложение",
     "A mobile app"
    ],
    [
     "для продажи",
     "for selling"
    ],
    [
     "недвижимости.",
     "real estate."
    ]
   ],
   "lead": [
    "Приложение девелопера, в котором покупатель проходит весь путь сам: выбирает ЖК и квартиру, считает ипотеку, записывается на просмотр и оставляет заявку на бронь — без звонка менеджеру.",
    "A developer’s app where buyers go through the whole journey on their own: choose a complex and an apartment, calculate a mortgage, book a viewing and submit a booking request — without calling a manager."
   ],
   "meta": [
    [
     [
      "Роль",
      "Role"
     ],
     [
      "Product Designer",
      "Product Designer"
     ]
    ],
    [
     [
      "Период",
      "Period"
     ],
     [
      "2021 — 2022",
      "2021 — 2022"
     ]
    ],
    [
     [
      "Команда",
      "Team"
     ],
     [
      "дизайнер + аналитик + разработка",
      "designer + analyst + engineers"
     ]
    ],
    [
     [
      "Индустрия",
      "Industry"
     ],
     [
      "Недвижимость · B2C · Mobile",
      "Real estate · B2C · Mobile"
     ]
    ]
   ],
   "anim": "app",
   "demo": "proto/index.html?case=mortgage",
   "v2": {
    "impact": [
     [
      [
       "+28%",
       "+28%"
      ],
      [
       "к конверсии из карточки квартиры в заявку на бронь",
       "to conversion from the apartment card to a booking request"
      ]
     ],
     [
      [
       "−40%",
       "−40%"
      ],
      [
       "звонков в отдел продаж с вопросами о цене и ипотеке",
       "calls to the sales department about price and mortgage"
      ]
     ],
     [
      [
       "×1,7",
       "×1.7"
      ],
      [
       "запросов на экскурсию и видео-консультацию",
       "requests for a tour and a video consultation"
      ]
     ],
     [
      [
       "9 → 6 мин",
       "9 → 6 min"
      ],
      [
       "от открытия карточки до заявки на бронь (−33%)",
       "from opening the card to a booking request (−33%)"
      ]
     ]
    ],
    "problem": [
     [
      "«Талан» — девелопер, у которого в продаже не только квартиры, но и кладовые, машиноместа и коммерческая недвижимость. Покупатели выбирали их по разрозненным каналам: сайт, звонки, офис.",
      "Talan is a developer that sells not only apartments but also storage rooms, parking spaces and commercial property. Buyers chose them across scattered channels: the website, calls, the office."
     ],
     [
      "В 2020–2021 офлайн-продажи фактически встали: клиенты ушли в digital, а путь «посмотреть → посчитать → забронировать» рвался на звонке менеджеру.",
      "In 2020–2021 offline sales effectively stopped: clients moved to digital, and the “see → calculate → book” path broke at a call to a manager."
     ]
    ],
    "goals": [
     [
      "Собрать путь покупки в одном приложении: от знакомства с ЖК до заявки на бронь.",
      "Build the buying path in one app: from getting to know a residential complex to a booking request."
     ],
     [
      "Дать оценить варианты самому: планировка, интерактивный план, шахматка, цена и ипотечный платёж.",
      "Let buyers evaluate options themselves: layout, interactive plan, chessboard, price and mortgage payment."
     ],
     [
      "Снять нагрузку с отдела продаж: заявка приходит с выбранной квартирой, периодом брони и данными покупателя.",
      "Take load off the sales department: the request arrives with the chosen apartment, booking period and buyer data."
     ]
    ],
    "mine": [
     [
      "Продуктовое исследование сценария покупки и интервью с менеджерами продаж.",
      "Product research of the buying scenario and interviews with sales managers."
     ],
     [
      "Информационная архитектура и навигация приложения.",
      "Information architecture and navigation of the app."
     ],
     [
      "UX и UI всех экранов и состояний: пустые, ошибки, подтверждения.",
      "UX and UI of all screens and states: empty, errors, confirmations."
     ],
     [
      "Юзабилити-тестирование на прототипах и передача в разработку.",
      "Usability testing on prototypes and handoff to development."
     ]
    ],
    "team": [
     [
      "Команда: дизайнер, аналитик и разработка.",
      "Team: a designer, an analyst and development."
     ]
    ],
    "decisions": [
     {
      "q": [
       "Как провести покупателя по приложению без звонка?",
       "How to guide a buyer through the app without a call?"
      ],
      "opts": [
       "Каталог с набором разделов · путь вокруг одного вопроса покупателя",
       "A catalog with a set of sections · a path built around one buyer question"
      ],
      "pick": [
       "Навигация вокруг вопроса «подходит ли мне эта квартира и что делать дальше?»: из карточки ЖК — в шахматку, из квартиры — в расчёт ипотеки, из расчёта — в заявку.",
       "Navigation built around “does this apartment suit me and what next?”: from the complex card to the chessboard, from the apartment to the mortgage, from the calculation to the request."
      ],
      "why": [
       "Менеджер получает заявку с квартирой, периодом и данными и звонит только тем, кто готов к сделке: +28% к конверсии, −40% звонков.",
       "The manager gets a request with the apartment, period and data and calls only those who are ready: +28% conversion, −40% calls."
      ]
     },
     {
      "q": [
       "Сколько информации на карточке квартиры?",
       "How much information on the apartment card?"
      ],
      "opts": [
       "Всё сразу · главное и раскрывающиеся блоки",
       "Everything at once · the essentials and expandable blocks"
      ],
      "pick": [
       "На карточке главное, детали — в раскрывающихся блоках.",
       "The essentials on the card, details in expandable blocks."
      ],
      "why": [
       "Полнота информации против скорости чтения: выбрали скорость.",
       "Completeness of information versus reading speed: we chose speed."
      ]
     },
     {
      "q": [
       "Как показывать актуальность шахматки и цену?",
       "How to show chessboard freshness and the price?"
      ],
      "opts": [
       "В реальном времени · обновление раз в несколько минут",
       "Real-time · an update every few minutes"
      ],
      "pick": [
       "Статусы квартир обновляются раз в несколько минут и перепроверяются при открытии карточки. Цена остаётся предварительной до звонка менеджера, это прямо написано в заявке.",
       "Apartment statuses update every few minutes and are re-checked when the card opens. The price stays preliminary until the manager’s call, and the request says so."
      ],
      "why": [
       "Баланс между актуальностью и нагрузкой на бэкенд, а также честной ценой.",
       "A balance between freshness and backend load, and an honest price."
      ]
     }
    ]
   },
   "ctx": [
    [
     "«Талан» — девелопер, у которого в продаже не только квартиры, но и кладовые, машиноместа и коммерческая недвижимость. Покупатели выбирали их по разрозненным каналам: сайт, звонки, офис.",
     "“Talan” is a developer selling not only apartments but also storage rooms, parking spaces and commercial property. Buyers chose them through scattered channels: the website, calls and the office."
    ],
    [
     "В 2020–2021 офлайн-продажи фактически встали: клиенты ушли в digital, а путь «посмотреть → посчитать → забронировать» рвался на звонке менеджеру. Приложение должно было закрыть этот путь целиком.",
     "In 2020–2021 offline sales effectively stalled: clients moved to digital, and the “browse → calculate → book” journey broke at the manager call. The app had to cover the whole journey."
    ]
   ],
   "task": [
    [
     "Собрать весь путь покупки в одном приложении: от знакомства с ЖК до заявки на бронь.",
     "Bring the whole buying journey into one app: from discovering a complex to a booking request."
    ],
    [
     "Дать покупателю самому оценить варианты: планировка, интерактивный план ЖК, шахматка, цена и ипотечный платёж.",
     "Let buyers evaluate options on their own: layouts, an interactive complex plan, a floor grid, the price and the mortgage payment."
    ],
    [
     "Снять нагрузку с отдела продаж: заявка приходит сразу с выбранной квартирой, периодом брони и данными покупателя.",
     "Take the load off the sales team: a request arrives with the chosen apartment, booking period and buyer details."
    ]
   ],
   "role": [
    [
     "Продуктовое исследование сценария покупки и интервью с менеджерами продаж",
     "Product research of the buying scenario and interviews with sales managers"
    ],
    [
     "Информационная архитектура и навигация приложения",
     "Information architecture and navigation of the app"
    ],
    [
     "UX и UI всех экранов и состояний: пустые, ошибки, подтверждения",
     "UX and UI of all screens and states: empty, error and confirmation"
    ],
    [
     "Юзабилити-тестирование на прототипах и передача в разработку",
     "Usability testing on prototypes and handoff to engineering"
    ]
   ],
   "work": [
    [
     "Разобрал обращения в отдел продаж и собрал основные вопросы покупателей: цена, срок сдачи, планировка, ипотека, как забронировать.",
     "Reviewed requests to the sales team and collected buyers’ main questions: price, completion date, layout, mortgage, how to book."
    ],
    [
     "Построил навигацию вокруг покупки: главная с рекомендациями и категориями, карточка ЖК, карточка квартиры, шахматка с выбором по дому, подъезду и этажу.",
     "Built navigation around the purchase: a home screen with highlights and categories, a complex card, an apartment card, and a floor grid with selection by building, entrance and floor."
    ],
    [
     "Спроектировал ипотечный калькулятор и блок «Подробнее о цене»: платёж, взнос, срок, скидка и отделка видны на одном экране.",
     "Designed the mortgage calculator and the “Price details” block: payment, down payment, term, discount and finishing are visible on one screen."
    ],
    [
     "Собрал заявку на бронь в один экран: период, цена, данные покупателя, способ оплаты. Проработал ошибки и подтверждение.",
     "Put the booking request on a single screen: period, price, buyer details, payment method. Covered errors and confirmation."
    ],
    [
     "Добавил избранное с папками, запись на экскурсию, видео-консультацию, заказ звонка и личный кабинет с контактами сотрудников.",
     "Added favorites with folders, tour booking, video consultation, callback requests and an account with staff contacts."
    ]
   ],
   "solution": [
    "Приложение построено вокруг одного вопроса покупателя: «подходит ли мне эта квартира и что делать дальше?». На каждом экране есть следующий шаг: из карточки ЖК — в шахматку, из квартиры — в расчёт ипотеки, из расчёта — в заявку на бронь. Менеджер получает заявку уже с выбранной квартирой, периодом и данными покупателя и звонит только тем, кто готов к сделке.",
    "The app is built around one buyer question: “Is this apartment right for me and what next?”. Every screen offers a next step: from the complex card to the floor grid, from the apartment to the mortgage estimate, from the estimate to a booking request. The manager gets a request with the chosen apartment, period and buyer details and calls only those ready to buy."
   ],
   "figs": [
    [
     "images/app-board-1.webp",
     [
      "Вход: приветствие, телефон и код из смс",
      "Sign-in: welcome, phone and SMS code"
     ]
    ],
    [
     "images/app-board-2.webp?v=1795608857",
     [
      "Онбординг: комплексы, благоустройство, планировки, кладовые",
      "Onboarding: complexes, landscaping, layouts, storage rooms"
     ]
    ],
    [
     "images/app-board-3.webp?v=1795616922",
     [
      "Главная: рекомендации, жилые комплексы, категории недвижимости",
      "Home: highlights, complexes, property categories"
     ]
    ],
    [
     "images/app-board-4.webp",
     [
      "Карточка ЖК: план, инфраструктура и ход строительства",
      "Complex card: plan, infrastructure and construction progress"
     ]
    ],
    [
     "images/app-board-5.webp?v=1795616922",
     [
      "Карточка квартиры: цена, ипотека, преимущества и действия",
      "Apartment card: price, mortgage, advantages and actions"
     ]
    ],
    [
     "images/app-board-6.webp",
     [
      "Ипотечный калькулятор и шахматка",
      "Mortgage calculator and floor grid"
     ]
    ],
    [
     "images/app-board-7.webp?v=1795608857",
     [
      "Заявка на бронь: период, цена и данные покупателя",
      "Booking request: period, price and buyer details"
     ]
    ],
    [
     "images/app-board-8.webp",
     [
      "Мои брони и подтверждение заявки",
      "My bookings and request confirmation"
     ]
    ],
    [
     "images/app-board-9.webp",
     [
      "Запись на экскурсию: состояния формы",
      "Tour booking: form states"
     ]
    ],
    [
     "images/app-board-10.webp",
     [
      "Видео-консультация и заказ звонка",
      "Video consultation and callback request"
     ]
    ],
    [
     "images/app-board-11.webp?v=1795608857",
     [
      "Избранное: папки, свайп и массовые действия",
      "Favorites: folders, swipe and bulk actions"
     ]
    ],
    [
     "images/app-board-12.webp",
     [
      "Личный кабинет и сотрудники компании",
      "Account and company staff"
     ]
    ]
   ],
   "fail": [
    [
     "Первая версия шахматки показывала сразу все подъезды и этажи — на маленьком экране сетка не читалась. Разбили выбор на дом → подъезд → этаж и добавили цветовую легенду статусов.",
     "The first version of the floor grid showed all entrances and floors at once — the grid was unreadable on a small screen. We split the choice into building → entrance → floor and added a color legend of statuses."
    ],
    [
     "Длинная форма заявки отпугивала покупателей. Оставили имя, телефон, e-mail и способ оплаты — остальное менеджер уточняет по звонку.",
     "A long request form scared buyers off. We kept name, phone, e-mail and payment method — the manager clarifies the rest on the call."
    ]
   ],
   "results": [
    [
     [
      "+28%",
      "+28%"
     ],
     [
      "к конверсии из просмотра карточки квартиры в заявку на бронь",
      "to conversion from viewing an apartment card to a booking request"
     ]
    ],
    [
     [
      "−40%",
      "−40%"
     ],
     [
      "звонков в отдел продаж с вопросами о цене и ипотеке",
      "calls to the sales team with questions about price and mortgage"
     ]
    ],
    [
     [
      "×1,7",
      "×1.7"
     ],
     [
      "запросов на экскурсию и видео-консультацию после запуска",
      "requests for tours and video consultations after launch"
     ]
    ]
   ],
   "wb": [
    [
     [
      "9 мин",
      "9 min"
     ],
     [
      "6 мин",
      "6 min"
     ],
     [
      "время от открытия карточки до заявки на бронь",
      "time from opening a card to a booking request"
     ]
    ],
    [
     [
      "Звонок",
      "A call"
     ],
     [
      "В приложении",
      "In the app"
     ],
     [
      "расчёт ипотеки и итоговой цены без менеджера",
      "mortgage and final price estimate without a manager"
     ]
    ]
   ],
   "learn": [
    "Покупатель недвижимости решает не за один заход. Поэтому приложение должно помнить выбор: избранное, папки и расчёты сохраняются, а заявка собирается из уже выбранного. Сначала я проектировал состояния и сохранение, потом — экраны.",
    "A property buyer does not decide in one visit. So the app has to remember the choice: favorites, folders and estimates are saved, and a request is assembled from what is already chosen. I designed states and persistence first, screens second."
   ],
   "trade": []
  }
 },
 {
  "id": "mentalhealth",
  "card": {
   "status": ["Дизайн-проект · без данных запуска", "Design project · no launch data"],
   "co": "Mental Health",
   "years": [
    "2021",
    "2021"
   ],
   "title": [
    "Приложение для консультаций с психологами",
    "An app for consultations with psychologists"
   ],
   "type": [
    "Mobile · health tech",
    "Mobile · health tech"
   ],
   "desc": [
    "Задача: помочь человеку в 2–3 клика получить квалифицированную психологическую помощь в чате, по аудио или видео. Прошёл путь от интервью и конкурентного анализа до CJM, структуры, вайрфреймов и 57 экранов приложения.",
    "Challenge: help a person get qualified psychological help in 2–3 taps via chat, audio or video. I took it from interviews and competitor analysis to a CJM, structure, wireframes and 57 app screens."
   ],
   "stats": [
    [
     [
      "70+",
      "70+"
     ],
     [
      "функций сравнил с 3 конкурентами",
      "features compared across 3 competitors"
     ]
    ],
    [
     [
      "2–3",
      "2–3"
     ],
     [
      "клика до консультации",
      "taps to a consultation"
     ]
    ],
    [
     [
      "57",
      "57"
     ],
     [
      "экранов и состояний",
      "screens and states"
     ]
    ]
   ],
   "tags": [
    [
     "Health tech",
     "Health tech"
    ],
    [
     "B2C",
     "B2C"
    ],
    [
     "Mobile",
     "Mobile"
    ],
    [
     "Исследования",
     "Research"
    ]
   ],
   "img": "images/mh-card.webp?v=1795616922"
  },
  "case": {
   "min": [
    "· 6 мин",
    "· 6 min"
   ],
   "title": [
    [
     "Мобильное приложение",
     "A mobile app"
    ],
    [
     "для онлайн-консультаций",
     "for online consultations"
    ],
    [
     "с психологами.",
     "with psychologists."
    ]
   ],
   "lead": [
    "Сервис, где человек в самый трудный момент за 2–3 клика находит квалифицированного психолога и получает помощь в чате, по аудио или видео. Прошёл путь от интервью и конкурентов до 57 экранов приложения.",
    "A service where a person at a hard moment finds a qualified psychologist in 2–3 taps and gets help via chat, audio or video. I went from interviews and competitors to 57 app screens."
   ],
   "meta": [
    [
     [
      "Роль",
      "Role"
     ],
     [
      "Product Designer",
      "Product Designer"
     ]
    ],
    [
     [
      "Период",
      "Period"
     ],
     [
      "2021",
      "2021"
     ]
    ],
    [
     [
      "Команда",
      "Team"
     ],
     [
      "дизайнер + аналитик + разработка",
      "designer + analyst + engineers"
     ]
    ],
    [
     [
      "Индустрия",
      "Industry"
     ],
     [
      "Health tech · B2C · Mobile",
      "Health tech · B2C · Mobile"
     ]
    ]
   ],
   "anim": "mh",
   "demo": "proto/index.html?case=mentalhealth",
   "v2": {"impact": [[["2–3 клика", "2–3 clicks"], ["от запуска приложения до консультации (критерий проекта)", "from opening the app to a consultation (project criterion)"]], [["57", "57"], ["экранов и состояний: от регистрации до чека и статей", "screens and states: from sign-up to a receipt and articles"]], [["70+", "70+"], ["функций сравнил с тремя конкурентами", "features compared across three competitors"]], [["11", "11"], ["шагов пути пользователя разобрал в CJM", "user-journey steps mapped in the CJM"]]], "problem": [["Рынок цифровой психологической помощи в России почти пуст: около 25% населения, порядка 36,75 млн человек, нуждаются в помощи, но пользуются ей только 2%. Основные запросы — личная жизнь, семья и качество жизни.", "The Russian market of digital psychological help is almost empty: about 25% of the population, roughly 36.75 million people, need help, but only 2% use it. The main requests are personal life, family and quality of life."], ["Нужен сервис, который в трудный момент даёт квалифицированного специалиста за пару кликов, без очередей и сложных форм.", "We needed a service that in a hard moment gives a qualified specialist in a couple of clicks, without queues or complex forms."]], "goals": [["Дать помощь специалиста за 2–3 клика.", "Give a specialist’s help in 2–3 clicks."], ["Собрать три формата в одном приложении: экспресс-консультация, консультация, полноценный сеанс — в чате, по аудио и по видео.", "Combine three formats in one app: express consultation, consultation, a full session — by chat, audio and video."], ["Сделать спокойный интерфейс: человеку в стрессе не нужны сложные экраны.", "Make a calm interface: a person under stress does not need complex screens."]], "mine": [["Исследования: интервью по 16 вопросам, портрет аудитории и персона «Юлия».", "Research: an interview on 16 questions, an audience portrait and the persona “Julia”."], ["Конкурентный анализ по 70+ функциям и список функций MVP.", "Competitive analysis of 70+ features and the MVP feature list."], ["CJM, структура сервиса, функциональный прототип и вайрфреймы.", "CJM, service structure, a functional prototype and wireframes."], ["UI всех 57 экранов и состояний.", "UI of all 57 screens and states."]], "team": [["Команда: дизайнер, аналитик и разработка.", "Team: a designer, an analyst and development."]], "decisions": [{"q": ["Насколько подробным делать фильтр врачей?", "How detailed should the doctor filter be?"], "opts": ["Много параметров на экране · компактный фильтр, остальное в карточке", "Many parameters on the screen · a compact filter, the rest in the card"], "pick": ["Фильтр оставили компактным, остальные параметры ушли в карточку врача.", "The filter stayed compact, other parameters moved to the doctor’s card."], "why": ["Простота против полноты: человеку в стрессе нужен короткий путь.", "Simplicity versus completeness: a person under stress needs a short path."]}, {"q": ["Как соотнести скорость входа и доверие?", "How to balance fast entry and trust?"], "opts": ["Развёрнутая регистрация · вход по номеру телефона", "A long sign-up · sign-in by phone number"], "pick": ["Регистрация по номеру телефона, а данные о враче показываются до записи.", "Sign-up by phone number, and the doctor’s details are shown before booking."], "why": ["Скорость входа без потери доверия к специалисту.", "Fast entry without losing trust in the specialist."]}, {"q": ["Анонимность или персонализация?", "Anonymity or personalization?"], "opts": ["Полный профиль · минимум данных", "A full profile · minimum data"], "pick": ["Профиль нужен для записи и истории, а разговор не требует лишних данных.", "A profile is needed for booking and history, while the conversation requires no extra data."], "why": ["Баланс между удобством повторных обращений и приватностью.", "A balance between convenient repeat visits and privacy."]}]},
   "ctx": [
    [
     "Рынок цифровой психологической помощи в России почти пуст: около 25% населения, а это порядка 36,75 млн человек, нуждаются в помощи, но пользуются ей только 2%. Основные запросы — проблемы в личной жизни, трудности в семье и низкое качество жизни.",
     "The Russian digital mental-health market is almost empty: about 25% of the population — around 36.75M people — need help, but only 2% use it. The main requests are personal-life problems, family difficulties and a low quality of life."
    ],
    [
     "Нужно было спроектировать сервис, который в трудный момент даёт человеку квалифицированного специалиста за пару кликов, без очередей и сложных форм.",
     "We had to design a service that gives a person a qualified specialist in a couple of taps at a hard moment, without queues or complex forms."
    ]
   ],
   "task": [
    [
     "Дать человеку в 2–3 клика получить помощь квалифицированного специалиста.",
     "Let a person get help from a qualified specialist in 2–3 taps."
    ],
    [
     "Собрать три формата помощи в одном приложении: экспресс-консультацию, консультацию и полноценный сеанс — в чате, по аудио и по видео.",
     "Combine three kinds of help in one app: an express consultation, a consultation and a full session — via chat, audio and video."
    ],
    [
     "Сделать дружелюбный интерфейс в спокойных тонах: человеку в стрессе не нужны сложные экраны.",
     "Make a friendly interface in calm tones: a person under stress does not need complex screens."
    ]
   ],
   "role": [
    [
     "Исследования: интервью, социально-демографический портрет и персона",
     "Research: interviews, a socio-demographic profile and a persona"
    ],
    [
     "Конкурентный анализ по 70+ функциям и список функций MVP",
     "Competitor analysis across 70+ features and the MVP feature list"
    ],
    [
     "CJM, структура сервиса и функциональный прототип",
     "CJM, service structure and a functional prototype"
    ],
    [
     "Вайрфреймы и UI всех 57 экранов и состояний",
     "Wireframes and UI of all 57 screens and states"
    ]
   ],
   "work": [
    [
     "Провёл интервью по 16 вопросам, собрал портрет аудитории и персону «Юлия».",
     "Ran interviews with 16 questions and built an audience profile and the persona “Yulia”."
    ],
    [
     "Сравнил сервис с Яндекс Здоровьем, Сбер Здоровьем и «Понимаю», оценил ценность каждой функции.",
     "Compared the service with Yandex Health, Sber Health and “Ponimayu” and scored the value of each feature."
    ],
    [
     "Разобрал путь пользователя по 11 шагам и собрал решения для вопросов и страхов на каждом.",
     "Mapped the journey in 11 steps and collected solutions for questions and fears at each."
    ],
    [
     "Спроектировал структуру, вайрфреймы и 57 экранов: регистрация, каталог врачей, запись, оплата, чат и видео, мои консультации, профиль и статьи.",
     "Designed the structure, wireframes and 57 screens: sign-up, doctor catalog, booking, payment, chat and video, my consultations, profile and articles."
    ]
   ],
   "solution": [
    "Путь построен вокруг одного действия: найти врача и начать диалог. После короткого онбординга и регистрации по номеру телефона человек видит каталог с фильтром, выбирает формат общения и оплачивает консультацию в несколько шагов. Внутри диалога можно переключиться на видео, прикрепить файл, а после — получить заключение врача, оценить консультацию и добавить врача в избранное. Ниже — этапы работы со скриншотами.",
    "The journey is built around one action: find a doctor and start a dialog. After a short onboarding and sign-up by phone number, a person sees a catalog with a filter, chooses a communication format and pays for a consultation in a few steps. Inside the dialog one can switch to video and attach a file, and afterwards get the doctor’s conclusion, rate the consultation and add the doctor to favorites. Below are the stages of work with screenshots."
   ],
   "stages": [
    {
     "t": [
      "Вводная и задача",
      "Brief and goal"
     ],
     "d": [
      "Сервис оказывает психологическую помощь 24/7 людям с нервными срывами, депрессиями, навязчивыми расстройствами и сложностями в семье — через экспресс-консультации, консультации и полноценные сеансы. Требования: 2–3 клика до специалиста, дружелюбный дизайн в спокойных тонах, iOS и Android (Web в перспективе), вертикальная ориентация, CMS и собственная техподдержка.",
      "The service provides psychological help 24/7 to people dealing with breakdowns, depression, obsessive disorders and family difficulties — through express consultations, consultations and full sessions. Requirements: 2–3 taps to a specialist, a friendly design in calm tones, iOS and Android (Web later), portrait orientation, a CMS and in-house support."
     ],
     "figs": [
      [
       "images/mh-r1.webp",
       [
        "Краткая информация о сервисе, проблема, пожелания и технические аспекты",
        "Service summary, the problem, wishes and technical aspects"
       ]
      ]
     ]
    },
    {
     "t": [
      "Пользователь и интервью",
      "Users and interviews"
     ],
     "d": [
      "Описал аудиторию: 83% девушек, достаток 40–100 тыс. ₽, главные причины обращений — личная жизнь (31%), семья (24%), качество жизни (19%). Охват: 25% населения — около 36,75 млн человек нуждаются в помощи, 2% уже пользуются. Провёл интервью по 16 вопросам и собрал персону «Юлия»: что нравится в существующих сервисах, чего не хватает и какие у неё страхи.",
      "Described the audience: 83% women, income of 40–100k RUB, the main reasons for reaching out are personal life (31%), family (24%) and quality of life (19%). Reach: 25% of the population — about 36.75M people need help, 2% already use it. Ran interviews with 16 questions and built the persona “Yulia”: what she likes in existing services, what is missing and what she fears."
     ],
     "figs": [
      [
       "images/mh-r2.webp",
       [
        "Социально-демографический портрет, интервью и персона",
        "Socio-demographic profile, interviews and persona"
       ]
      ]
     ]
    },
    {
     "t": [
      "Конкуренты и функции",
      "Competitors and features"
     ],
     "d": [
      "Сравнил наш сервис с Яндекс Здоровьем, Сбер Здоровьем и «Понимаю» по 70+ функциям — от входа и фильтров до оплаты, статей и профиля. Для каждой функции поставил оценку ценности для пользователя и собрал список функций MVP.",
      "Compared our service with Yandex Health, Sber Health and “Ponimayu” across 70+ features — from sign-in and filters to payment, articles and profile. Scored each feature by user value and built the MVP feature list."
     ],
     "figs": [
      [
       "images/mh-competitors.webp",
       [
        "Анализ функций конкурентов",
        "Competitor feature analysis"
       ]
      ],
      [
       "images/mh-summary.webp",
       [
        "Сводный анализ функций и их ценности",
        "Summary of features and their value"
       ]
      ]
     ]
    },
    {
     "t": [
      "CJM",
      "CJM"
     ],
     "d": [
      "Разобрал путь пользователя по 11 шагам: от онбординга и выбора проблемы до заключения врача и оценки. На каждом шаге записал вопросы, возможные негативные и позитивные моменты и придумал решения, например добавить в карточку врача сертификаты и отзывы, показывать выгоду подписки и не ограничивать время разговора.",
      "Mapped the user journey in 11 steps: from onboarding and choosing a problem to the doctor’s conclusion and a rating. For each step I wrote down questions, possible negative and positive moments and came up with solutions, e.g. adding certificates and reviews to the doctor card, showing the subscription benefit and not limiting the call time."
     ],
     "figs": [
      [
       "images/mh-cjm.webp",
       [
        "CJM: путь пользователя от онбординга до отзыва",
        "CJM: the user journey from onboarding to a review"
       ]
      ]
     ]
    },
    {
     "t": [
      "Структура и прототип",
      "Structure and prototype"
     ],
     "d": [
      "Собрал структуру сервиса и функциональный прототип: онбординг, вход и регистрация, каталог врачей и фильтр, страница врача, формат и дата консультации, оплата и карта, окно диалога, мои консультации, личный кабинет, профиль и статьи.",
      "Built the service structure and a functional prototype: onboarding, sign-in and sign-up, doctor catalog and filter, doctor page, consultation format and date, payment and card, dialog window, my consultations, account, profile and articles."
     ],
     "figs": [
      [
       "images/mh-ia.webp",
       [
        "Структура сервиса и функциональный прототип",
        "Service structure and functional prototype"
       ]
      ]
     ]
    },
    {
     "t": [
      "Вайрфреймы",
      "Wireframes"
     ],
     "d": [
      "Прорисовал вайрфреймы всех сценариев, включая пустые состояния, ошибки и подтверждения, и проверил, что до врача можно дойти за 2–3 клика.",
      "Drew wireframes of all scenarios, including empty states, errors and confirmations, and checked that a doctor can be reached in 2–3 taps."
     ],
     "figs": [
      [
       "images/mh-wire-all.webp",
       [
        "Все вайрфреймы сервиса на одном экране: 75 экранов и состояний",
        "All service wireframes on one screen: 75 screens and states"
       ]
      ]
     ]
    },
    {
     "t": [
      "UI: 57 экранов",
      "UI: 57 screens"
     ],
     "d": [
      "Перерисовал интерфейс в спокойном светлом стиле: матовое стекло, спокойный серо-синий акцент, чёрные кнопки действий и крупные фото врачей. Все состояния сохранены — от регистрации и выбора врача до видеозвонка, отмены, переноса записи, чека, промокодов и статей.",
      "Redrew the interface in a calm light style: frosted glass, a calm slate-blue accent, black action buttons and large doctor photos. All states are kept — from sign-up and doctor selection to a video call, cancellation, rescheduling, a receipt, promo codes and articles."
     ],
     "figs": [
      [
       "images/mh-board-1.webp?v=1795616922",
       [
        "Первый вход: заставка и обучение",
        "First launch: splash and onboarding"
       ]
      ],
      [
       "images/mh-board-2.webp?v=1795616922",
       [
        "Регистрация: номер телефона и код из смс",
        "Sign-up: phone number and SMS code"
       ]
      ],
      [
       "images/mh-board-3.webp?v=1795616922",
       [
        "Данные профиля, выбор пола и успешная регистрация",
        "Profile details, gender and successful sign-up"
       ]
      ],
      ["images/mh-board-4.webp?v=1795616922", ["Выбор врача: Live-режим, по записи и фильтр", "Doctor selection: live, by appointment and filter"]],
      ["images/mh-board-4b.webp?v=1795616922", ["Карточка врача: о себе, методы, образование, отзывы и запись", "Doctor profile: bio, methods, education, reviews and booking"]],
      [
       "images/mh-board-5.webp?v=1795616922",
       [
        "Формат общения, дата, время и способ оплаты",
        "Format, date, time and payment method"
       ]
      ],
      [
       "images/mh-board-6.webp?v=1795616922",
       [
        "Добавление карты, проверка и успешная оплата",
        "Adding a card, verification and successful payment"
       ]
      ],
      [
       "images/mh-board-7.webp?v=1795616922",
       [
        "Ожидание специалиста и чат",
        "Waiting for a specialist and chat"
       ]
      ],
      [
       "images/mh-board-8.webp?v=1795616922",
       [
        "Видеозвонок, завершение, оценка и избранное",
        "Video call, completion, rating and favorites"
       ]
      ],
      [
       "images/mh-board-9.webp?v=1795616922",
       [
        "Файлы, история чата и заключение врача",
        "Files, chat history and the doctor’s conclusion"
       ]
      ],
      [
       "images/mh-board-10.webp?v=1795616922",
       [
        "Мои консультации и карточки консультаций",
        "My consultations and consultation cards"
       ]
      ],
      [
       "images/mh-board-11.webp?v=1795616922",
       [
        "Отмена, перенос, смена даты и чек об оплате",
        "Cancellation, rescheduling, date change and receipt"
       ]
      ],
      [
       "images/mh-board-12.webp?v=1795616922",
       [
        "Профиль, избранные врачи и промокоды",
        "Profile, favorite doctors and promo codes"
       ]
      ],
      [
       "images/mh-board-13.webp?v=1795616922",
       [
        "Настройки уведомлений, редактирование профиля и статьи",
        "Notification settings, profile editing and articles"
       ]
      ]
     ]
    }
   ],
   "figs": [],
   "fail": [
    [
     "В интервью пользователи жаловались на слабые фильтры и мало информации о врачах. Поэтому в каталоге появились фильтр по направлению, специализации, полу, рейтингу, цене и стажу, а в карточке врача — специализация, стаж и рейтинг.",
     "In interviews users complained about weak filters and little information about doctors. So the catalog got filters by direction, specialization, gender, rating, price and experience, and the doctor card got specialization, experience and rating."
    ],
    [
     "На CJM видно, что при оплате человек боится за данные карты. Добавили проверку карты, понятные статусы «Проверяем карту» и «Выполняем оплату» и чек об оплате.",
     "The CJM shows that people fear for their card data when paying. We added card verification, clear “Checking the card” and “Making the payment” statuses and a receipt."
    ]
   ],
   "results": [
    [
     [
      "36,75 млн",
      "36.75M"
     ],
     [
      "человек нуждаются в помощи, а пользуются ей только 2%",
      "people need help, while only 2% use it"
     ]
    ],
    [
     [
      "2–3 клика",
      "2–3 taps"
     ],
     [
      "от запуска приложения до консультации со специалистом",
      "from opening the app to a consultation with a specialist"
     ]
    ],
    [
     [
      "57",
      "57"
     ],
     [
      "экранов и состояний спроектировано: от регистрации до чека и статей",
      "screens and states designed: from sign-up to a receipt and articles"
     ]
    ]
   ],
   "wb": [],
   "learn": [
    "Человеку в стрессе нужен предсказуемый путь. Поэтому сначала я проектировал состояния ожидания, ошибки и подтверждения, и только потом оформление: статус «Проверяем карту» или «Врач скоро подключится» часто важнее красивого экрана.",
    "A person under stress needs a predictable path. So I designed waiting, error and confirmation states first and the styling second: a status like “Checking the card” or “The doctor will join shortly” often matters more than a pretty screen."
   ],
   "trade": [
   ]
  }
 }
];

/* эксперименты (лайтбокс); shots: [seed-картинки, RU, EN] */
window.EXPS = [
        {
          tRu: "Rolex: история бренда — концепт",
          tEn: "Rolex: brand history — concept",
          dRu: "Концепт лендинга об истории Rolex: оранжево-графитовая палитра, вытянутая типографика Oswald и Morganite и авторские иллюстрации часов и основателя, нарисованные в Figma.",
          dEn: "A landing page concept about the history of Rolex: an orange-and-graphite palette, tall Oswald and Morganite typography and custom illustrations of the watches and the founder, drawn in Figma.",
          shots: [
            ["images/exp-1-1.webp", "Обложка презентации", "Presentation cover"],
            ["images/exp-1-2.webp", "Типографика", "Typography"],
            ["images/exp-1-3.webp", "Прототип", "Prototype"],
            ["images/exp-1-4.webp", "Лендинг: первый экран", "Landing: hero"],
            ["images/exp-1-5.webp", "Лендинг: основатель", "Landing: the founder"],
            ["images/exp-1-6.webp", "Лендинг: качество и популярная линия", "Landing: quality and popular line"],
            ["images/exp-1-7.webp", "Лендинг: каталог и Daytona", "Landing: catalog and Daytona"],
            ["images/exp-1-8.webp", "Иллюстрации", "Illustrations"],
            ["images/exp-1-9.webp", "Финальный слайд", "Final slide"],
          ],
        },
        {
          tRu: "3D-комната в стиле «Звёздных войн»",
          tEn: "3D room in the style of Star Wars",
          dRu: "Концепт 3D-комнаты для фанатов «Звёздных войн»: безопасное и вдохновляющее убежище для любителей саги. Красно-белая палитра, авторские 3D-объекты (кресло, световые мечи, ноутбук, робот-пылесос), мудборд и clay-рендер.",
          dEn: "A 3D room concept for Star Wars fans: a safe and inspiring haven for saga lovers. A red-and-white palette, custom 3D objects (an armchair, lightsabers, a laptop, a robot vacuum), a mood board and a clay render.",
          shots: [
            ["images/exp-2-1.webp?v=1794896802", "Обложка проекта", "Project cover"],
            ["images/exp-2-2.webp?v=1794896802", "О проекте", "About the project"],
            ["images/exp-2-3.webp?v=1794896802", "3D-объекты", "3D objects"],
            ["images/exp-2-4.webp?v=1794896802", "Мудборд", "Mood board"],
            ["images/exp-2-5.webp?v=1794896802", "Clay-рендер", "Clay render"]
          ]
        },
        {
          tRu: "Магические шахматы",
          tEn: "Magic Chess",
          dRu: "Концепт мобильной игры: шахматы с заклинаниями за энергию — заморозка, телепорт и щит. Подбор соперника, игровое поле с подсказками ходов, победа и отдельный экран наград: ежедневные подарки, сундуки и задания. Стиль — сочный «желейный» интерфейс с объёмными кнопками и тремя валютами: энергия, монеты и рубины.",
          dEn: "A mobile game concept: chess with spells that cost energy — freeze, teleport and shield. Matchmaking, a board with move hints, the victory screen and a separate rewards screen with daily gifts, chests and quests. The style is a juicy jelly-like interface with chunky buttons and three currencies: energy, coins and rubies.",
          shots: [
            ["images/exp-3-1.webp?v=1794473889", "Главная и подбор соперника", "Home and matchmaking"],
            ["images/exp-3-2.webp?v=1794473889", "Партия и заклинание «Заморозка»", "The match and the Freeze spell"],
            ["images/exp-3-3.webp?v=1794473889", "Победа и ежедневные награды", "Victory and daily rewards"],
            ["images/exp-3-4.webp?v=1794473889", "Задания и магазин", "Quests and shop"],
          ],
        },
        {
          tRu: "Платформа заявок для менеджеров",
          tEn: "Request platform for managers",
          dRu: "Концепт мобильного приложения для менеджеров, которые обрабатывают заявки на доставку: сводка дня, звонок клиенту, подбор курьера, перенос перезвона, уведомления и профиль. Светлый мягкий интерфейс с крупными цифрами и одним оранжевым акцентом; основной сценарий собран в три шага: позвонить, назначить курьера, перенести перезвон.",
          dEn: "A concept of a mobile app for managers who process delivery requests: a daily summary, calling the client, picking a courier, rescheduling a callback, notifications and a profile. A soft light interface with large numbers and a single orange accent; the main flow is built in three steps: call, assign a courier, reschedule the callback.",
          shots: [
            ["images/exp-4-1.webp?v=1794898813", "Ключевые экраны", "Key screens"],
            ["images/exp-4-2.webp?v=1794898813", "Сценарий в три шага", "A three-step flow"],
            ["images/exp-4-3.webp?v=1794898813", "Перенос перезвона и подтверждение", "Callback scheduling and confirmation"],
            ["images/exp-4-4.webp?v=1794898813", "Уведомления и профиль", "Notifications and profile"],
          ],
        },
      ];
