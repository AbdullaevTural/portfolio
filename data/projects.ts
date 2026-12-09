export type Project = {
  slug: string
  title: string
  summary: string
  problem: string
  decisions: string[]
  outcome: string
  tech: string[]
  demo: string | null
  github: string | null
  /** Real project screenshot only. Never invent or substitute unrelated images. */
  image: string | null
  featured: boolean
  accent: string
}

export const projects: Project[] = [
  {
    slug: 'adenura',
    title: 'Adenura',
    summary:
      'Своя AI/SaaS-платформа для сервисного бизнеса: CRM, запись и AI, который ходит в реальные данные, а не болтает в вакууме.',
    problem:
      'Нужна была не демо-игрушка, а система для живого сервиса: несколько клиентов, бронь, сотрудники и AI, который умеет вызывать бизнес-инструменты.',
    decisions: [
      'Собрал multi-tenant архитектуру и REST API на NestJS + TypeScript',
      'PostgreSQL + Drizzle ORM, Docker, интеграция с Telegram',
      'Оркестрация LLM и tool calling: услуги, сотрудники, слоты и бронирования',
      'Автотесты, архитектурные решения и ADR — чтобы система росла без хаоса',
    ],
    outcome:
      'Платформа растёт как боевой продукт: AI завязан на API и бизнес-логику, а не на отдельный чат «для галочки».',
    tech: [
      'NestJS',
      'TypeScript',
      'PostgreSQL',
      'Drizzle ORM',
      'Docker',
      'Telegram',
      'LLM',
      'tool calling',
    ],
    demo: null,
    github: null,
    image: null,
    featured: true,
    accent: '#7C9CFF',
  },
  {
    slug: 'arnodrive',
    title: 'ArnoDrive',
    summary:
      'С нуля сделал и запустил сайт парка: водители подключаются к Яндекс.Такси через понятную витрину.',
    problem:
      'Нужно было быстро выйти в прод с заявками, адаптивном, SEO и картами — от макета до работающего сайта.',
    decisions: [
      'Фронтенд на Vue и связка с WordPress REST API',
      'Формы заявок, мобильная вёрстка, SEO и Яндекс Карты',
      'Яндекс Вебмастер, Метрика и llms.txt для поиска и LLM-агентов',
      'Макеты в Figma; ускорил разработку с Kiro, ChatGPT и Copilot, баннер собрал с AI-видео',
    ],
    outcome: 'Сайт живёт в проде: https://arnodrive.ru/',
    tech: ['Vue', 'WordPress REST API', 'SEO', 'llms.txt', 'Figma', 'AI-assisted'],
    demo: 'https://arnodrive.ru/',
    github: null,
    image: null,
    featured: true,
    accent: '#F5C518',
  },
  {
    slug: 'olgaarno',
    title: 'OlgaArno',
    summary:
      'Предвыборный сайт кандидата: собрал и выкатил за 4 дня в рамках согласованного объёма.',
    problem:
      'Срок поджимал: нужен был аккуратный агитационный сайт с формами, адаптивном, анимациями и базовым SEO.',
    decisions: [
      'Vue-фронтенд с мобильной вёрсткой и формами обратной связи',
      'Анимации, SEO, Вебмастер, Метрика и llms.txt',
      'Ускорил сборку с Kiro, ChatGPT и GitHub Copilot — без потери контроля над кодом',
    ],
    outcome: 'В проде: https://olgaarno.ru/ — уложился в 4 дня по согласованному с клиентом объёму.',
    tech: ['Vue', 'SEO', 'llms.txt', 'AI-assisted'],
    demo: 'https://olgaarno.ru/',
    github: null,
    image: null,
    featured: true,
    accent: '#C4A35A',
  },
  {
    slug: 'vitremont',
    title: 'Vitremont.ru',
    summary:
      'Прошлый кейс (2019–2022): долгое сопровождение коммерческого сайта — стили, модули, хостинг и SSL. Сейчас проект не веду.',
    problem:
      'Сайт уже работал на клиентов — нельзя было «сломать прод», пока правишь внешний вид и инфраструктуру.',
    decisions: [
      'Аккуратно дорабатывал стили и модули',
      'Настроил хостинг и SSL',
      'Следил за метриками и стабильностью продакшена',
    ],
    outcome:
      'Сопровождение завершено в 2022 году — к текущему состоянию сайта отношения не имею. Историческая ссылка: https://vitremont.ru',
    tech: ['WordPress', 'CSS', 'PHP', 'SEO'],
    demo: null,
    github: null,
    image: null,
    featured: false,
    accent: '#E8A317',
  },
  {
    slug: 'interno',
    title: 'Versel Interno',
    summary: 'Адаптивный лендинг интерьерного дизайна на Vue.',
    problem: 'Нужен был презентабельный лендинг с чистой раскладкой и мобильной вёрсткой.',
    decisions: [
      'Собрал секции вокруг визуала пространства',
      'Адаптив от мобильного breakpoint вверх',
    ],
    outcome: 'Demo: https://project-vue-interno.vercel.app/',
    tech: ['Vue.js', 'CSS', 'Responsive'],
    demo: 'https://project-vue-interno.vercel.app/',
    github: null,
    image: null,
    featured: false,
    accent: '#C4A484',
  },
  {
    slug: 'portfolio',
    title: 'Portfolio (Next.js)',
    summary: 'Предыдущая версия портфолио на Next.js; развитие продолжается в текущем Nuxt-проекте.',
    problem: 'Нужна была собственная витрина с темой, анимациями и формой связи.',
    decisions: [
      'Next.js, Tailwind, анимации и API-интеграции',
      'Светлая/тёмная тема',
    ],
    outcome: 'Demo: https://portfolio-eight-ecru-17.vercel.app/',
    tech: ['Next.js', 'React', 'Tailwind'],
    demo: 'https://portfolio-eight-ecru-17.vercel.app/',
    github: null,
    image: null,
    featured: false,
    accent: '#8FA3B8',
  },
  {
    slug: 'meteo',
    title: 'Meteo',
    summary: 'Погодное приложение на Vue с геолокацией и поиском по городам.',
    problem: 'Небольшой Vue-продукт с внешним API и понятным UI текущего состояния погоды.',
    decisions: [
      'Геолокация и поиск по городам',
      'Фокус на состоянии «сейчас»',
    ],
    outcome: 'Demo: https://meteo-delta.vercel.app/',
    tech: ['Vue.js', 'API', 'CSS'],
    demo: 'https://meteo-delta.vercel.app/',
    github: null,
    image: null,
    featured: false,
    accent: '#6E9BB8',
  },
  {
    slug: 'auth',
    title: 'Авторизация',
    summary: 'Регистрация и вход с хранением пользователей в MongoDB.',
    problem: 'Нужен был полный цикл: форма, валидация, запись в БД и проверка учётки.',
    decisions: [
      'Клиентские формы на JavaScript',
      'Хранение пользователей в MongoDB',
    ],
    outcome: 'Demo: https://user-auth-lyart.vercel.app/',
    tech: ['HTML', 'JavaScript', 'MongoDB'],
    demo: 'https://user-auth-lyart.vercel.app/',
    github: null,
    image: null,
    featured: false,
    accent: '#A3B18A',
  },
  {
    slug: 'project-roll',
    title: 'Project Roll',
    summary: 'Интерактивная страница с анимациями и кроссбраузерной вёрсткой.',
    problem: 'Экспериментальная страница с motion без тяжёлого фреймворка.',
    decisions: [
      'Анимации на CSS/JS',
      'Проверка в нескольких браузерах',
    ],
    outcome: 'https://abdullaevtural.github.io/project_roll/',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://abdullaevtural.github.io/project_roll/',
    github: 'https://github.com/abdullaevtural/project_roll',
    image: null,
    featured: false,
    accent: '#D4A373',
  },
  {
    slug: 'todo',
    title: 'To Do List',
    summary: 'Список задач на Vue с LocalStorage.',
    problem: 'CRUD-состояния задач и фильтры с сохранением локально.',
    decisions: [
      'Модель задач с фильтрами',
      'LocalStorage для переживания перезагрузки',
    ],
    outcome: 'Demo: https://todo-list-zgy8.vercel.app/',
    tech: ['Vue.js', 'LocalStorage', 'CSS'],
    demo: 'https://todo-list-zgy8.vercel.app/',
    github: null,
    image: null,
    featured: false,
    accent: '#9CA3AF',
  },
  {
    slug: 'quizpage',
    title: 'Quizpage',
    summary: 'Интерактивный quiz на Vue с динамическими вопросами и подсчётом результатов.',
    problem: 'Учебный flow: вопрос → ответ → итог.',
    decisions: [
      'Динамические вопросы и счёт результатов',
      'Минимальный UI вокруг логики квиза',
    ],
    outcome: 'Учебный Vue-проект без публичного demo.',
    tech: ['Vue.js', 'JavaScript', 'CSS'],
    demo: null,
    github: null,
    image: null,
    featured: false,
    accent: '#78716C',
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}
