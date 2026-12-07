import type { Lang } from '../models/portfolio.models';

/* --------------------------------------------------------------------------
 * English is the source dictionary; every other language must match its shape
 * (enforced by the `Dictionary` type), so no visible string can be forgotten.
 * ------------------------------------------------------------------------ */
const EN = {
  meta: {
    title: 'Surushi Qalandar — Frontend Developer',
    description:
      'Surushi Qalandar — Frontend Developer from Tajikistan building modern, scalable and interactive web applications with Angular, React.js and TypeScript.',
  },
  a11y: {
    skip: 'Skip to content',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    language: 'Language',
    backToTop: 'Back to top',
    portrait: 'Portrait of Surushi Qalandar',
  },
  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    skills: 'Skills',
    projects: 'Projects',
    contact: 'Contact',
    cta: "Let's talk",
  },
  loader: { label: 'Loading portfolio' },
  hero: {
    greeting: "Hello, I'm Surushi",
    role: 'Frontend Developer',
    description:
      'I build modern, scalable, and interactive web applications with a strong focus on performance, functionality, and exceptional user experiences.',
    ctaWork: 'Explore My Work',
    ctaContact: 'Contact Me',
    scroll: 'Scroll to explore',
    location: 'Tajikistan',
    experience: 'Years of experience',
    company: 'Currently at',
  },
  about: {
    eyebrow: 'About me',
    title: 'Beyond The Code.',
    paragraphs: [
      "I'm Surushi Qalandar, a Frontend Developer passionate about creating modern digital experiences. My professional journey includes working on banking applications, CRM platforms, corporate systems, and independent digital products.",
      'I enjoy transforming complex ideas into clean, functional, and visually engaging interfaces.',
      'I continuously explore modern technologies, improve my engineering skills, and build products that solve real problems.',
    ],
    facts: {
      location: 'Location',
      locationValue: 'Tajikistan',
      experience: 'Experience',
      experienceValue: '3+ years',
      company: 'Company',
      languages: 'Languages',
    },
    languages: [
      { name: 'Tajik', level: 'Native' },
      { name: 'English', level: 'Basic · Technical documentation' },
      { name: 'Russian', level: '' },
    ],
    journeyTitle: 'The journey so far',
    journey: [
      { label: 'SoftClub Academy', text: 'Programming education — the foundation.' },
      { label: 'FLY.TJ · 2024', text: 'React.js interfaces for FLY.TJ and business.fly.tj.' },
      { label: 'MDO Furuz · Oct 2024 →', text: 'Angular banking applications and FuruzCRM.' },
    ],
    portraitBadge: 'Frontend Developer',
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Where I make an impact.',
    lead: 'Building products that real users rely on every day — from banking systems to travel platforms.',
    present: 'Present',
    current: 'Current',
    items: {
      mdo: {
        role: 'Frontend Developer',
        period: 'October 2024 — Present',
        points: [
          'Developing banking applications using Angular',
          'Working on FuruzCRM',
          'Developing Deposit and Exchange Rate modules',
          'Corporate CRM functionality',
          'REST API integration',
          'UI optimization',
          'Performance improvements',
          'Code refactoring',
        ],
      },
      fly: {
        role: 'Frontend Developer',
        period: '2024',
        points: [
          'Developing interfaces using React.js',
          'Working on FLY.TJ',
          'Developing business.fly.tj corporate modules',
          'Responsive interfaces',
          'API integration',
        ],
      },
    },
  },
  skills: {
    eyebrow: 'Skills',
    title: 'The toolkit behind the work.',
    lead: 'Technologies I use to design, build and ship reliable products — from interface to database.',
    groups: {
      frontend: 'Frontend',
      state: 'State Management',
      ui: 'UI Libraries',
      backend: 'Backend',
      database: 'Database',
      tools: 'Tools',
      api: 'API',
    },
  },
  projects: {
    eyebrow: 'Featured projects',
    title: 'Selected work.',
    lead: 'A selection of products I have worked on — from enterprise banking systems to independent ideas.',
    tech: 'Technology',
    items: {
      furuz: {
        category: 'Banking CRM system',
        description:
          'A banking CRM platform featuring customer management, deposits, exchange rates, card transactions, and corporate functionality.',
      },
      sayohon: {
        category: 'Travel platform',
        description:
          'A platform connecting people through group trips, travel opportunities, communication, and shared journeys.',
      },
      buzines: {
        category: 'AI business platform',
        description:
          'An AI-powered business management platform for managing employees, tasks, roles, and business workflows.',
      },
      workforce: {
        category: 'Workforce platform',
        description:
          'A workforce management platform for employee activities, field operations, salaries, and offline environments.',
      },
      adolat: {
        category: 'AI Project',
        description: 'An independent project related to artificial intelligence.',
      },
    },
  },
  education: {
    eyebrow: 'Education',
    title: 'Always learning.',
    items: {
      softclub: { title: 'SoftClub Academy', subtitle: 'Programming Education', tag: 'Academy' },
      university: {
        title: 'International Tourism and Entrepreneurship',
        subtitle: 'Third-year distance-learning student',
        tag: 'University',
      },
      accounting: { title: 'Accounting / Bookkeeping', subtitle: 'Certificate', tag: 'Certificate' },
    },
  },
  contact: {
    eyebrow: 'Contact',
    titleA: 'Have an Idea?',
    titleB: "Let's Build Something Great.",
    lead: 'Tell me about your product, your team or your idea — I will be glad to hear from you.',
    email: 'Email',
    phone: 'Phone',
    telegram: 'Telegram',
    location: 'Location',
    locationValue: 'Tajikistan',
    copy: 'Copy email',
    copied: 'Copied!',
    copyFailed: 'Copy failed',
    openTelegram: 'Open Telegram',
    form: {
      title: 'Send a message',
      name: 'Your name',
      namePh: 'John Doe',
      email: 'Your email (optional)',
      emailPh: 'you@example.com',
      message: 'Message',
      messagePh: 'Tell me about your project…',
      channel: 'Send via',
      submitTelegram: 'Send via Telegram',
      submitWhatsapp: 'Send via WhatsApp',
      note: 'Your message opens in Telegram or WhatsApp, ready to send. It is only sent when you press Send there.',
      opened: 'The app should now be open with your message ready, and it is also copied to your clipboard. Press Send there to deliver it.',
      errors: {
        nameRequired: 'Please enter your name.',
        nameShort: 'The name is too short.',
        emailRequired: 'Please enter your email.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please write a message.',
        messageShort: 'The message should be at least 10 characters.',
      },
    },
  },
  footer: {
    built: 'Designed & built with Angular and Three.js',
    rights: 'All rights reserved.',
  },
};

export type Dictionary = typeof EN;

const RU: Dictionary = {
  meta: {
    title: 'Суруши Каландар — Frontend-разработчик',
    description:
      'Суруши Каландар — Frontend-разработчик из Таджикистана. Создаю современные, масштабируемые и интерактивные веб-приложения на Angular, React.js и TypeScript.',
  },
  a11y: {
    skip: 'Перейти к содержимому',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    toLight: 'Включить светлую тему',
    toDark: 'Включить тёмную тему',
    language: 'Язык',
    backToTop: 'Наверх',
    portrait: 'Портрет Суруши Каландар',
  },
  nav: {
    home: 'Главная',
    about: 'Обо мне',
    experience: 'Опыт',
    skills: 'Навыки',
    projects: 'Проекты',
    contact: 'Контакты',
    cta: 'Связаться',
  },
  loader: { label: 'Загрузка портфолио' },
  hero: {
    greeting: 'Привет, я Суруши',
    role: 'Frontend-разработчик',
    description:
      'Я создаю современные, масштабируемые и интерактивные веб-приложения с упором на производительность, функциональность и исключительный пользовательский опыт.',
    ctaWork: 'Мои работы',
    ctaContact: 'Связаться со мной',
    scroll: 'Листайте дальше',
    location: 'Таджикистан',
    experience: 'Лет опыта',
    company: 'Сейчас в',
  },
  about: {
    eyebrow: 'Обо мне',
    title: 'Больше, чем код.',
    paragraphs: [
      'Я Суруши Каландар — Frontend-разработчик, увлечённый созданием современных цифровых продуктов. Мой профессиональный путь включает работу над банковскими приложениями, CRM-платформами, корпоративными системами и собственными цифровыми продуктами.',
      'Мне нравится превращать сложные идеи в чистые, функциональные и визуально привлекательные интерфейсы.',
      'Я постоянно изучаю современные технологии, развиваю инженерные навыки и создаю продукты, которые решают реальные задачи.',
    ],
    facts: {
      location: 'Локация',
      locationValue: 'Таджикистан',
      experience: 'Опыт',
      experienceValue: '3+ года',
      company: 'Компания',
      languages: 'Языки',
    },
    languages: [
      { name: 'Таджикский', level: 'Родной' },
      { name: 'Английский', level: 'Базовый · Техническая документация' },
      { name: 'Русский', level: '' },
    ],
    journeyTitle: 'Мой путь',
    journey: [
      { label: 'SoftClub Academy', text: 'Обучение программированию — фундамент.' },
      { label: 'FLY.TJ · 2024', text: 'Интерфейсы на React.js для FLY.TJ и business.fly.tj.' },
      { label: 'MDO Furuz · окт. 2024 →', text: 'Банковские приложения на Angular и FuruzCRM.' },
    ],
    portraitBadge: 'Frontend-разработчик',
  },
  experience: {
    eyebrow: 'Опыт',
    title: 'Где я создаю ценность.',
    lead: 'Создаю продукты, которыми люди пользуются каждый день, — от банковских систем до туристических платформ.',
    present: 'Настоящее время',
    current: 'Сейчас',
    items: {
      mdo: {
        role: 'Frontend-разработчик',
        period: 'Октябрь 2024 — настоящее время',
        points: [
          'Разработка банковских приложений на Angular',
          'Работа над FuruzCRM',
          'Разработка модулей «Депозиты» и «Курсы валют»',
          'Функциональность корпоративной CRM',
          'Интеграция REST API',
          'Оптимизация интерфейса',
          'Повышение производительности',
          'Рефакторинг кода',
        ],
      },
      fly: {
        role: 'Frontend-разработчик',
        period: '2024',
        points: [
          'Разработка интерфейсов на React.js',
          'Работа над FLY.TJ',
          'Разработка корпоративных модулей business.fly.tj',
          'Адаптивные интерфейсы',
          'Интеграция API',
        ],
      },
    },
  },
  skills: {
    eyebrow: 'Навыки',
    title: 'Инструменты моей работы.',
    lead: 'Технологии, с помощью которых я проектирую, разрабатываю и запускаю надёжные продукты — от интерфейса до базы данных.',
    groups: {
      frontend: 'Frontend',
      state: 'Управление состоянием',
      ui: 'UI-библиотеки',
      backend: 'Backend',
      database: 'Базы данных',
      tools: 'Инструменты',
      api: 'API',
    },
  },
  projects: {
    eyebrow: 'Избранные проекты',
    title: 'Избранные работы.',
    lead: 'Проекты, над которыми я работал, — от корпоративных банковских систем до собственных идей.',
    tech: 'Технологии',
    items: {
      furuz: {
        category: 'Банковская CRM-система',
        description:
          'Банковская CRM-платформа: управление клиентами, депозиты, курсы валют, операции по картам и корпоративная функциональность.',
      },
      sayohon: {
        category: 'Туристическая платформа',
        description:
          'Платформа, объединяющая людей через групповые поездки, возможности для путешествий, общение и совместные путешествия.',
      },
      buzines: {
        category: 'AI-платформа для бизнеса',
        description:
          'Платформа управления бизнесом на основе ИИ: сотрудники, задачи, роли и бизнес-процессы.',
      },
      workforce: {
        category: 'Управление персоналом',
        description:
          'Платформа управления персоналом: деятельность сотрудников, выездные операции, зарплаты и работа в офлайн-среде.',
      },
      adolat: {
        category: 'AI-проект',
        description: 'Собственный проект, связанный с искусственным интеллектом.',
      },
    },
  },
  education: {
    eyebrow: 'Образование',
    title: 'Всегда учусь.',
    items: {
      softclub: { title: 'SoftClub Academy', subtitle: 'Обучение программированию', tag: 'Академия' },
      university: {
        title: 'Международный туризм и предпринимательство',
        subtitle: 'Студент 3-го курса, заочное обучение',
        tag: 'Университет',
      },
      accounting: { title: 'Бухгалтерский учёт', subtitle: 'Сертификат', tag: 'Сертификат' },
    },
  },
  contact: {
    eyebrow: 'Контакты',
    titleA: 'Есть идея?',
    titleB: 'Давайте создадим что-то великое.',
    lead: 'Расскажите о своём продукте, команде или идее — буду рад вашему сообщению.',
    email: 'Почта',
    phone: 'Телефон',
    telegram: 'Telegram',
    location: 'Локация',
    locationValue: 'Таджикистан',
    copy: 'Скопировать почту',
    copied: 'Скопировано!',
    copyFailed: 'Не удалось скопировать',
    openTelegram: 'Открыть Telegram',
    form: {
      title: 'Написать сообщение',
      name: 'Ваше имя',
      namePh: 'Иван Иванов',
      email: 'Ваша почта (необязательно)',
      emailPh: 'you@example.com',
      message: 'Сообщение',
      messagePh: 'Расскажите о своём проекте…',
      channel: 'Отправить через',
      submitTelegram: 'Отправить в Telegram',
      submitWhatsapp: 'Отправить в WhatsApp',
      note: 'Сообщение откроется в Telegram или WhatsApp уже готовым. Оно будет отправлено, только когда вы нажмёте «Отправить» там.',
      opened: 'Приложение должно было открыться с готовым сообщением, оно также скопировано в буфер обмена. Нажмите «Отправить» там.',
      errors: {
        nameRequired: 'Пожалуйста, введите имя.',
        nameShort: 'Имя слишком короткое.',
        emailRequired: 'Пожалуйста, введите почту.',
        emailInvalid: 'Введите корректный адрес почты.',
        messageRequired: 'Пожалуйста, напишите сообщение.',
        messageShort: 'Сообщение должно содержать не менее 10 символов.',
      },
    },
  },
  footer: {
    built: 'Дизайн и разработка на Angular и Three.js',
    rights: 'Все права защищены.',
  },
};

const TJ: Dictionary = {
  meta: {
    title: 'Сурушӣ Қаландар — Frontend-барномасоз',
    description:
      'Сурушӣ Қаландар — Frontend-барномасоз аз Тоҷикистон. Барномаҳои вебии муосир, миқёспазир ва интерактивӣ бо Angular, React.js ва TypeScript месозам.',
  },
  a11y: {
    skip: 'Гузариш ба мундариҷа',
    openMenu: 'Кушодани меню',
    closeMenu: 'Пӯшидани меню',
    toLight: 'Мавзӯи равшан',
    toDark: 'Мавзӯи торик',
    language: 'Забон',
    backToTop: 'Ба боло',
    portrait: 'Сурати Сурушӣ Қаландар',
  },
  nav: {
    home: 'Асосӣ',
    about: 'Дар бораи ман',
    experience: 'Таҷриба',
    skills: 'Малакаҳо',
    projects: 'Лоиҳаҳо',
    contact: 'Тамос',
    cta: 'Тамос гиред',
  },
  loader: { label: 'Боркунии портфолио' },
  hero: {
    greeting: 'Салом, ман Сурушӣ',
    role: 'Frontend-барномасоз',
    description:
      'Ман барномаҳои вебии муосир, миқёспазир ва интерактивӣ месозам, ки ба самаранокӣ, функсионалнокӣ ва таҷрибаи олии корбар нигаронида шудаанд.',
    ctaWork: 'Корҳои ман',
    ctaContact: 'Тамос бо ман',
    scroll: 'Ба поён ҳаракат кунед',
    location: 'Тоҷикистон',
    experience: 'Соли таҷриба',
    company: 'Ҳоло дар',
  },
  about: {
    eyebrow: 'Дар бораи ман',
    title: 'Берун аз код.',
    paragraphs: [
      'Ман Сурушӣ Қаландар — Frontend-барномасоз ҳастам, ки ба эҷоди таҷрибаҳои муосири рақамӣ шавқу ҳавас дорам. Роҳи касбии ман кор бо барномаҳои бонкӣ, платформаҳои CRM, системаҳои корпоративӣ ва маҳсулоти мустақили рақамиро дар бар мегирад.',
      'Ба ман маъқул аст, ки ғояҳои мураккабро ба интерфейсҳои тоза, функсионалӣ ва аз ҷиҳати визуалӣ ҷолиб табдил диҳам.',
      'Ман пайваста технологияҳои муосирро меомӯзам, малакаҳои муҳандисии худро такмил медиҳам ва маҳсулоте месозам, ки мушкилоти воқеиро ҳал мекунанд.',
    ],
    facts: {
      location: 'Макон',
      locationValue: 'Тоҷикистон',
      experience: 'Таҷриба',
      experienceValue: '3+ сол',
      company: 'Ширкат',
      languages: 'Забонҳо',
    },
    languages: [
      { name: 'Тоҷикӣ', level: 'Модарӣ' },
      { name: 'Англисӣ', level: 'Ибтидоӣ · Ҳуҷҷатҳои техникӣ' },
      { name: 'Русӣ', level: '' },
    ],
    journeyTitle: 'Роҳи ман',
    journey: [
      { label: 'SoftClub Academy', text: 'Таҳсили барномасозӣ — пойдевор.' },
      { label: 'FLY.TJ · 2024', text: 'Интерфейсҳо бо React.js барои FLY.TJ ва business.fly.tj.' },
      { label: 'MDO Furuz · окт. 2024 →', text: 'Барномаҳои бонкӣ бо Angular ва FuruzCRM.' },
    ],
    portraitBadge: 'Frontend-барномасоз',
  },
  experience: {
    eyebrow: 'Таҷриба',
    title: 'Ҷое ки ман таъсир мерасонам.',
    lead: 'Маҳсулоте месозам, ки одамон ҳар рӯз истифода мебаранд — аз системаҳои бонкӣ то платформаҳои сайёҳӣ.',
    present: 'То имрӯз',
    current: 'Ҳозира',
    items: {
      mdo: {
        role: 'Frontend-барномасоз',
        period: 'Октябри 2024 — то имрӯз',
        points: [
          'Таҳияи барномаҳои бонкӣ бо Angular',
          'Кор дар FuruzCRM',
          'Таҳияи модулҳои «Пасандозҳо» ва «Қурби асъор»',
          'Функсияҳои CRM-и корпоративӣ',
          'Ҳамгироии REST API',
          'Беҳсозии интерфейс',
          'Баланд бардоштани самаранокӣ',
          'Рефакторинги код',
        ],
      },
      fly: {
        role: 'Frontend-барномасоз',
        period: '2024',
        points: [
          'Таҳияи интерфейсҳо бо React.js',
          'Кор дар FLY.TJ',
          'Таҳияи модулҳои корпоративии business.fly.tj',
          'Интерфейсҳои мутобиқшаванда',
          'Ҳамгироии API',
        ],
      },
    },
  },
  skills: {
    eyebrow: 'Малакаҳо',
    title: 'Абзорҳои кори ман.',
    lead: 'Технологияҳое, ки бо онҳо маҳсулоти боэътимодро тарҳрезӣ, таҳия ва ба кор медарорам — аз интерфейс то пойгоҳи додаҳо.',
    groups: {
      frontend: 'Frontend',
      state: 'Идоракунии ҳолат',
      ui: 'Китобхонаҳои UI',
      backend: 'Backend',
      database: 'Пойгоҳи додаҳо',
      tools: 'Абзорҳо',
      api: 'API',
    },
  },
  projects: {
    eyebrow: 'Лоиҳаҳои мунтахаб',
    title: 'Корҳои мунтахаб.',
    lead: 'Лоиҳаҳое, ки ман дар онҳо кор кардаам — аз системаҳои бонкии корпоративӣ то ғояҳои мустақил.',
    tech: 'Технологияҳо',
    items: {
      furuz: {
        category: 'Системаи CRM-и бонкӣ',
        description:
          'Платформаи CRM-и бонкӣ: идоракунии мизоҷон, пасандозҳо, қурби асъор, амалиётҳои кортӣ ва функсияҳои корпоративӣ.',
      },
      sayohon: {
        category: 'Платформаи сайёҳӣ',
        description:
          'Платформае, ки одамонро тавассути сафарҳои гурӯҳӣ, имкониятҳои сайёҳӣ, муошират ва сафарҳои муштарак мепайвандад.',
      },
      buzines: {
        category: 'Платформаи AI барои тиҷорат',
        description:
          'Платформаи идоракунии тиҷорат дар асоси зеҳни сунъӣ: кормандон, вазифаҳо, нақшҳо ва равандҳои корӣ.',
      },
      workforce: {
        category: 'Идоракунии кормандон',
        description:
          'Платформаи идоракунии кормандон: фаъолияти кормандон, амалиётҳои саҳроӣ, музди меҳнат ва кор дар муҳити офлайн.',
      },
      adolat: {
        category: 'Лоиҳаи AI',
        description: 'Лоиҳаи мустақил, ки ба зеҳни сунъӣ алоқаманд аст.',
      },
    },
  },
  education: {
    eyebrow: 'Таҳсилот',
    title: 'Ҳамеша меомӯзам.',
    items: {
      softclub: { title: 'SoftClub Academy', subtitle: 'Таҳсили барномасозӣ', tag: 'Академия' },
      university: {
        title: 'Сайёҳии байналмилалӣ ва соҳибкорӣ',
        subtitle: 'Донишҷӯи курси 3-юм, таҳсили ғоибона',
        tag: 'Донишгоҳ',
      },
      accounting: { title: 'Баҳисобгирии муҳосибӣ', subtitle: 'Сертификат', tag: 'Сертификат' },
    },
  },
  contact: {
    eyebrow: 'Тамос',
    titleA: 'Ғоя доред?',
    titleB: 'Биёед якҷоя чизи бузург созем.',
    lead: 'Дар бораи маҳсулот, даста ё ғояи худ нависед — аз паёми шумо шод мешавам.',
    email: 'Почтаи электронӣ',
    phone: 'Телефон',
    telegram: 'Telegram',
    location: 'Макон',
    locationValue: 'Тоҷикистон',
    copy: 'Нусха бардоштани почта',
    copied: 'Нусха бардошта шуд!',
    copyFailed: 'Нусха бардошта нашуд',
    openTelegram: 'Кушодани Telegram',
    form: {
      title: 'Паём фиристед',
      name: 'Номи шумо',
      namePh: 'Номи шумо',
      email: 'Почтаи шумо (ихтиёрӣ)',
      emailPh: 'you@example.com',
      message: 'Паём',
      messagePh: 'Дар бораи лоиҳаи худ нависед…',
      channel: 'Фиристодан тавассути',
      submitTelegram: 'Фиристодан ба Telegram',
      submitWhatsapp: 'Фиристодан ба WhatsApp',
      note: 'Паёми шумо дар Telegram ё WhatsApp тайёр кушода мешавад. Он танҳо вақте фиристода мешавад, ки шумо дар он ҷо «Фиристодан»-ро пахш кунед.',
      opened: 'Барнома бояд бо паёми тайёр кушода шуда бошад, паём инчунин нусха бардошта шуд. Дар он ҷо «Фиристодан»-ро пахш кунед.',
      errors: {
        nameRequired: 'Лутфан номи худро ворид кунед.',
        nameShort: 'Ном хеле кӯтоҳ аст.',
        emailRequired: 'Лутфан почтаи худро ворид кунед.',
        emailInvalid: 'Суроғаи дурусти почтаро ворид кунед.',
        messageRequired: 'Лутфан паём нависед.',
        messageShort: 'Паём бояд на камтар аз 10 аломат бошад.',
      },
    },
  },
  footer: {
    built: 'Тарҳ ва таҳия бо Angular ва Three.js',
    rights: 'Ҳамаи ҳуқуқҳо ҳифз шудаанд.',
  },
};

export const TRANSLATIONS: Record<Lang, Dictionary> = { en: EN, ru: RU, tj: TJ };

export const LANGUAGES: { code: Lang; label: string; htmlLang: string; ogLocale: string }[] = [
  { code: 'en', label: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
  { code: 'ru', label: 'RU', htmlLang: 'ru', ogLocale: 'ru_RU' },
  { code: 'tj', label: 'TJ', htmlLang: 'tg', ogLocale: 'tg_TJ' },
];
