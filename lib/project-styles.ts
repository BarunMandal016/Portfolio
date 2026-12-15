import type { HomeProject } from "@/types"

// Shared Tailwind class strings for project cards and case-study pages
export const TAG_CLASSES =
  "inline-flex items-center px-3 py-1 rounded-md border text-[0.7rem] font-semibold font-mono tracking-wide"
export const BTN_CLASSES =
  "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border text-sm font-semibold transition-all duration-300 cursor-pointer"
export const METRIC_CHIP_CLASSES =
  "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20"
export const DETAIL_ITEM_CLASSES =
  "relative pl-4 text-sm text-muted-foreground leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.55em] before:size-[5px] before:rounded-full before:bg-accent-blue/50"

export const ACCENT_STYLES: Record<
  HomeProject["accent"],
  { visual: string; tag: string; btn: string; node: string }
> = {
  blue: {
    visual: "bg-linear-to-br from-accent-blue/25 to-accent-blue/10",
    tag: "bg-accent-blue/15 text-accent-blue border-accent-blue/30",
    btn: "text-accent-blue bg-accent-blue/10 border-accent-blue/25 hover:bg-accent-blue/20 hover:border-accent-blue/50",
    node: "bg-accent-blue",
  },
  purple: {
    visual: "bg-linear-to-br from-accent-purple/30 to-accent-purple/10",
    tag: "bg-accent-purple/15 text-accent-purple dark:text-[#a78bca] border-accent-purple/40",
    btn: "text-accent-purple dark:text-[#a78bca] bg-accent-purple/10 border-accent-purple/30 hover:bg-accent-purple/20 hover:border-accent-purple/55",
    node: "bg-accent-purple",
  },
  amber: {
    visual: "bg-linear-to-br from-amber-500/25 to-red-500/10",
    tag: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/35",
    btn: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/25 hover:bg-amber-500/20 hover:border-amber-500/50",
    node: "bg-linear-to-br from-amber-500 to-red-500",
  },
}
