import type { Metadata } from "next"
import "./globals.css"
import Navbar from "@/components/NavBar"
import miniIcon from "../public/mini.jpg"
import Footer from "@/components/Footer"
import {
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_URL,
  AUTHOR_NAME,
  AUTHOR_ROLE,
  SITE_KEYWORDS,
} from "@/data"
import JsonLd from "@/components/JsonLd"
import TanStackQueryClientProvider from "@/app/TanStackQueryClientProvider"
import { ThemeProvider } from "next-themes"
import { Toaster } from "@/components/ui/sonner"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"
import { OG_SIZE } from "@/lib/og-image"

const OG_ALT = `${AUTHOR_NAME} — ${AUTHOR_ROLE}`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${AUTHOR_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: AUTHOR_NAME }],
  creator: AUTHOR_NAME,
  icons: {
    icon: miniIcon.src,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: AUTHOR_NAME,
    type: "website",
    locale: "en_US",
    // Generated at build time by app/og.png/route.tsx
    images: [{ url: "/og.png", ...OG_SIZE, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TanStackQueryClientProvider>
            <JsonLd />
            <div className="bg-foreground/5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 py-3 text-sm text-center border-b border-white print:hidden">
              <div className="size-1.5 border bg-amber-300 animate-pulse-dot rounded-full"></div>
              <span>Open to work — Remote · Full-time · Contract</span>
            </div>
            <Navbar />
            <main className="flex-1 flex justify-center">{children}</main>
            <Footer />
            <Toaster />
          </TanStackQueryClientProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
