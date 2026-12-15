import type { MetadataRoute } from "next"
import { HOME_PROJECTS, SITE_URL } from "@/data"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/skills",
    "/resume",
    "/contact",
    ...HOME_PROJECTS.map((project) => `/projects/${project.slug}`),
  ]

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }))
}
