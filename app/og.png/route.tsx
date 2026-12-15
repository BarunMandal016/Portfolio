import {
  AUTHOR_NAME,
  AUTHOR_ROLE,
  CORE_SKILLS,
  LOCATION,
  SITE_DESCRIPTION,
} from "@/data"
import { renderOgImage } from "@/lib/og-image"

// Built once at build time and exported as out/og.png
export const dynamic = "force-static"

export function GET() {
  return renderOgImage({
    eyebrow: `${AUTHOR_ROLE} · ${LOCATION}`,
    title: AUTHOR_NAME,
    description: SITE_DESCRIPTION,
    tags: CORE_SKILLS,
  })
}
