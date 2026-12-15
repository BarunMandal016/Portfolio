import {
  AUTHOR_NAME,
  SITE_URL,
  SITE_DESCRIPTION,
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
} from "@/data"

export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: AUTHOR_NAME,
    url: SITE_URL,
    email: EMAIL,
    jobTitle: "Software Developer",
    description: SITE_DESCRIPTION,
    sameAs: [GITHUB_URL, LINKEDIN_URL],
    knowsAbout: [
      "JavaScript",
      "TypeScript",
      "Python",
      "React",
      "Next.js",
      "NestJS",
      "Express",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "AWS",
      "Docker",
      "Terraform",
      "GitHub Actions",
      "LangChain",
      "Retrieval-Augmented Generation",
      "Model Context Protocol",
      "GraphQL",
      "RabbitMQ",
      "Vector Search",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "IOE-ERC, Dharan",
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
