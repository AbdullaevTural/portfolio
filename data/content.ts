import type { ExperienceItem, Brand } from '~/data/experience'
import type { Project } from '~/data/projects'
import type { SkillGroup } from '~/data/skills'
import {
  certificates as certificatesRu,
  education as educationRu,
  experience as experienceRu,
  supportCompanies as brandsRu,
} from '~/data/experience'
import { projects as projectsRu } from '~/data/projects'
import { skillGroups as skillsRu } from '~/data/skills'
import type { HrProfile, LanguageSkill, PhoneContact } from '~/data/site'
import { site as siteRu } from '~/data/site'
import {
  brandsEn,
  certificatesEn,
  educationEn,
  experienceEn,
  projectCopyEn,
  siteEn,
  skillsEn,
} from '~/data/content.en'

export type AppLocale = 'ru' | 'az' | 'en'

export type SiteContent = {
  psevdo: string
  name: string
  fullName: string
  shortName: string
  /** Hero self-introduction line. */
  greeting: string
  role: string
  company: string
  headline: string
  summary: string
  focus: string
  email: string
  phones: readonly PhoneContact[]
  phone: string
  phoneDisplay: string
  telegram: string
  resumeHref: string
  resumeFilename: string
  socials: ReadonlyArray<{ label: string; href: string }>
  languages: readonly LanguageSkill[]
  hr: HrProfile
  targetRoles: readonly string[]
  aiTools: ReadonlyArray<{ name: string; use: string }>
  aiWorkflow: readonly string[]
}

const siteAz: SiteContent = {
  psevdo: siteRu.psevdo,
  name: 'Tural Abdullayev',
  fullName: 'Abdullayev Tural Firdovsi oğlu',
  shortName: 'Tural',
  greeting: 'Salam, mən Turalam',
  role: 'Frontend / AI Developer',
  company: 'Rəqəmsal agentlik',
  headline:
    'Kommersiya saytlarını hazırlayır və müşayiət edirəm — Vue, Nuxt və gündəlik işdə AI.',
  summary:
    'Vue 3, Nuxt və TypeScript ilə yazıram. Bitrix və WordPress-də canlı layihələri təkmilləşdirir, SEO və production sabitliyinə baxıram. Saytı döyüşə özüm çatdırıram: hosting və serverlər, DNS, SSL sertifikatları və yerləşdirmənin tam qurulması — ilk bağlantıdan işlək ünvana qədər. Vizual da konturdadır: neyroşəbəkələrlə şəkil və video, Photoshop və Illustrator-da qrafika, Figma-da maketlər. AI-ni tələblər, kod və review üçün qoşuram — yekun yoxlamanı həmişə özüm edirəm.',
  focus:
    'Güclü frontend, sakit production buraxılışı və AI ilə iş lazım olan rollara hazıram: AI Developer, AI-assisted Frontend və ya prosesdə AI olan Frontend.',
  email: siteRu.email,
  phones: siteRu.phones,
  phone: siteRu.phone,
  phoneDisplay: siteRu.phoneDisplay,
  telegram: '@Abd2ral',
  resumeHref: '/Tural_Abdullaev_Frontend_EN.pdf',
  resumeFilename: 'Tural_Abdullaev_Frontend_EN.pdf',
  socials: siteRu.socials,
  languages: [
    { name: 'Rus dili', level: 'Ana dili' },
    { name: 'Azərbaycan dili', level: 'B1' },
    { name: 'İngilis dili', level: 'A2' },
  ],
  hr: {
    employment: 'tam iş günü',
    workFormats: ['uzaqdan', 'ofis', 'hibrid'],
    relocation: ['Azərbaycan', 'Moskva'],
    businessTrips: 'ezamiyyətə hazır deyil',
    salary: '100 000 ₽ əldə',
    citizenship: 'Rusiya',
    workAuth: ['Azərbaycan', 'Rusiya'],
    experienceLabel: 'iş təcrübəsi — 3 il',
    preferredContact: 'telefon / Telegram',
  },
  targetRoles: siteRu.targetRoles,
  aiTools: [
    { name: 'Cursor', use: 'Agent redaktoru: repoda düzəliş, refaktor və debug — commitdən əvvəl diff-i mütləq yoxlayıram.' },
    { name: 'Kiro', use: 'Tələbləri aydınlaşdırmaq, arxitekturanı düzmək və kodu qarışıqlıqsız yazmaq üçün.' },
    { name: 'ChatGPT', use: 'Çətin yerləri açmaq, bug səbəblərini tapmaq, variantları və mətnləri yoxlamaq üçün.' },
    { name: 'GitHub Copilot', use: 'Redaktorda rutini sürətləndirir — repoya gedəni yenə də oxuyub düzəldirəm.' },
    {
      name: 'Kling / Gemini / Nano Banana',
      use: 'Neyroşəbəkələrlə şəkil və video yığıram — banner, təqdimat və kontent üçün, sürət lazım olanda keyfiyyəti itirmədən.',
    },
    {
      name: 'Ollama · ComfyUI · Stable Diffusion',
      use: 'Lokal modellər və pipeline-lar: çat, şəkil, buludsuz eksperiment — məxfilik və nəzarət lazım olanda.',
    },
    {
      name: 'Figma · Photoshop · Illustrator',
      use: 'Figma-da maket hazırlayır və düzəldirəm, Photoshop və Illustrator-da qrafikanı işləyirəm — dizayn və layout uyğun gəlsin.',
    },
  ],
  aiWorkflow: [
    'Tələblər',
    'Arxitektura',
    'Dekompozisiya',
    'AI ilə inkişaf',
    'AI review',
    'Git diff',
    'ESLint',
    'DevTools',
    'Əl yoxlaması',
  ],
}

const skillsAz: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['Vue 3', 'Nuxt', 'JavaScript', 'TypeScript', 'HTML5', 'CSS/SCSS', 'adaptiv layout', 'React'],
    note: 'Ən çox canlı interfeysləri bu steklə yığıram və müşayiət edirəm.',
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
      'şəkil generasiyası',
      'video generasiyası',
    ],
    note: 'Sehr yox — iş konturu: kod, şəkil və video, tapşırıqdan nəticənin yoxlanmasına qədər.',
  },
  {
    title: 'Hosting / serverlər',
    items: [
      'hosting',
      'serverlər',
      'DNS',
      'SSL sertifikatları',
      'sayt yerləşdirmə',
      'domen qoşulması',
    ],
    note: 'Saytı işlək ünvana çatdırıram: DNS və SSL-dən hosting və serverdə tam qurulumadək.',
  },
  {
    title: 'Dizayn / vizual',
    items: ['Figma', 'Photoshop', 'Illustrator', 'AI şəkillər', 'AI video'],
    note: 'Figma-da maket və interfeys, Photoshop və Illustrator-da qrafika, vizual və roller — neyroşəbəkələrlə.',
  },
  {
    title: 'Backend',
    items: ['Node.js', 'NestJS', 'REST API', 'Python'],
  },
  {
    title: 'Verilənlər bazası',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    title: 'CMS',
    items: ['Bitrix', 'WordPress', 'OpenCart', 'PHP'],
  },
  {
    title: 'DevOps / alətlər',
    items: ['Docker', 'Git', 'GitHub', 'ESLint', 'Browser DevTools'],
  },
  {
    title: 'SEO / Yandex / analitika',
    items: [
      'SEO',
      'meta teqlər',
      'Yandex Webmaster',
      'Yandex Metrica',
      'Yandex Direct',
      'Yandex Business',
      'Yandex Maps',
      'Yandex API',
      'llms.txt',
    ],
    note: 'İndeksdən şirkət kartı, xəritə və Direct reklamına qədər — plus llms.txt, sayt həm insanlara, həm LLM agentlərinə aydın olsun.',
  },
]

const experienceAz: ExperienceItem[] = [
  {
    period: 'Noyabr 2024 — indiyədək',
    company: 'Rəqəmsal agentlik',
    location: 'Sankt-Peterburq',
    position: 'Frontend / Web Developer',
    description: [
      'Kommersiya veb-layihələri hazırlayır və müşayiət edirəm',
      'Səhifə və frontend komponentləri yığıram, təkmilləşdirirəm',
      'HTML/CSS/JavaScript, Vue/Nuxt və TypeScript ilə yazıram',
      'Bitrix bloklarını düzəldir, WordPress və digər CMS-lərlə işləyirəm',
      'Xətaları və mövcud biznes-məntiqi təmir edirəm',
      'Saytları hosting və serverlərə qoşuram: DNS, SSL və yerləşdirmənin tam qurulması',
      'SEO və metadata-ya baxır, rutini avtomatlaşdırıram',
      'LLM agentləri üçün llms.txt yerləşdirir və aparıram',
      'Neyroşəbəkələrlə vizual hazırlayır, Photoshop/Illustrator-da qrafikanı düzəldir, maketləri Figma-da yığıram',
      'AI ilə kodu açır və refaktor edirəm — əl yoxlaması ilə',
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
          'Drupal-dan Bitrix + Nuxt-a miqrasiyada iştirak',
          'Blokların hazırlanması: cədvəllər, bannerlər, kartlar, karusellər',
          'Landing page və səhifələrin miqrasiya zamanı uyğunlaşdırılması',
          'TypeScript/Nuxt ilə iş',
        ],
      },
      {
        title: "Marc O'Polo",
        url: 'https://marc-o-polo.ru',
        points: [
          'Kontent, skriptlər və SEO',
          'AI ilə ayda təxminən 3–6 material',
          'Kütləvi SEO dəyişikliklərinin və metadata-nın avtomatlaşdırılması',
        ],
        result:
          '300+ səhifədə metadata kütləvi əvəzlənməsi avtomatlaşdırıldı: əl ilə minimum bir həftə əvəzinə kod yazmaq və yoxlama daxil 3–4 saat.',
      },
      {
        title: 'Mosenergosbyt',
        url: 'https://www.mosenergosbyt.ru/',
        points: [
          'Məhsul seçimi formasında qiymətin NaN formalaşması xətasının frontend məntiqinin düzəldilməsi',
        ],
      },
    ],
  },
  {
    period: 'Aprel 2019 — May 2022',
    company: 'Vitremont',
    location: 'Sankt-Peterburq',
    position: 'Sayt administratoru',
    description: [
      'Menyu, naviqasiya və dizaynın tənzimlənməsi',
      'Pluginlər, əlaqə formaları, çatların quraşdırılması',
      'Trafik monitorinqi (Google Analytics, Yandex Metrica)',
      'Texniki dəstək və kontent yayımı',
      'Backup və server nəzarəti',
      'Saytın müşayiəti 2022-ci ildə bitib — layihəni daha aparmıram',
    ],
    tech: ['JS', 'CSS', 'SEO', 'Yandex Metrica'],
  },
  {
    period: 'Avqust 2020 — Mart 2021',
    company: 'Rusiya Poçtu',
    location: 'Sankt-Peterburq',
    position: 'Texniki dəstək mütəxəssisi',
    description: [
      'SKS və mühəndis şəbəkələrinin montajı',
      'Aktiv şəbəkə avadanlığının tənzimlənməsi',
      'Telekommunikasiya avadanlığının xidməti',
      'Qəza hallarının analizi və aradan qaldırılması',
    ],
    tech: ['Cisco', 'TCP/IP', 'SKS'],
  },
  {
    period: 'Yanvar 2018 — Fevral 2024',
    company: 'Frilans',
    location: 'Sankt-Peterburq',
    position: 'IT mütəxəssisi / veb-developer',
    description: [
      'PK yığılması, OS və proqram təminatının quraşdırılması, remote dəstək',
      'SQL verilənlər bazası, şəbəkə tənzimlənməsi, avadanlıq satınalması',
      'Saytların yaradılması və dəyişdirilməsi: hosting, sertifikatlar, metrikalar',
      'Adaptiv veb-inkişaf və başqasının kodunun analizi',
      'Windows/Linux, VPN, EİM və CryptoPro üzrə tapşırıqlar',
    ],
    tech: ['SQL', 'Linux', 'Windows', 'HTML', 'CSS', 'JavaScript', 'CMS'],
  },
  {
    period: 'Mart 2016 — Fevral 2018',
    company: 'Frilans',
    location: 'Sankt-Peterburq',
    position: 'Kontent menecer',
    description: [
      'VK və saytlarda kontentin yaradılması və idarə edilməsi',
      'CMS: OpenCart, WordPress, Bitrix',
      'Şəkil və qrafikanın seçimi/redaktəsi',
    ],
    tech: ['WordPress', 'OpenCart', 'Bitrix', 'Photoshop'],
  },
]

const brandsAz: Brand[] = brandsRu.map((brand) => ({
  ...brand,
  description:
    brand.domain === 'syngenta.ru'
      ? 'Drupal → Bitrix + Nuxt miqrasiyası, bloklar və landing page-lər.'
      : brand.domain === 'marc-o-polo.ru'
        ? 'Kontent, SEO və 300+ səhifədə metadata avtomatlaşdırılması.'
        : brand.domain === 'mosenergosbyt.ru'
          ? 'Formanın frontend məntiqinin və qiymət hesabının düzəldilməsi.'
          : brand.description,
}))

type ProjectCopy = Pick<Project, 'summary' | 'problem' | 'decisions' | 'outcome'>

const projectCopyAz: Record<string, ProjectCopy> = {
  adenura: {
    summary:
      'Servis biznesi üçün öz AI/SaaS platformam: CRM, bron və real məlumatlarla işləyən AI — boş söhbət yox.',
    problem:
      'Demo oyuncaq yox, canlı servis sistemi lazım idi: çox müştəri, bron, əməkdaşlar və biznes alətlərini çağıran AI.',
    decisions: [
      'NestJS + TypeScript ilə multi-tenant arxitektura və REST API',
      'PostgreSQL + Drizzle ORM, Docker, Telegram inteqrasiyası',
      'LLM orchestration və tool calling: xidmətlər, əməkdaşlar, slotlar və bronlar',
      'Avtotestlər və ADR — sistem qarışıqlıqsız böyüsün',
    ],
    outcome:
      'Platforma döyüş məhsulu kimi böyüyür: AI API və biznes-məntiqə bağlıdır, ayrı «göstərməlik» çata yox.',
  },
  arnodrive: {
    summary: 'Sıfırdan park saytı yığdım və buraxdım: sürücülər Yandex.Taxi-yə aydın vitrinlə qoşulur.',
    problem:
      'Müraciətlər, adaptiv, SEO və xəritələrlə tez production-a çıxmaq lazım idi — maketdən işlək sayta.',
    decisions: [
      'Vue frontend və WordPress REST API bağlantısı',
      'Formlar, mobil layout, SEO və Yandex Xəritələr',
      'Yandex Webmaster, Metrica və LLM agentləri üçün llms.txt',
      'Figma; Kiro, ChatGPT və Copilot ilə tempi artırdım, bannerə AI video qoydum',
    ],
    outcome: 'Sayt production-dadır: https://arnodrive.ru/',
  },
  olgaarno: {
    summary: 'Namizəd saytı: razılaşdırılmış həcmdə 4 günə yığıb buraxdım.',
    problem: 'Vaxt dar idi: formalar, adaptiv, animasiya və baza SEO ilə səliqəli agitasiya saytı lazım idi.',
    decisions: [
      'Vue frontend, mobil layout və əlaqə formaları',
      'Animasiyalar, SEO, Webmaster, Metrica və llms.txt',
      'Kiro, ChatGPT və Copilot ilə yığdım — kod nəzarətini əldən buraxmadan',
    ],
    outcome: 'Production: https://olgaarno.ru/ — müştəri ilə razılaşdırılmış həcmdə 4 günə çatdım.',
  },
  vitremont: {
    summary:
      'Keçmiş keys (2019–2022): kommersiya saytının uzun müşayiəti — stillər, modullar, hosting və SSL. İndi layihəni aparmıram.',
    problem: 'Sayt artıq müştərilərə xidmət edirdi — görünüş və infrastrukturu «prod»-u sındırmadan düzəltmək lazım idi.',
    decisions: [
      'Stillər və modulları ehtiyatla təkmilləşdirdim',
      'Hosting və SSL tənzimlədim',
      'Metrika və production sabitliyinə baxdım',
    ],
    outcome:
      'Müşayiət 2022-ci ildə bitib — saytın indiki vəziyyətinə aidiyyətim yoxdur. Tarixi keçid: https://vitremont.ru',
  },
  interno: {
    summary: 'Vue ilə interyer dizaynı üçün adaptiv landing.',
    problem: 'Təmiz layout və mobil versiya ilə təqdimat landinqi lazım idi.',
    decisions: ['Vizual ətrafında seksiyalar', 'Mobildən yuxarı adaptivlik'],
    outcome: 'Demo: https://project-vue-interno.vercel.app/',
  },
  portfolio: {
    summary: 'Next.js üzərində əvvəlki portfolio versiyası; inkişaf cari Nuxt layihəsində davam edir.',
    problem: 'Tema, animasiyalar və əlaqə forması olan şəxsi vitrin lazım idi.',
    decisions: ['Next.js, Tailwind, animasiyalar', 'Açıq/tünd tema'],
    outcome: 'Demo: https://portfolio-eight-ecru-17.vercel.app/',
  },
  meteo: {
    summary: 'Geolokasiya və şəhər axtarışı ilə Vue hava tətbiqi.',
    problem: 'Xarici API və cari hava vəziyyəti UI olan kiçik Vue məhsulu.',
    decisions: ['Geolokasiya və axtarış', '«İndi» vəziyyətinə fokus'],
    outcome: 'Demo: https://meteo-delta.vercel.app/',
  },
  auth: {
    summary: 'MongoDB-də istifadəçi saxlanması ilə qeydiyyat və giriş.',
    problem: 'Forma, validasiya, DB yazısı və hesab yoxlaması lazım idi.',
    decisions: ['JavaScript formaları', 'MongoDB saxlama'],
    outcome: 'Demo: https://user-auth-lyart.vercel.app/',
  },
  'project-roll': {
    summary: 'Animasiyalı və cross-browser layout ilə interaktiv səhifə.',
    problem: 'Ağır framework olmadan motion eksperimenti.',
    decisions: ['CSS/JS animasiyalar', 'Bir neçə brauzerdə yoxlama'],
    outcome: 'https://abdullaevtural.github.io/project_roll/',
  },
  todo: {
    summary: 'LocalStorage ilə Vue tapşırıq siyahısı.',
    problem: 'CRUD və filterlər, lokal saxlama.',
    decisions: ['Filterli model', 'LocalStorage'],
    outcome: 'Demo: https://todo-list-zgy8.vercel.app/',
  },
  quizpage: {
    summary: 'Dinamik suallar və nəticə hesabı ilə Vue quiz.',
    problem: 'Tədris flow: sual → cavab → yekun.',
    decisions: ['Dinamik suallar', 'Minimal UI'],
    outcome: 'İctimai demo olmadan tədris Vue layihəsi.',
  },
}

const siteByLocale = {
  ru: siteRu as SiteContent,
  az: siteAz,
  en: siteEn,
} satisfies Record<AppLocale, SiteContent>

export function getSite(locale: AppLocale): SiteContent {
  return siteByLocale[locale]
}

export function getSkills(locale: AppLocale): SkillGroup[] {
  if (locale === 'az') return skillsAz
  if (locale === 'en') return skillsEn
  return skillsRu
}

export function getExperience(locale: AppLocale): ExperienceItem[] {
  if (locale === 'az') return experienceAz
  if (locale === 'en') return experienceEn
  return experienceRu
}

export function getBrands(locale: AppLocale): Brand[] {
  if (locale === 'az') return brandsAz
  if (locale === 'en') return brandsEn
  return brandsRu
}

export function getEducation(locale: AppLocale) {
  if (locale === 'en') return educationEn
  if (locale === 'az') {
    return educationRu.map((item) => ({
      ...item,
      faculty: 'ISIT — İnformasiya sistemləri və texnologiyaları',
      degree: 'Ali təhsil',
    }))
  }
  return educationRu
}

export function getCertificates(locale: AppLocale) {
  if (locale === 'en') return certificatesEn
  if (locale === 'az') {
    return certificatesRu.map((item) => ({
      ...item,
      title:
        item.title === 'Frontend-программист'
          ? 'Frontend proqramçı'
          : item.title === 'JavaScript/DOM/Интерфейсы'
            ? 'JavaScript/DOM/İnterfeyslər'
            : item.title,
    }))
  }
  return certificatesRu
}

export function getProjects(locale: AppLocale): Project[] {
  const copies = locale === 'az' ? projectCopyAz : locale === 'en' ? projectCopyEn : null
  if (!copies) return projectsRu
  return projectsRu.map((project) => {
    const copy = copies[project.slug]
    return copy ? { ...project, ...copy } : project
  })
}

export function getFeaturedProjects(locale: AppLocale) {
  return getProjects(locale).filter((project) => project.featured)
}

export function getProjectBySlug(locale: AppLocale, slug: string) {
  return getProjects(locale).find((project) => project.slug === slug)
}
