import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { AUTHOR_NAME, HOME_PROJECTS, SITE_URL, getProject } from "@/data"
import { Badge } from "@/components/ui/badge"
import ProjectVisual from "@/components/ProjectVisual"
import Github from "@/components/icons/Github"
import { libreBaskerville } from "@/lib/fonts"
import { OG_SIZE } from "@/lib/og-image"
import {
  ACCENT_STYLES,
  BTN_CLASSES,
  DETAIL_ITEM_CLASSES,
  METRIC_CHIP_CLASSES,
} from "@/lib/project-styles"

type Props = { params: Promise<{ slug: string }> }

// Only the projects listed in data/projects.ts get a page (required for static export)
export const dynamicParams = false

export function generateStaticParams() {
  return HOME_PROJECTS.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}

  const url = `${SITE_URL}/projects/${slug}`
  const image = `/projects/${slug}/og.png`

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      title: project.title,
      description: project.description,
      url,
      siteName: AUTHOR_NAME,
      type: "article",
      images: [{ url: image, ...OG_SIZE, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [image],
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const accent = ACCENT_STYLES[project.accent]
  const nextProject =
    HOME_PROJECTS[(HOME_PROJECTS.indexOf(project) + 1) % HOME_PROJECTS.length]

  // Optional write-up sections — each one only renders once it's filled in
  const caseStudySections = [
    { title: "The problem", body: project.caseStudy?.problem },
    { title: "My approach", body: project.caseStudy?.approach },
    { title: "The outcome", body: project.caseStudy?.outcome },
  ].filter((section) => section.body)

  return (
    <article className="max-w-3xl w-full px-6 py-10 animate-fade-up motion-reduce:animate-none">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="size-4" /> All projects
      </Link>

      <header className="mt-6">
        <h1
          className={`text-4xl md:text-5xl font-bold ${libreBaskerville.className}`}
        >
          {project.title}
        </h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          {project.description}
        </p>

        {project.links && (
          <div className="mt-5 flex flex-wrap gap-3">
            {project.status !== "coming-soon" && project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN_CLASSES} ${accent.btn}`}
              >
                <ExternalLink className="size-4" /> Live site
              </a>
            )}
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={`${BTN_CLASSES} ${accent.btn}`}
              >
                <Github className="size-4" /> Source code
              </a>
            )}
          </div>
        )}
      </header>

      <ProjectVisual
        project={project}
        className="mt-8 h-56 rounded-xl border"
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {project.metrics.map((metric) => (
          <span key={metric} className={METRIC_CHIP_CLASSES}>
            {metric}
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <Badge key={tech} variant="secondary" className="text-xs font-mono">
            {tech}
          </Badge>
        ))}
      </div>

      {caseStudySections.map((section) => (
        <section key={section.title} className="mt-10">
          <h2 className="text-lg font-semibold">{section.title}</h2>
          <p className="mt-3 text-muted-foreground leading-relaxed">
            {section.body}
          </p>
        </section>
      ))}

      <section className="mt-10">
        <h2 className="text-lg font-semibold">What I built</h2>
        <ul className="mt-4 space-y-3">
          {project.details.map((detail) => (
            <li key={detail} className={DETAIL_ITEM_CLASSES}>
              {detail}
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-14 pt-6 border-t flex flex-wrap items-center justify-between gap-4">
        <Link href="/contact" className={`${BTN_CLASSES} ${accent.btn}`}>
          Want something like this? Let&apos;s talk
        </Link>
        <Link
          href={`/projects/${nextProject.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Next: {nextProject.title} <ArrowRight className="size-4" />
        </Link>
      </footer>
    </article>
  )
}
