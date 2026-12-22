import type { HomeProject } from "@/types"

export const HOME_PROJECTS: HomeProject[] = [
  {
    slug: "marketmint",
    title: "MarketMint",
    description:
      "Agentic solution for B2B business owners — AI agents that market your business and products for you.",
    tag: "Coming Soon",
    accent: "amber",
    visual: { node: "AI Agent", sub: "marketing" },
    metrics: ["🤖 Agentic AI", "📣 Auto marketing", "🏢 B2B"],
    tech: ["Next.js", "GenAI", "Node.js"],
    links: { live: "https://marketmint.quelogs.com/" },
    details: [
      "Autonomous agents that draft and run marketing campaigns for businesses and products",
      "Business-owner dashboard to steer tone, audience, and goals",
      "Built for B2B — agents tailor outreach per client segment",
    ],
  },
  {
    slug: "callback",
    title: "Callback",
    description:
      "Job-search project for international students exploring opportunity discovery, listing screening, resume tailoring, and recruiter-contact lookup.",
    tag: "Personal Project",
    accent: "blue",
    visual: { node: "Job Search", sub: "auto apply" },
    metrics: ["🔎 Job discovery", "📝 Resume tailoring", "📧 Recruiter lookup"],
    tech: ["Next.js", "Python", "Node.js", "Job APIs", "GenAI"],
    links: { live: "https://callback.quelogs.com/" },
    details: [
      "Searches multiple job sources for relevant opportunities",
      "Flags suspicious or potentially misleading listings for review",
      "Tailors resumes based on role requirements",
      "Supports recruiter-contact discovery and application workflows",
    ],
  },
  {
    slug: "sprout",
    title: "Sprout",
    description:
      "Lead-management project for real estate agents to track prospects, find opportunities, and follow their pipeline.",
    tag: "Personal Project",
    accent: "blue",
    visual: { node: "Real Estate", sub: "lead tracking" },
    metrics: ["📍 Lead tracking", "🎯 Lead discovery", "📊 Pipeline mgmt"],
    tech: ["Next.js", "Node.js", "PostgreSQL", "Maps API"],
    links: { live: "https://sprout.quelogs.com/" },
    details: [
      "Lead tracking and management for real estate agents",
      "Lead discovery and sourcing tools to find new opportunities",
      "Pipeline analytics and performance insights",
      "Property listing and client communication hub",
    ],
  },
  //   {
  //   slug: "hirematch",
  //   title: "HireMatch",
  //   description:
  //     "Candidate-screening platform that compares resumes with job descriptions and provides summaries and ranked matches using vector search and GenAI.",
  //   tag: "Work Project",
  //   accent: "blue",
  //   visual: { node: "AI Match", sub: "pgvector" },
  //   metrics: ["📄 Resume matching", "🔄 SharePoint updates"],
  //   tech: ["NestJS", "Next.js", "pgvector", "GenAI", "Redis"],
  //   details: [
  //     "Compared resumes with job descriptions to generate candidate overviews and ranked matches.",
  //     "Generated interview questions tailored to a candidate's CV and role requirements, helping reduce interview-preparation time.",
  //     "Implemented vector search to find relevant candidate matches.",
  //     "Added shared notes so teams could collaborate across the hiring pipeline.",
  //     "Processed new resumes incrementally from SharePoint change events.",
  //   ],
  // },
  // {
  //   slug: "hamro-mart",
  //   title: "Hamro Mart",
  //   description:
  //     "E-commerce project with a storefront, cart, checkout, and admin tools for inventory and orders.",
  //   tag: "Personal Project",
  //   accent: "amber",
  //   visual: { node: "Storefront", sub: "checkout" },
  //   metrics: ["🛒 E-commerce", "📦 Inventory + orders", "💳 Payments"],
  //   tech: ["Next.js", "Node.js", "PostgreSQL", "Redis"],
  //   details: [
  //     "Product catalog with search, filtering, and category browsing",
  //     "Cart and checkout flow with order tracking",
  //     "Admin dashboard for managing inventory, orders, and customers",
  //   ],
  // },
]

export const getProject = (slug: string) =>
  HOME_PROJECTS.find((project) => project.slug === slug)
