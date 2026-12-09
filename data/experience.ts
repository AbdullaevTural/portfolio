export type ExperienceHighlight = {
  title: string
  url?: string
  points: string[]
  result?: string
}

export type ExperienceItem = {
  period: string
  company: string
  location: string
  position: string
  description: string[]
  tech: string[]
  highlights?: ExperienceHighlight[]
}

export type Brand = {
  name: string
  url: string
  domain: string
  description: string
}

export const experience: ExperienceItem[] = [
  {
    period: 'Ноябрь 2024 — настоящее время',
    company: 'RealWeb / Racurs',
    location: 'Санкт-Петербург',
    position: 'Frontend / Web Developer',
    description: [
      'Делаю и сопровождаю коммерческие веб-проекты',
      'Собираю и дорабатываю страницы и frontend-компоненты',
      'Пишу на HTML/CSS/JavaScript, Vue/Nuxt и TypeScript',
      'Дорабатываю блоки в Bitrix, работаю с WordPress и другими CMS',
      'Чиню ошибки и существующую бизнес-логику',
      'Подключаю сайты к хостингу и серверам: DNS, SSL и полная настройка размещения',
      'Слежу за SEO и метаданными, автоматизирую рутину',
      'Размещаю и веду llms.txt для LLM-агентов',
      'Готовлю визуал через нейросети, правлю графику в Photoshop/Illustrator, макеты — в Figma',
      'Разбираю и рефакторю код с помощью AI — с ручной проверкой',
    ],
    tech: [
      'Vue',
      'Nuxt',
      'TypeScript',
      'JavaScript',
      'Bitrix',
      'WordPress',
      'SEO',
      'llms.txt',
      'DNS',
      'SSL',
      'Figma',
      'AI-assisted',
    ],
    highlights: [
      {
        title: 'Syngenta',
        url: 'https://www.syngenta.ru/',
        points: [
          'Участие в миграции с Drupal на Bitrix + Nuxt',
          'Разработка блоков: таблицы, баннеры, карточки, карусели, разводящие блоки',
          'Доработка landing pages и адаптация страниц в процессе миграции',
          'Работа с TypeScript/Nuxt',
        ],
      },
      {
        title: "Marc O'Polo",
        url: 'https://marc-o-polo.ru',
        points: [
          'Работа с контентом, скриптами и SEO',
          'Подготовка примерно 3–6 материалов в месяц с использованием AI',
          'Автоматизация массовых SEO-изменений и метаданных',
        ],
        result:
          'Автоматизирована массовая замена метаданных на 300+ страницах: вместо минимум недели вручную — 3–4 часа с написанием кода и проверкой.',
      },
      {
        title: 'Мосэнергосбыт',
        url: 'https://www.mosenergosbyt.ru/',
        points: [
          'Исправление frontend-логики формы выбора продукта с ошибкой формирования цены NaN',
        ],
      },
    ],
  },
  {
    period: 'Апрель 2019 — Май 2022',
    company: 'Vitremont',
    location: 'Санкт-Петербург',
    position: 'Администратор сайта',
    description: [
      'Настройка меню, навигации и дизайна',
      'Установка и настройка плагинов, форм обратной связи, чатов',
      'Мониторинг трафика (Google Analytics, Яндекс.Метрика)',
      'Техническая поддержка и публикация контента',
      'Резервное копирование и контроль серверов',
      'Сопровождение сайта завершено в 2022 году — дальше проект не веду',
    ],
    tech: ['JS', 'CSS', 'SEO', 'Яндекс.Метрика'],
  },
  {
    period: 'Август 2020 — Март 2021',
    company: 'Почта России',
    location: 'Санкт-Петербург',
    position: 'Специалист технической поддержки',
    description: [
      'Монтаж СКС и инженерных сетей',
      'Настройка активного сетевого оборудования',
      'Обслуживание телекоммуникационного оборудования',
      'Анализ и устранение аварийных ситуаций',
    ],
    tech: ['Cisco', 'TCP/IP', 'СКС'],
  },
  {
    period: 'Январь 2018 — Февраль 2024',
    company: 'Фриланс',
    location: 'Санкт-Петербург',
    position: 'ИТ-специалист / веб-разработчик',
    description: [
      'Сборка ПК, настройка ОС и ПО, удалённая поддержка',
      'Управление базами данных SQL, настройка сетей, закупка оборудования',
      'Создание и модификация сайтов: хостинг, сертификаты, метрики',
      'Адаптивная веб-разработка и разбор чужого кода',
      'Администрирование Windows/Linux, VPN, ЭЦП и CryptoPro по задачам',
    ],
    tech: ['SQL', 'Linux', 'Windows', 'HTML', 'CSS', 'JavaScript', 'CMS'],
  },
  {
    period: 'Март 2016 — Февраль 2018',
    company: 'Фриланс',
    location: 'Санкт-Петербург',
    position: 'Контент-менеджер',
    description: [
      'Создание и управление контентом во ВКонтакте и на сайтах',
      'Работа с CMS: OpenCart, WordPress, Bitrix',
      'Подбор и редактирование изображений и графики',
    ],
    tech: ['WordPress', 'OpenCart', 'Bitrix', 'Photoshop'],
  },
]

export const supportCompanies: Brand[] = [
  {
    name: 'Syngenta',
    url: 'https://www.syngenta.ru/',
    domain: 'syngenta.ru',
    description: 'Миграция Drupal → Bitrix + Nuxt, блоки и landing pages.',
  },
  {
    name: "Marc O'Polo",
    url: 'https://marc-o-polo.ru',
    domain: 'marc-o-polo.ru',
    description: 'Контент, SEO и автоматизация метаданных на 300+ страницах.',
  },
  {
    name: 'Мосэнергосбыт',
    url: 'https://www.mosenergosbyt.ru/',
    domain: 'mosenergosbyt.ru',
    description: 'Исправление frontend-логики формы и расчёта цены.',
  },
  {
    name: 'AFIN',
    url: 'https://afin.online/',
    domain: 'afin.online',
    description: 'Корпоративный сайт и презентация услуг.',
  },
  {
    name: 'BMW Боришоф',
    url: 'https://www.bmw-borishof.ru/',
    domain: 'bmw-borishof.ru',
    description: 'Сайт официального дилера BMW.',
  },
  {
    name: 'СИБУР',
    url: 'https://shop.sibur.ru/',
    domain: 'shop.sibur.ru',
    description: 'Интернет-магазин продукции СИБУР.',
  },
  {
    name: 'CARBO СИБУР',
    url: 'https://carbo.sibur.ru/',
    domain: 'carbo.sibur.ru',
    description: 'Промо-сайт продукта CARBO.',
  },
  {
    name: 'Bionorica',
    url: 'https://www.bionorica.ru/',
    domain: 'bionorica.ru',
    description: 'Информационный сайт фармацевтической компании.',
  },
  {
    name: 'Фитомуцил',
    url: 'https://fitomucil.ru/',
    domain: 'fitomucil.ru',
    description: 'Сайт бренда и информация о продукции.',
  },
  {
    name: 'Cold & Flu',
    url: 'https://cold-flu.ru/',
    domain: 'cold-flu.ru',
    description: 'Информационный сайт о средствах от простуды.',
  },
  {
    name: 'Relix Seeds',
    url: 'https://relixseeds.ru/',
    domain: 'relixseeds.ru',
    description: 'Каталог семян и товаров для сада.',
  },
  {
    name: 'PolyLab СИБУР',
    url: 'https://polylab.sibur.ru/',
    domain: 'polylab.sibur.ru',
    description: 'Сайт лабораторного проекта СИБУР.',
  },
  {
    name: 'Smart Build Service',
    url: 'https://smartbuildservice.ru/',
    domain: 'smartbuildservice.ru',
    description: 'Корпоративный сайт строительного сервиса.',
  },
  {
    name: 'Слово Мясника',
    url: 'https://slovo-myasnika.ru',
    domain: 'slovo-myasnika.ru',
    description: 'Сайт производителя мяса и мясных полуфабрикатов.',
  },
]

export const education = [
  {
    year: '2019',
    title: 'СПбГУТ им. проф. М.А. Бонч-Бруевича',
    faculty: 'ИСИТ — Информационные системы и технологии',
    degree: 'Высшее образование',
  },
]

export const certificates = [
  {
    year: '2024',
    title: 'Frontend-программист',
    issuer: 'GeekBrains',
  },
  {
    year: '2020',
    title: 'JavaScript/DOM/Интерфейсы',
    issuer: 'javascript.ru',
  },
  {
    year: '2018',
    title: 'CCNA Routing and Switching: Routing and Switching Essentials',
    issuer: 'Cisco',
  },
]
