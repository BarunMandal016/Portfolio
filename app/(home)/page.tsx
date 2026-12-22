"use client"
import profile from "../../public/profile.jpg"
import Image from "next/image"
import { useState } from "react"
import {
  Briefcase,
  ArrowRight,
  Calendar,
  ExternalLink,
  GraduationCap,
  Target,
} from "lucide-react"
import Link from "next/link"
import {
  HOME_EXPERIENCES,
  HOME_EDUCATION,
  HOME_PROJECTS,
  CORE_SKILLS,
} from "@/data"
import type { HomeProject } from "@/types"
import { Badge } from "@/components/ui/badge"
import Reveal from "@/components/Reveal"
import GitHubGraph from "@/components/GitHubGraph"
import AssignTaskForm from "@/components/AssignTaskForm"
import ProjectVisual from "@/components/ProjectVisual"
import { libreBaskerville } from "@/lib/fonts"
import {
  ACCENT_STYLES,
  BTN_CLASSES,
  DETAIL_ITEM_CLASSES,
  METRIC_CHIP_CLASSES,
  TAG_CLASSES,
} from "@/lib/project-styles"

function ShippedCard({
  project,
  index,
}: {
  project: HomeProject
  index: number
}) {
  const [flipped, setFlipped] = useState(false)
  const accent = ACCENT_STYLES[project.accent]

  return (
    <Reveal delay={index * 150}>
      <div className="flip-card h-full">
        <div className={`flip-card-inner ${flipped ? "flipped" : ""}`}>
          {/* Front */}
          <div className="flip-face h-full flex flex-col">
            <ProjectVisual project={project} className="h-44" />

            <div className="p-5 flex flex-col gap-4 grow">
              <div>
                <h3
                  className={`text-2xl font-bold ${libreBaskerville.className}`}
                >
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <span key={metric} className={METRIC_CHIP_CLASSES}>
                    {metric}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Badge
                    key={t}
                    variant="secondary"
                    className="text-xs font-mono"
                  >
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 mt-auto border-t">
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Details <ArrowRight className="size-3.5" />
                </button>
                {project.status !== "coming-soon" && project.links?.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-linear-to-r from-accent-blue to-accent-purple px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    View live demo <ExternalLink className="size-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Back */}
          <div className="flip-face flip-face-back p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className={`text-xl font-bold ${libreBaskerville.className}`}>
                {project.title}
              </h3>
              {project.status === "coming-soon" && (
                <span className={`${TAG_CLASSES} ${accent.tag} shrink-0`}>
                  Coming Soon
                </span>
              )}
            </div>
            <ul className="space-y-2.5 overflow-y-auto grow">
              {project.details.map((detail) => (
                <li key={detail} className={DETAIL_ITEM_CLASSES}>
                  {detail}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className={`${BTN_CLASSES} ${accent.btn}`}
              >
                <ArrowRight className="size-3.5 rotate-180" /> Back
              </button>
              <Link
                href={`/projects/${project.slug}`}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Case study →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

function TimelineCard({
  title,
  organization,
  period,
  education = false,
}: {
  title: string
  organization: string
  period: string
  education?: boolean
}) {
  const Icon = education ? GraduationCap : Briefcase

  return (
    <div className="p-4 rounded-xl border bg-sky-200/5 hover:border-accent-blue/40 transition-colors">
      <div className="flex items-start gap-3">
        <div className="mt-1 p-1.5 rounded-lg bg-accent">
          <Icon
            className={`size-3.5 ${education ? "text-accent-purple dark:text-[#a78bca]" : "text-accent-blue"}`}
          />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm font-semibold leading-tight">{title}</h3>
          <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
            <span className="bg-linear-to-br from-accent-blue to-accent-purple bg-clip-text text-transparent font-medium">
              {organization}
            </span>
            <span className="flex items-center gap-0.5">
              <Calendar className="size-3" />
              {period}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionHeader({
  title,
  href,
  linkText,
}: {
  title: string
  href?: string
  linkText?: string
}) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {href && (
        <Link
          href={href}
          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
        >
          {linkText} <ArrowRight className="size-3" />
        </Link>
      )}
    </div>
  )
}

export default function Home() {
  const [showTaskForm, setShowTaskForm] = useState(false)

  return (
    <div className="max-w-5xl w-full">
      <section className="grid grid-cols-1 sm:grid-cols-2 py-14 sm:py-20 gap-8">
        <div className="flex flex-col justify-between">
          <div>
            <h1
              className={`animate-fade-up motion-reduce:animate-none text-4xl md:text-5xl lg:text-6xl font-bold ${libreBaskerville.className}`}
            >
              Barun Mandal
            </h1>

            <p className="animate-fade-up [animation-delay:300ms] motion-reduce:animate-none text-[15px] text-muted-foreground max-w-md leading-relaxed">
              3+ years of hands-on experience in building projects and
              practicing industry standards.
            </p>
          </div>
          <section className="h-max">
            <SectionHeader title="Experience" />
            <div className="grid grid-cols-1 gap-4">
              {HOME_EXPERIENCES.map((job) => (
                <TimelineCard
                  key={job.role}
                  title={job.role}
                  organization={job.company}
                  period={job.period}
                />
              ))}
            </div>

            <div className="mt-8">
              <SectionHeader title="Education" />
              <div className="grid grid-cols-1 gap-4">
                {HOME_EDUCATION.map((edu) => (
                  <TimelineCard
                    key={edu.program}
                    title={edu.program}
                    organization={edu.school}
                    period={edu.period}
                    education
                  />
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="flex items-center sm:justify-end">
          <div className="relative">
            <div className="absolute -inset-1 bg-linear-to-r from-accent-blue to-accent-purple rounded-xl opacity-20 blur-xl" />
            <Image
              src={profile}
              alt="Barun Mandal — Full-Stack Developer"
              width={320}
              height={320}
              priority
              placeholder="blur"
              className="relative object-cover max-w-72 sm:max-w-80 min-w-32 rounded-xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      <GitHubGraph />

      <section className="py-12 border-t border-foreground/25">
        <SectionHeader
          title="My Toolkit"
          href="/skills"
          linkText="All skills"
        />
        <div className="flex flex-wrap gap-2">
          {CORE_SKILLS.map((skill) => (
            <span key={skill} className="skill-pill">
              {skill}
            </span>
          ))}
        </div>
      </section>
      <section id="projects" className="py-12">
        <SectionHeader title="Things I've Been Building" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HOME_PROJECTS.map((project, index) => (
            <ShippedCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="py-16 border-t border-foreground/25">
        <Reveal className="text-center">
          <h2
            className={`text-3xl md:text-4xl font-bold ${libreBaskerville.className}`}
          >
            Got an idea? Let&apos;s ship it.
          </h2>
          <p className="text-[15px] text-muted-foreground mt-3 max-w-xl mx-auto leading-relaxed">
            Hire me for your next project — or just toss me a small task first
            and see how I work. No pressure.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-linear-to-r from-accent-blue to-accent-purple text-white text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Hire Me <ArrowRight className="size-4" />
            </Link>
            <button
              type="button"
              onClick={() => setShowTaskForm((prev) => !prev)}
              className={`${BTN_CLASSES} ${ACCENT_STYLES.blue.btn} px-5 py-2.5`}
            >
              <Target className="size-4" />
              {showTaskForm ? "Hide the task form" : "Test Me First"}
            </button>
          </div>
        </Reveal>

        {showTaskForm && (
          <div className="animate-fade-up motion-reduce:animate-none mt-8 max-w-3xl mx-auto text-left">
            <AssignTaskForm />
          </div>
        )}
      </section>
    </div>
  )
}
