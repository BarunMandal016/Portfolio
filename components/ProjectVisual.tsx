import type { HomeProject } from "@/types"
import { ACCENT_STYLES, TAG_CLASSES } from "@/lib/project-styles"
import { cn } from "@/lib/utils"

const DOC_LINE_WIDTHS = ["w-3/4", "w-full", "w-5/6", "w-2/3"]

export default function ProjectVisual({
  project,
  className,
}: {
  project: HomeProject
  className?: string
}) {
  const accent = ACCENT_STYLES[project.accent]

  return (
    <div
      className={cn(
        "relative p-5 flex items-center justify-center gap-4",
        accent.visual,
        className,
      )}
    >
      {project.status === "coming-soon" && (
        <span className={`${TAG_CLASSES} ${accent.tag} absolute top-3 right-3`}>
          Coming Soon
        </span>
      )}
      <div className="w-20 h-24 rounded-md border border-foreground/20 bg-foreground/5 p-2.5 space-y-2">
        {DOC_LINE_WIDTHS.map((width) => (
          <div
            key={width}
            className={`h-1.5 rounded-full bg-foreground/25 ${width}`}
          />
        ))}
      </div>
      <div className="w-8 border-t-2 border-dashed border-foreground/30" />
      <div
        className={`rounded-lg px-4 py-3 text-center shadow-lg ${accent.node}`}
      >
        <div className="text-xs font-bold text-white">
          {project.visual.node}
        </div>
        <div className="text-[10px] text-white/70">{project.visual.sub}</div>
      </div>
    </div>
  )
}
