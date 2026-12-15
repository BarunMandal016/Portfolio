"use client"
import { useState, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"
import { GITHUB_URL } from "@/data"
import {
  GITHUB_USERNAME,
  fetchContributions,
  type ContributionDay,
} from "@/lib/github"

const LEVEL_COLORS = [
  "var(--gh-level-0)",
  "var(--gh-level-1)",
  "var(--gh-level-2)",
  "var(--gh-level-3)",
  "var(--gh-level-4)",
] as const

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""]

const CONTAINER_CLASSES =
  "overflow-hidden rounded-md border border-border bg-card p-4"
const CELL_CLASSES = "relative size-4 shrink-0 rounded-xs"
// One column = 16px cell (size-4) + 3px gap (gap-0.75); month labels use it to line up
const COLUMN_WIDTH_PX = 19

function groupIntoWeeks(contributions: ContributionDay[]): ContributionDay[][] {
  const weeks: ContributionDay[][] = []
  let currentWeek: ContributionDay[] = []

  for (const day of contributions) {
    // Dates are "YYYY-MM-DD", which JS parses as UTC midnight — read them in UTC
    // so visitors west of UTC don't see every day shifted back by one
    const dayOfWeek = new Date(day.date).getUTCDay()
    if (dayOfWeek === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek)
      currentWeek = []
    }
    currentWeek.push(day)
  }
  if (currentWeek.length > 0) weeks.push(currentWeek)

  return weeks
}

function getMonthLabels(
  weeks: ContributionDay[][],
): { label: string; col: number }[] {
  const labels: { label: string; col: number }[] = []
  let lastMonth = -1

  for (let i = 0; i < weeks.length; i++) {
    const month = new Date(weeks[i][0].date).getUTCMonth()
    if (month !== lastMonth) {
      labels.push({ label: MONTHS[month], col: i })
      lastMonth = month
    }
  }

  return labels
}

function ContributionCell({ day }: { day: ContributionDay }) {
  const [showTooltip, setShowTooltip] = useState(false)
  const dateStr = new Date(day.date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  })

  return (
    <div
      className={CELL_CLASSES}
      style={{ backgroundColor: LEVEL_COLORS[day.level] }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      role="gridcell"
      aria-label={`${day.count} contribution${day.count !== 1 ? "s" : ""} on ${dateStr}`}
    >
      {showTooltip && (
        <div className="gh-tooltip">
          <strong>
            {day.count} contribution{day.count !== 1 ? "s" : ""}
          </strong>
          <span>{dateStr}</span>
        </div>
      )}
    </div>
  )
}

function GraphSkeleton() {
  return (
    <div className={`${CONTAINER_CLASSES} animate-pulse h-40`}>
      <div className="flex justify-evenly">
        {Array.from({ length: 52 }).map((_, w) => (
          <div key={w} className="flex flex-col gap-0.75">
            {Array.from({ length: 7 }).map((_, d) => (
              <div key={d} className={`${CELL_CLASSES} bg-muted`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function ContributionGrid({
  data,
}: {
  data: { total: { lastYear: number }; contributions: ContributionDay[] }
}) {
  const weeks = useMemo(
    () => groupIntoWeeks(data.contributions),
    [data.contributions],
  )
  const monthLabels = useMemo(() => getMonthLabels(weeks), [weeks])

  return (
    <>
      <div
        className={CONTAINER_CLASSES}
        role="grid"
        aria-label="GitHub contribution graph"
      >
        <div className="flex h-4 mb-1">
          <div className="w-8 shrink-0" />
          <div className="gh-grid-scroll">
            <div className="flex relative gap-0.75">
              {monthLabels.map(({ label, col }) => (
                <span
                  key={`${label}-${col}`}
                  className="absolute h-3 text-[0.65rem] text-muted-foreground"
                  style={{ left: `${col * COLUMN_WIDTH_PX}px` }}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex">
          <div className="flex flex-col gap-0.75 w-8 shrink-0">
            {DAY_LABELS.map((label, i) => (
              <span
                key={i}
                className="flex items-center h-4 text-[0.6rem] text-muted-foreground"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="gh-grid-scroll">
            <div className="flex gap-0.75">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-0.75">
                  {week.map((day) => (
                    <ContributionCell key={day.date} day={day} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <p className="text-xs text-muted-foreground">
          {data.total.lastYear} contributions in the last year
        </p>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>Less</span>
          {LEVEL_COLORS.map((color, i) => (
            <div
              key={i}
              className={CELL_CLASSES}
              style={{ backgroundColor: color }}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </>
  )
}

export default function GitHubGraph() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["github-contributions"],
    queryFn: ({ signal }) => fetchContributions(signal),
  })

  if (isError) return null

  return (
    <section className="py-5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">GitHub Activity</h2>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
        >
          @{GITHUB_USERNAME}
        </a>
      </div>

      {isLoading ? <GraphSkeleton /> : data && <ContributionGrid data={data} />}
    </section>
  )
}
