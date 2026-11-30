export interface ProfileData {
  name: string
  initials: string
  roles: string[]
  headlineIntro: string
  aboutSummary: string[]
  strengths: {
    title: string
    detail: string
  }[]
  photo?: {
    src?: string
    alt: string
    caption?: string
  }
  location?: string
  availabilityNote?: string
}
