export interface Project {
  id: string
  title: string
  summary: string
  tags: string[]
  problem: string
  approach: string
  outcome: string
  githubUrl?: string
  demoUrl?: string
  documentationUrl?: string
  category?: string
  featured?: boolean
  status?: string
  year?: string
}

export interface Experience {
  role: string
  organization: string
  dates: string
  type: 'leadership' | 'activity'
  responsibilities: string[]
}

export interface Education {
  institution: string
  degree: string
  dates: string
  grade: string
}

export interface SkillGroup {
  label: string
  skills: string[]
}

export interface Achievement {
  text: string
}

export interface TimelineEntry {
  year: string
  description: string
}

export interface FocusArea {
  title: string
  description: string
}

export interface TimelineEntryRich {
  year: string
  milestone: string
  details: string[]
}
