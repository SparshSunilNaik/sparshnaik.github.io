export interface Project {
  id: string
  title: string
  summary: string
  tags: string[]
  problem: string
  approach: string
  outcome: string
  githubUrl: string
  caseStudyUrl?: string
}

export interface TimelineEntry {
  year: string
  description: string
}

export interface FocusArea {
  title: string
  description: string
}
