import { AUTHOR_NAME, HOME_PROJECTS, getProject } from "@/data"
import { renderOgImage } from "@/lib/og-image"

// One link-preview image per project, built at build time as out/projects/<slug>/og.png
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return HOME_PROJECTS.map((project) => ({ slug: project.slug }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return new Response("Not found", { status: 404 })

  return renderOgImage({
    eyebrow: `${AUTHOR_NAME}${project.status === "coming-soon" ? " · Coming Soon" : ""}`,
    title: project.title,
    description: project.description,
    tags: project.tech,
  })
}
