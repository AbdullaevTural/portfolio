import type { AppLocale } from '~/data/content'
import {
  getBrands,
  getCertificates,
  getEducation,
  getExperience,
  getFeaturedProjects,
  getProjectBySlug,
  getProjects,
  getSite,
  getSkills,
} from '~/data/content'

export function useAppLocale() {
  const { locale } = useI18n()
  return computed<AppLocale>(() => {
    if (locale.value === 'az' || locale.value === 'en') return locale.value
    return 'ru'
  })
}

export function useContent() {
  const appLocale = useAppLocale()

  return {
    locale: appLocale,
    site: computed(() => getSite(appLocale.value)),
    skills: computed(() => getSkills(appLocale.value)),
    experience: computed(() => getExperience(appLocale.value)),
    brands: computed(() => getBrands(appLocale.value)),
    education: computed(() => getEducation(appLocale.value)),
    certificates: computed(() => getCertificates(appLocale.value)),
    projects: computed(() => getProjects(appLocale.value)),
    featuredProjects: computed(() => getFeaturedProjects(appLocale.value)),
    projectBySlug: (slug: string) => getProjectBySlug(appLocale.value, slug),
  }
}
