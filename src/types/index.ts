export interface ArchitectureNode {
  id: string
  label: string
  sublabel?: string
  description?: string
  layer?: string
}

export interface ArchitectureFlow {
  from: string
  to: string
  label?: string
}

export interface Subsystem {
  title: string
  description: string
  details?: string[]
}

export interface EngineeringDecision {
  title: string
  rationale: string
  alternative?: string
}

export interface ProjectDeepDive {
  problemStatement: string
  architectureOverview: string
  architectureNodes?: ArchitectureNode[]
  architectureFlows?: ArchitectureFlow[]
  subsystems: Subsystem[]
  engineeringDecisions: EngineeringDecision[]
  challenges: string[]
  verifiedOutcomes: string[]
  stackDetails: { category: string; items: string[] }[]
}

export interface Project {
  id: string
  title: string
  subtitle?: string
  headline?: string
  summary: string
  tags: string[]
  category: string
  featured?: boolean
  status?: string
  year: string
  githubUrl?: string
  demoUrl?: string
  documentationUrl?: string
  paperUrl?: string
  deepDive?: ProjectDeepDive
}

export interface ResearchItem {
  id: string
  title: string
  subtitle?: string
  area: string
  year: string
  status: 'Published' | 'Award Winner' | 'Manuscript in Preparation' | 'Under Review' | 'Accepted'
  award?: string
  venue?: string
  abstract: string
  methodology: string[]
  keyContributions: string[]
  paperUrl?: string
  codeUrl?: string
}

export interface ExperienceItem {
  role: string
  organization: string
  location?: string
  dates: string
  type: 'industry' | 'leadership' | 'activity'
  summary?: string
  responsibilities: string[]
  technologies?: string[]
}

export interface Education {
  institution: string
  degree: string
  dates: string
  grade: string
}

export interface SkillCategory {
  category: string
  headline?: string
  skills: string[]
}

export interface Achievement {
  title: string
  detail: string
  tag?: string
}

export interface QuickMetric {
  value: string
  label: string
  sublabel: string
}

export interface TimelineEntryRich {
  year: string
  milestone: string
  details: string[]
}
