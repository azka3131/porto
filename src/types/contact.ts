export type ContactMethodType = 'email' | 'whatsapp' | 'linkedin' | 'github'

export interface ContactItem {
  id: string
  type: ContactMethodType
  label: string
  value: string
  copyValue?: string
  href?: string
  helperText?: string
}

export interface ContactData {
  heading: string
  intro: string
  items: ContactItem[]
}
