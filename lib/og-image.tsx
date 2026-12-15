import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { SITE_URL } from "@/data"

export const OG_SIZE = { width: 1200, height: 630 }

const ACCENT_BLUE = "#667eea"
const ACCENT_PURPLE = "#764ba2"

/**
 * Renders a branded 1200×630 link-preview card (Open Graph image) at build time.
 * Uses inline styles because the image renderer (Satori) doesn't support CSS classes.
 *
 * @returns An `ImageResponse` (PNG) to return from a static route handler, e.g. app/og.png/route.tsx.
 */
export async function renderOgImage({
  eyebrow,
  title,
  description,
  tags,
}: {
  eyebrow: string
  title: string
  description: string
  tags: string[]
}) {
  const photo = await readFile(join(process.cwd(), "public/profile.jpg"))
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`
  const domain = new URL(SITE_URL).hostname.replace(/^www\./, "")

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#e6edf3",
        backgroundColor: "#0d1117",
        backgroundImage: `radial-gradient(circle at 85% 20%, ${ACCENT_PURPLE}55, transparent 45%), radial-gradient(circle at 10% 90%, ${ACCENT_BLUE}40, transparent 45%)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 28, color: ACCENT_BLUE, letterSpacing: 1 }}>
            {eyebrow}
          </div>
          <div style={{ fontSize: 76, lineHeight: 1.1, marginTop: 16 }}>
            {title}
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.45,
              marginTop: 24,
              color: "#9da7b3",
            }}
          >
            {description}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og (Satori) only renders plain <img> */}
        <img
          src={photoSrc}
          width={240}
          height={240}
          alt=""
          style={{
            borderRadius: 9999,
            border: `6px solid ${ACCENT_BLUE}`,
            objectFit: "cover",
          }}
        />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {tags.slice(0, 5).map((tag) => (
            <div
              key={tag}
              style={{
                fontSize: 22,
                padding: "8px 18px",
                borderRadius: 10,
                border: `1px solid ${ACCENT_BLUE}66`,
                background: `${ACCENT_BLUE}1f`,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 24, color: "#9da7b3" }}>{domain}</div>
      </div>
    </div>,
    OG_SIZE,
  )
}
