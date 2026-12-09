export type SkillGroup = {
  title: string
  items: string[]
  note?: string
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: [
      'Vue 3',
      'Nuxt',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS/SCSS',
      'адаптивная вёрстка',
      'React',
    ],
    note: 'То, на чём чаще всего собираю и сопровождаю боевые интерфейсы.',
  },
  {
    title: 'AI / LLM',
    items: [
      'AI-assisted development',
      'prompt engineering',
      'tool calling',
      'AI orchestration',
      'ChatGPT',
      'Cursor',
      'Kiro',
      'GitHub Copilot',
      'Ollama',
      'ComfyUI',
      'Stable Diffusion',
      'генерация изображений',
      'генерация видео',
    ],
    note: 'Не «магия», а рабочий контур: код, картинки и видео — от постановки задачи до проверки результата.',
  },
  {
    title: 'Хостинг / серверы',
    items: [
      'хостинг',
      'серверы',
      'DNS',
      'SSL-сертификаты',
      'размещение сайтов',
      'подключение доменов',
    ],
    note: 'Довожу сайт до рабочего адреса: от DNS и SSL до полной настройки на хостинге и сервере.',
  },
  {
    title: 'Дизайн / визуал',
    items: ['Figma', 'Photoshop', 'Illustrator', 'AI-изображения', 'AI-видео'],
    note: 'Макеты и интерфейсы в Figma, графика в Photoshop и Illustrator, визуал и ролики — с нейросетями.',
  },
  {
    title: 'Backend',
    items: ['Node.js', 'NestJS', 'REST API', 'Python'],
  },
  {
    title: 'Базы данных',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    title: 'CMS',
    items: ['Bitrix', 'WordPress', 'OpenCart', 'PHP'],
  },
  {
    title: 'DevOps / инструменты',
    items: ['Docker', 'Git', 'GitHub', 'ESLint', 'Browser DevTools'],
  },
  {
    title: 'SEO / Яндекс / аналитика',
    items: [
      'SEO',
      'метатеги',
      'Яндекс Вебмастер',
      'Яндекс Метрика',
      'Яндекс Директ',
      'Яндекс Бизнес',
      'Яндекс Карты',
      'Яндекс API',
      'llms.txt',
    ],
    note: 'От индексации и карточки компании до карт и рекламы в Директе — плюс llms.txt, чтобы сайт был понятен и людям, и LLM-агентам.',
  },
]
