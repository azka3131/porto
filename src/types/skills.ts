export interface SkillGroup {
  id: string
  category: string
  items: string[]
}

export interface SkillsData {
  core: string[]
  groups: SkillGroup[]
}
