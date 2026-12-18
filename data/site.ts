export type LanguageSkill = {
  name: string
  level: string
}

export type PhoneContact = {
  href: string
  display: string
}

export type HrProfile = {
  employment: string
  workFormats: readonly string[]
  relocation: readonly string[]
  businessTrips: string
  salary: string
  citizenship: string
  workAuth: readonly string[]
  experienceLabel: string
  preferredContact: string
}

export const site = {
  psevdo: '2ral',
  name: 'Турал Абдуллаев',
  fullName: 'Абдуллаев Турал Фирдовси Оглы',
  shortName: 'Турал',
  greeting: 'Привет, я Турал',
  role: 'Frontend / AI Developer',
  company: 'Веб-агентство',
  headline: 'Делаю и сопровождаю коммерческие сайты — Vue, Nuxt и AI в повседневной работе.',
  summary:
    'Пишу на Vue 3, Nuxt и TypeScript. Дорабатываю живые проекты на Bitrix и WordPress, слежу за SEO и стабильностью в проде. Сайт довожу до боя сам: хостинг и серверы, DNS, SSL-сертификаты и полная настройка размещения — от первого подключения до рабочего адреса. Визуал тоже в контуре: изображения и видео через нейросети, графика в Photoshop и Illustrator, макеты в Figma. AI подключаю к требованиям, коду и ревью — финальную проверку всегда оставляю за собой.',
  focus:
    'Открыт к ролям, где нужен сильный frontend, спокойный запуск в прод и нормальная работа с AI: AI Developer, AI-assisted Frontend или Frontend с AI в процессе.',
  email: 'tural.abdullaev@mail.ru',
  phones: [
    { href: '+79095910091', display: '+7 (909) 591-00-91' },
    { href: '+994506752983', display: '+994 50 675 29 83' },
  ] as const satisfies readonly PhoneContact[],
  /** Primary phone for SEO / schema */
  phone: '+79095910091',
  phoneDisplay: '+7 (909) 591-00-91',
  telegram: '@Abd2ral',
  resumeHref: '/Tural_Abdullaev_Frontend_RU.pdf',
  resumeFilename: 'Tural_Abdullaev_Frontend_RU.pdf',
  socials: [
    { label: 'Email', href: 'mailto:tural.abdullaev@mail.ru' },
    { label: 'Telegram', href: 'https://t.me/Abd2ral' },
    { label: 'WhatsApp', href: 'https://wa.me/79095910091' },
    { label: 'GitHub', href: 'https://github.com/abdullaevtural' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCs4GDQFr0j6PboCcP3j7pZw' },
  ],
  languages: [
    { name: 'Русский', level: 'Родной' },
    { name: 'Азербайджанский', level: 'B1' },
    { name: 'Английский', level: 'A2' },
  ] as const satisfies readonly LanguageSkill[],
  hr: {
    employment: 'полная занятость',
    workFormats: ['удалённо', 'офис', 'гибрид'],
    relocation: ['Азербайджан', 'Москва'],
    businessTrips: 'не готов к командировкам',
    salary: '100 000 ₽ на руки',
    citizenship: 'Россия',
    workAuth: ['Азербайджан', 'Россия'],
    experienceLabel: 'опыт работы — 3 года',
    preferredContact: 'телефон / Telegram',
  } as const satisfies HrProfile,
  targetRoles: [
    'Frontend / AI Developer',
    'AI Developer',
    'AI-assisted Frontend Developer',
    'Frontend Developer',
    'Frontend Developer с AI',
  ],
  aiTools: [
    { name: 'Cursor', use: 'Агентный редактор для кода: правки по репозиторию, рефакторинг и отладка — с обязательной проверкой диффа перед коммитом.' },
    { name: 'Kiro', use: 'Помогаю формулировать требования, раскладывать архитектуру и писать код без хаоса в задачах.' },
    { name: 'ChatGPT', use: 'Разбираю сложные места, ищу причины багов, варианты решений и правлю формулировки.' },
    { name: 'GitHub Copilot', use: 'Ускоряет рутину в редакторе — я всё равно читаю и правлю то, что уходит в репозиторий.' },
    {
      name: 'Kling / Gemini / Nano Banana',
      use: 'Собираю изображения и видео через нейросети — для баннеров, презентаций и контента, когда нужна скорость без потери качества.',
    },
    {
      name: 'Ollama · ComfyUI · Stable Diffusion',
      use: 'Локально поднимаю модели и пайплайны: чаты, картинки, эксперименты без облака — когда важны приватность и контроль.',
    },
    {
      name: 'Figma · Photoshop · Illustrator',
      use: 'Делаю и дорабатываю макеты в Figma, правлю графику в Photoshop и Illustrator — чтобы дизайн и вёрстка сходились без сюрпризов.',
    },
  ],
  aiWorkflow: [
    'Требования',
    'Архитектура',
    'Декомпозиция',
    'Разработка с AI',
    'Ревью с AI',
    'Git diff',
    'ESLint',
    'DevTools',
    'Ручная проверка',
  ],
} as const

export const navLinks = [
  { label: 'Работы', href: '#work' },
  { label: 'AI', href: '#ai' },
  { label: 'Опыт', href: '#experience' },
  { label: 'Навыки', href: '#skills' },
  { label: 'Контакт', href: '#contact' },
] as const
