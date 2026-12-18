import type { Brand, ExperienceItem } from '~/data/experience'
import { supportCompanies as brandsRu } from '~/data/experience'
import type { Project } from '~/data/projects'
import type { SkillGroup } from '~/data/skills'

export const siteEn = {
  psevdo: '2ral',
  name: 'Tural Abdullayev',
  fullName: 'Abdullayev Tural Firdovsi oğlu',
  shortName: 'Tural',
  greeting: "Hi, I'm Tural",
  role: 'Frontend / AI Developer',
  company: 'Digital agency',
  headline: 'I build and maintain commercial websites — Vue, Nuxt, and AI in day-to-day work.',
  summary:
    'I write in Vue 3, Nuxt, and TypeScript. I improve live Bitrix and WordPress projects and look after SEO and production stability. I take a site all the way to launch myself: hosting and servers, DNS, SSL certificates, and the full deployment setup — from the first connection to a working address. Visual work is in the same loop: images and video with neural networks, graphics in Photoshop and Illustrator, layouts in Figma. I use AI for requirements, code, and review — the final check always stays with me.',
  focus:
    'Open to roles that need a strong frontend, a calm production launch, and real work with AI: AI Developer, AI-assisted Frontend, or Frontend with AI in the process.',
  email: 'tural.abdullaev@mail.ru',
  phones: [
    { href: '+79095910091', display: '+7 (909) 591-00-91' },
    { href: '+994506752983', display: '+994 50 675 29 83' },
  ],
  phone: '+79095910091',
  phoneDisplay: '+7 (909) 591-00-91',
  telegram: '@Abd2ral',
  resumeHref: '/Tural_Abdullaev_Frontend_EN.pdf',
  resumeFilename: 'Tural_Abdullaev_Frontend_EN.pdf',
  socials: [
    { label: 'Email', href: 'mailto:tural.abdullaev@mail.ru' },
    { label: 'Telegram', href: 'https://t.me/Abd2ral' },
    { label: 'WhatsApp', href: 'https://wa.me/79095910091' },
    { label: 'GitHub', href: 'https://github.com/abdullaevtural' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCs4GDQFr0j6PboCcP3j7pZw' },
  ],
  languages: [
    { name: 'Russian', level: 'Native' },
    { name: 'Azerbaijani', level: 'B1' },
    { name: 'English', level: 'A2' },
  ],
  hr: {
    employment: 'full-time',
    workFormats: ['remote', 'on-site', 'hybrid'],
    relocation: ['Azerbaijan', 'Moscow'],
    businessTrips: 'not available for business trips',
    salary: '100 000 ₽ net',
    citizenship: 'Russia',
    workAuth: ['Azerbaijan', 'Russia'],
    experienceLabel: '3 years of experience',
    preferredContact: 'phone / Telegram',
  },
  targetRoles: [
    'Frontend / AI Developer',
    'AI Developer',
    'AI-assisted Frontend Developer',
    'Frontend Developer',
    'Frontend Developer with AI',
  ],
  aiTools: [
    {
      name: 'Cursor',
      use: 'Agent editor for the repo: edits, refactors, and debugging — I always check the diff before a commit.',
    },
    {
      name: 'Kiro',
      use: 'I use it to clarify requirements, lay out the architecture, and write code without turning the task into a mess.',
    },
    {
      name: 'ChatGPT',
      use: 'I use it to unpack hard spots, find why a bug happens, compare options, and tighten wording.',
    },
    {
      name: 'GitHub Copilot',
      use: 'Speeds up routine in the editor — I still read and fix whatever is about to land in the repo.',
    },
    {
      name: 'Kling / Gemini / Nano Banana',
      use: 'I put images and video together with neural networks — banners, decks, and content, when speed should not cost quality.',
    },
    {
      name: 'Ollama · ComfyUI · Stable Diffusion',
      use: 'Local models and pipelines: chat, images, experiments without the cloud — when privacy and control matter.',
    },
    {
      name: 'Figma · Photoshop · Illustrator',
      use: 'I build and adjust layouts in Figma and edit graphics in Photoshop and Illustrator so design and markup actually match.',
    },
  ],
  aiWorkflow: [
    'Requirements',
    'Architecture',
    'Breakdown',
    'Build with AI',
    'Review with AI',
    'Git diff',
    'ESLint',
    'DevTools',
    'Manual check',
  ],
}

export const skillsEn: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['Vue 3', 'Nuxt', 'JavaScript', 'TypeScript', 'HTML5', 'CSS/SCSS', 'responsive layout', 'React'],
    note: 'The stack I use most often to build and maintain live interfaces.',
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
      'image generation',
      'video generation',
    ],
    note: 'Not magic — a working loop: code, images, and video, from the task through to checking the result.',
  },
  {
    title: 'Hosting / servers',
    items: ['hosting', 'servers', 'DNS', 'SSL certificates', 'site deployment', 'domain setup'],
    note: 'I get a site to a working address: from DNS and SSL to a full setup on hosting and the server.',
  },
  {
    title: 'Design / visual',
    items: ['Figma', 'Photoshop', 'Illustrator', 'AI images', 'AI video'],
    note: 'Layouts and interfaces in Figma, graphics in Photoshop and Illustrator, visuals and clips — with neural networks.',
  },
  {
    title: 'Backend',
    items: ['Node.js', 'NestJS', 'REST API', 'Python'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    title: 'CMS',
    items: ['Bitrix', 'WordPress', 'OpenCart', 'PHP'],
  },
  {
    title: 'DevOps / tools',
    items: ['Docker', 'Git', 'GitHub', 'ESLint', 'Browser DevTools'],
  },
  {
    title: 'SEO / Yandex / analytics',
    items: [
      'SEO',
      'meta tags',
      'Yandex Webmaster',
      'Yandex Metrica',
      'Yandex Direct',
      'Yandex Business',
      'Yandex Maps',
      'Yandex API',
      'llms.txt',
    ],
    note: 'From indexing and the company card to maps and Direct ads — plus llms.txt, so the site is clear to people and to LLM agents.',
  },
]

export const experienceEn: ExperienceItem[] = [
  {
    period: 'November 2024 — present',
    company: 'Digital agency',
    location: 'Saint Petersburg',
    position: 'Frontend / Web Developer',
    description: [
      'I build and maintain commercial web projects',
      'I assemble and improve pages and frontend components',
      'I write in HTML/CSS/JavaScript, Vue/Nuxt, and TypeScript',
      'I extend Bitrix blocks and work with WordPress and other CMS',
      'I fix bugs and existing business logic',
      'I connect sites to hosting and servers: DNS, SSL, and full deployment setup',
      'I look after SEO and metadata and automate the routine',
      'I publish and maintain llms.txt for LLM agents',
      'I prepare visuals with neural networks, edit graphics in Photoshop/Illustrator, and layouts in Figma',
      'I read and refactor code with AI — then check it by hand',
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
          'Took part in the migration from Drupal to Bitrix + Nuxt',
          'Built blocks: tables, banners, cards, carousels, and section blocks',
          'Improved landing pages and adapted pages during the migration',
          'Worked with TypeScript/Nuxt',
        ],
      },
      {
        title: "Marc O'Polo",
        url: 'https://marc-o-polo.ru',
        points: [
          'Content, scripts, and SEO',
          'About 3–6 pieces a month, prepared with AI',
          'Automated bulk SEO changes and metadata',
        ],
        result:
          'Bulk metadata replacement across 300+ pages was automated: at least a week by hand became 3–4 hours, including writing the code and checking it.',
      },
      {
        title: 'Mosenergosbyt',
        url: 'https://www.mosenergosbyt.ru/',
        points: [
          'Fixed the frontend logic of a product-selection form that was producing a NaN price',
        ],
      },
    ],
  },
  {
    period: 'April 2019 — May 2022',
    company: 'Vitremont',
    location: 'Saint Petersburg',
    position: 'Site administrator',
    description: [
      'Menu, navigation, and design setup',
      'Installed plugins, contact forms, and chats',
      'Traffic monitoring (Google Analytics, Yandex Metrica)',
      'Technical support and publishing content',
      'Backups and server checks',
      'Site support ended in 2022 — I no longer run the project',
    ],
    tech: ['JS', 'CSS', 'SEO', 'Yandex Metrica'],
  },
  {
    period: 'August 2020 — March 2021',
    company: 'Russian Post',
    location: 'Saint Petersburg',
    position: 'Technical support specialist',
    description: [
      'Installed structured cabling and engineering networks',
      'Configured active network equipment',
      'Serviced telecommunications equipment',
      'Analyzed and resolved incidents',
    ],
    tech: ['Cisco', 'TCP/IP', 'Structured cabling'],
  },
  {
    period: 'January 2018 — February 2024',
    company: 'Freelance',
    location: 'Saint Petersburg',
    position: 'IT specialist / web developer',
    description: [
      'PC builds, OS and software setup, remote support',
      'SQL databases, network setup, hardware purchasing',
      'Built and changed sites: hosting, certificates, analytics',
      'Responsive web development and reading other people’s code',
      'Windows/Linux, VPN, digital signatures, and CryptoPro as the task required',
    ],
    tech: ['SQL', 'Linux', 'Windows', 'HTML', 'CSS', 'JavaScript', 'CMS'],
  },
  {
    period: 'March 2016 — February 2018',
    company: 'Freelance',
    location: 'Saint Petersburg',
    position: 'Content manager',
    description: [
      'Created and managed content on VK and on websites',
      'CMS: OpenCart, WordPress, Bitrix',
      'Selected and edited images and graphics',
    ],
    tech: ['WordPress', 'OpenCart', 'Bitrix', 'Photoshop'],
  },
]

const brandCopyEn: Record<string, { name?: string; description: string }> = {
  'syngenta.ru': {
    description: 'Drupal → Bitrix + Nuxt migration, blocks, and landing pages.',
  },
  'marc-o-polo.ru': {
    description: 'Content, SEO, and metadata automation across 300+ pages.',
  },
  'mosenergosbyt.ru': {
    name: 'Mosenergosbyt',
    description: 'Fixed the product-selection form’s frontend logic and price calculation.',
  },
  'afin.online': {
    description: 'Corporate site and services presentation.',
  },
  'bmw-borishof.ru': {
    name: 'BMW Borishof',
    description: 'Official BMW dealer website.',
  },
  'shop.sibur.ru': {
    name: 'SIBUR',
    description: 'Online store for SIBUR products.',
  },
  'carbo.sibur.ru': {
    name: 'CARBO SIBUR',
    description: 'Promo site for the CARBO product.',
  },
  'bionorica.ru': {
    description: 'Information site for a pharmaceutical company.',
  },
  'fitomucil.ru': {
    name: 'Fitomucil',
    description: 'Brand site and product information.',
  },
  'cold-flu.ru': {
    description: 'Information site about cold and flu products.',
  },
  'relixseeds.ru': {
    description: 'Seed catalog and garden products.',
  },
  'polylab.sibur.ru': {
    name: 'PolyLab SIBUR',
    description: 'Site for a SIBUR laboratory project.',
  },
  'smartbuildservice.ru': {
    description: 'Corporate site for a construction service.',
  },
  'slovo-myasnika.ru': {
    name: 'Slovo Myasnika',
    description: 'Site for a producer of meat and semi-finished products.',
  },
}

export const brandsEn: Brand[] = brandsRu.map((brand) => {
  const copy = brandCopyEn[brand.domain]
  if (!copy) return brand
  return {
    ...brand,
    name: copy.name ?? brand.name,
    description: copy.description,
  }
})

export const educationEn = [
  {
    year: '2019',
    title: 'Bonch-Bruevich Saint Petersburg State University of Telecommunications',
    faculty: 'ISIT — Information Systems and Technologies',
    degree: 'Higher education',
  },
]

export const certificatesEn = [
  {
    year: '2024',
    title: 'Frontend Developer',
    issuer: 'GeekBrains',
  },
  {
    year: '2020',
    title: 'JavaScript / DOM / Interfaces',
    issuer: 'javascript.ru',
  },
  {
    year: '2018',
    title: 'CCNA Routing and Switching: Routing and Switching Essentials',
    issuer: 'Cisco',
  },
]

export type ProjectCopy = Pick<Project, 'title' | 'summary' | 'problem' | 'decisions' | 'outcome'>

export const projectCopyEn: Record<string, ProjectCopy> = {
  adenura: {
    title: 'Adenura',
    summary:
      'My own AI/SaaS platform for service businesses: CRM, bookings, and AI that works with real data instead of chatting in a vacuum.',
    problem:
      'This had to be a system for a live service, not a demo toy: several clients, bookings, staff, and AI that can call business tools.',
    decisions: [
      'Multi-tenant architecture and a REST API on NestJS + TypeScript',
      'PostgreSQL + Drizzle ORM, Docker, Telegram integration',
      'LLM orchestration and tool calling: services, staff, slots, and bookings',
      'Automated tests and ADRs so the system can grow without turning into chaos',
    ],
    outcome:
      'The platform is growing as a production product: the AI is tied to the API and business logic, not to a separate chat added for show.',
  },
  arnodrive: {
    title: 'ArnoDrive',
    summary: 'I built and launched a fleet site from scratch: drivers join Yandex Taxi through a clear storefront.',
    problem:
      'It had to reach production quickly, with applications, a responsive layout, SEO, and maps — from the mockup to a working site.',
    decisions: [
      'Vue frontend connected to the WordPress REST API',
      'Application forms, mobile layout, SEO, and Yandex Maps',
      'Yandex Webmaster, Metrica, and llms.txt for search and LLM agents',
      'Layouts in Figma; sped the build up with Kiro, ChatGPT, and Copilot, and made the banner with AI video',
    ],
    outcome: 'The site is in production: https://arnodrive.ru/',
  },
  olgaarno: {
    title: 'OlgaArno',
    summary: 'A candidate’s campaign site: I built and shipped it in 4 days within the agreed scope.',
    problem:
      'The deadline was tight: a tidy campaign site with forms, a responsive layout, animation, and basic SEO.',
    decisions: [
      'Vue frontend with a mobile layout and contact forms',
      'Animation, SEO, Webmaster, Metrica, and llms.txt',
      'Sped the build up with Kiro, ChatGPT, and Copilot without letting go of the code',
    ],
    outcome: 'In production: https://olgaarno.ru/ — shipped in 4 days within the scope agreed with the client.',
  },
  vitremont: {
    title: 'Vitremont.ru',
    summary:
      'A past case (2019–2022): long-running support of a commercial site — styles, modules, hosting, and SSL. I no longer run the project.',
    problem:
      'The site was already serving clients — the look and the infrastructure had to change without breaking production.',
    decisions: [
      'Adjusted styles and modules carefully',
      'Set up hosting and SSL',
      'Watched metrics and production stability',
    ],
    outcome:
      'Support ended in 2022 — I have no involvement in the site’s current state. Historical link: https://vitremont.ru',
  },
  interno: {
    title: 'Versel Interno',
    summary: 'A responsive interior-design landing page in Vue.',
    problem: 'A presentable landing page with a clean layout and a mobile version.',
    decisions: ['Sections built around the space visuals', 'Responsive from the mobile breakpoint up'],
    outcome: 'Demo: https://project-vue-interno.vercel.app/',
  },
  portfolio: {
    title: 'Portfolio (Next.js)',
    summary: 'The previous portfolio, built with Next.js; the work continues in this Nuxt project.',
    problem: 'A personal site with a theme, animation, and a contact form.',
    decisions: ['Next.js, Tailwind, animation', 'Light and dark theme'],
    outcome: 'Demo: https://portfolio-eight-ecru-17.vercel.app/',
  },
  meteo: {
    title: 'Meteo',
    summary: 'A Vue weather app with geolocation and city search.',
    problem: 'A small Vue product with an external API and a clear UI for the current weather.',
    decisions: ['Geolocation and city search', 'Focused on the “now” state'],
    outcome: 'Demo: https://meteo-delta.vercel.app/',
  },
  auth: {
    title: 'Auth',
    summary: 'Sign-up and sign-in with users stored in MongoDB.',
    problem: 'The full loop: form, validation, a database write, and an account check.',
    decisions: ['JavaScript forms', 'MongoDB storage'],
    outcome: 'Demo: https://user-auth-lyart.vercel.app/',
  },
  'project-roll': {
    title: 'Project Roll',
    summary: 'An interactive page with animation and cross-browser layout.',
    problem: 'A motion experiment without a heavy framework.',
    decisions: ['CSS/JS animation', 'Checked in several browsers'],
    outcome: 'https://abdullaevtural.github.io/project_roll/',
  },
  todo: {
    title: 'To Do List',
    summary: 'A Vue task list with LocalStorage.',
    problem: 'Task CRUD and filters, saved locally.',
    decisions: ['A task model with filters', 'LocalStorage'],
    outcome: 'Demo: https://todo-list-zgy8.vercel.app/',
  },
  quizpage: {
    title: 'Quizpage',
    summary: 'A Vue quiz with dynamic questions and a score.',
    problem: 'A learning flow: question → answer → result.',
    decisions: ['Dynamic questions', 'A minimal UI around the quiz logic'],
    outcome: 'A learning Vue project with no public demo.',
  },
}
