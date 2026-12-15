import type { Metadata } from "next"
import { Download, ExternalLink, FileText } from "lucide-react"
import {
  AUTHOR_NAME,
  AUTHOR_ROLE,
  LOCATION,
  RESUME_PDF,
  SITE_URL,
} from "@/data"
import { Button } from "@/components/ui/button"
import { libreBaskerville } from "@/lib/fonts"

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${AUTHOR_NAME}, ${AUTHOR_ROLE} based in ${LOCATION}. View it online or download the PDF.`,
  alternates: { canonical: `${SITE_URL}/resume` },
}

const PRIMARY_BUTTON_CLASSES =
  "cursor-pointer text-white bg-linear-to-r from-accent-blue to-accent-purple hover:opacity-90"

function DownloadButton() {
  return (
    <Button asChild className={PRIMARY_BUTTON_CLASSES}>
      <a href={RESUME_PDF.href} download={RESUME_PDF.fileName}>
        <Download /> Download PDF
      </a>
    </Button>
  )
}

function OpenButton({ label }: { label: string }) {
  return (
    <Button asChild variant="outline" className="cursor-pointer">
      <a href={RESUME_PDF.href} target="_blank" rel="noopener noreferrer">
        <ExternalLink /> {label}
      </a>
    </Button>
  )
}

export default function ResumePage() {
  return (
    <section className="max-w-5xl w-full px-6 py-10 animate-fade-up motion-reduce:animate-none">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className={`text-4xl font-bold ${libreBaskerville.className}`}>
            Resume
          </h1>
          <p className="mt-2 text-muted-foreground">
            {AUTHOR_ROLE} · {LOCATION}
          </p>
        </div>
        <div className="hidden md:flex flex-wrap gap-3">
          <OpenButton label="Open in new tab" />
          <DownloadButton />
        </div>
      </header>

      {/* Desktop browsers display the PDF inline */}
      <iframe
        src={`${RESUME_PDF.href}#view=FitH`}
        title={`${AUTHOR_NAME}'s resume (PDF)`}
        className="mt-8 hidden md:block w-full h-[85vh] rounded-xl border bg-white"
      />

      {/* Most mobile browsers can't show a PDF inside a page, so offer it directly */}
      <div className="mt-8 md:hidden flex flex-col items-center gap-4 rounded-xl border bg-card p-8 text-center">
        <FileText className="size-10 text-accent-blue" />
        <p className="text-sm text-muted-foreground">
          View my resume in your browser&apos;s PDF viewer, or download a copy.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <OpenButton label="View resume" />
          <DownloadButton />
        </div>
      </div>
    </section>
  )
}
