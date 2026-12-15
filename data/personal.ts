import type { NavItem, SocialLink } from "@/types"

export const SITE_NAME = "Portfolio"
export const AUTHOR_NAME = "Barun Mandal"
export const AUTHOR_ROLE = "Full-Stack Developer"
export const LOCATION = "London, United Kingdom"
export const SITE_TITLE = "Barun Mandal | Software Developer in London"
export const SITE_DESCRIPTION =
  "Software developer building full-stack applications and AI-powered features with React, Next.js, Node.js, Python, and AWS. Available for part-time and contract roles."
export const SITE_KEYWORDS = [
  "Barun Mandal",
  "Software Developer",
  "Full-Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Next.js Developer",
  "React Developer",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Python",
  "FastAPI",
  "AWS",
  "AI Applications",
  "LangChain",
  "RAG",
  "Vector Search",
  "London",
  "United Kingdom",
  "PMsquare",
  "Upwork",
  "BPP University",
  "IOE ERC",
]
export const SITE_URL = "https://www.barunkumarmandal.com.np"

export const EMAIL = "barun.mandalbct@gmail.com"
export const PHONE = "+44 7344 845131"
export const GITHUB_URL = "https://github.com/BarunMandal016"
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/barun-mandal-5b9236243/"

// To update the resume, replace public/Resume.pdf (keep the same file name)
export const RESUME_PDF = {
  href: "/Resume.pdf",
  fileName: "Barun-Mandal-Resume.pdf",
}

export const NAV_ITEMS: NavItem[] = [
  { name: "Skills", href: "/skills" },
  { name: "Resume", href: "/resume" },
  { name: "Contact", href: "/contact" },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    href: GITHUB_URL,
  },
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
  },
]
