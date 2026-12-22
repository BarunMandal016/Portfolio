// ── Navigation ──
export interface NavItem {
  name: string
  href: string
}

// ── Skills ──
export interface SkillBar {
  name: string
  level: number
}

export interface SkillCategory {
  title: string
  accent: "blue" | "purple"
  bars: SkillBar[]
  pills: string[]
}

// ── Contact ──
export interface SocialLink {
  label: string
  href: string
}

// ── Assign Task ──
export interface TaskComplexity {
  label: string
  duration: string
}

// ── Home page ──
export interface HomeExperience {
  role: string
  company: string
  period: string
}

export interface HomeEducation {
  program: string
  school: string
  period: string
}

export interface HomeProject {
  /** URL name for the case-study page: /projects/<slug> */
  slug: string
  title: string
  description: string
  status?: "coming-soon"
  accent: "blue" | "purple" | "amber"
  visual: { node: string; sub: string }
  metrics: string[]
  tech: string[]
  details: string[]
  /** Optional links shown on the case-study page */
  links?: { live?: string; repo?: string }
  /** Optional long-form write-up; each section only appears when filled in */
  caseStudy?: { problem?: string; approach?: string; outcome?: string }
}

// ── Terminal ──
export type TerminalResponses = Record<string, string>
