export interface NavItem {
  label: string
  path: string
}

export interface NavigationData {
  brandName: string
  items: NavItem[]
  footerNote: string
}
