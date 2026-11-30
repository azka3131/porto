import { certificatesByLocale } from '@/data/certificates'
import { contactByLocale } from '@/data/contact'
import { educationByLocale } from '@/data/education'
import { experienceByLocale } from '@/data/experience'
import { navigationByLocale } from '@/data/navigation'
import { profileByLocale } from '@/data/profile'
import { projectsByLocale } from '@/data/projects'
import { skillsByLocale } from '@/data/skills'
import { uiCopyByLocale, type UiCopy } from '@/data/uiCopy'
import type { Locale } from '@/lib/i18n'
import type {
  CertificateItem,
  ContactData,
  EducationItem,
  ExperienceItem,
  NavigationData,
  ProfileData,
  ProjectItem,
  SkillsData,
} from '@/types'

/**
 * Data access layer for portfolio content.
 * Supports locale switching ('id' | 'en') and isolates data sources from UI components.
 */
export const portfolioService = {
  getUiCopy(locale: Locale = 'id'): UiCopy {
    return uiCopyByLocale[locale] ?? uiCopyByLocale.id
  },

  getProfile(locale: Locale = 'id'): ProfileData {
    return profileByLocale[locale] ?? profileByLocale.id
  },

  getNavigation(locale: Locale = 'id'): NavigationData {
    return navigationByLocale[locale] ?? navigationByLocale.id
  },

  getSkills(locale: Locale = 'id'): SkillsData {
    return skillsByLocale[locale] ?? skillsByLocale.id
  },

  getProjects(locale: Locale = 'id'): ProjectItem[] {
    return projectsByLocale[locale] ?? projectsByLocale.id
  },

  getFeaturedProjects(locale: Locale = 'id'): ProjectItem[] {
    const list = this.getProjects(locale)
    const featured = list.filter((project) => project.featured)
    return featured.length > 0 ? featured : list.slice(0, 1)
  },

  getProjectCategories(locale: Locale = 'id'): string[] {
    const categories = new Set<string>()
    for (const project of this.getProjects(locale)) {
      if (project.category.trim()) {
        categories.add(project.category.trim())
      }
    }
    return Array.from(categories)
  },

  getProjectBySlug(slug: string | undefined, locale: Locale = 'id'): ProjectItem | undefined {
    if (!slug) return undefined
    return this.getProjects(locale).find((project) => project.slug === slug)
  },

  getExperience(locale: Locale = 'id'): ExperienceItem[] {
    return experienceByLocale[locale] ?? experienceByLocale.id
  },

  getEducation(locale: Locale = 'id'): EducationItem[] {
    return educationByLocale[locale] ?? educationByLocale.id
  },

  getCertificates(locale: Locale = 'id'): CertificateItem[] {
    return certificatesByLocale[locale] ?? certificatesByLocale.id
  },

  getContact(locale: Locale = 'id'): ContactData {
    return contactByLocale[locale] ?? contactByLocale.id
  },
}
