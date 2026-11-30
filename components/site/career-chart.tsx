import { timeline as rawTimeline } from "@/lib/profile"
import { cn } from "@/lib/utils"

type Bar = { label: string; start: number; end: number; tone: "ink" | "accent" | "muted"; open?: boolean; row?: number }
type Point = { label: string; at: number }
type Lane = { lane: string; items?: readonly Bar[]; points?: readonly Point[] }
type Timeline = { from: number; to: number; lanes: readonly Lane[] }

const timeline = rawTimeline as unknown as Timeline

const ROW = 30

/** A small Gantt of work, study and milestones, drawn with plain CSS. */
export function CareerChart() {
  const { from, to } = timeline
  const span = to - from
  const pos = (x: number) => `${((x - from) / span) * 100}%`
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i)

  return (
    <figure className="rounded-2xl border bg-card p-5 md:p-7">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="eyebrow">Career at a glance · {from}–{to - 1}</span>
        <span className="flex items-center gap-4 text-xs text-muted-foreground">
          <Legend className="bg-ink" label="Regulator" />
          <Legend className="bg-brand" label="Now" />
          <Legend className="bg-ink/20" label="Bank & study" />
        </span>
      </figcaption>

      <div className="mt-6 overflow-x-auto overflow-y-hidden pb-1 [direction:rtl]">
        <div className="min-w-[760px] [direction:ltr]">
          {timeline.lanes.map((lane) => {
            const rows = lane.items ? Math.max(...lane.items.map((b) => (b.row ?? 0) + 1)) : 2
            return (
              <div key={lane.lane} className="grid grid-cols-[6.5rem_1fr] items-stretch border-b border-dashed last:border-b-0">
                <div className="flex items-center py-3 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                  {lane.lane}
                </div>
                <div className="relative my-3" style={{ height: rows * ROW }}>
                  {years.filter((y) => y < to).map((y) => (
                    <span key={y} aria-hidden className="absolute inset-y-0 w-px bg-border/70" style={{ left: pos(y) }} />
                  ))}
                  {lane.items?.map((b) => {
                    const narrow = b.end - b.start < 1.2
                    return (
                      <div
                        key={b.label}
                        title={b.label}
                        className={cn(
                          "absolute flex h-6 items-center overflow-hidden rounded-[6px] px-2 text-[11px] font-medium whitespace-nowrap",
                          b.tone === "ink" && "bg-ink text-paper",
                          b.tone === "accent" && "bg-brand text-paper",
                          b.tone === "muted" && "bg-ink/12 text-ink",
                          b.open && "rounded-r-none [mask-image:linear-gradient(to_right,black_calc(100%_-_22px),transparent)]",
                        )}
                        style={{
                          left: pos(b.start),
                          width: `calc(${pos(b.end)} - ${pos(b.start)})`,
                          top: (b.row ?? 0) * ROW + 3,
                        }}
                      >
                        {!narrow && b.label}
                      </div>
                    )
                  })}
                  {lane.items
                    ?.filter((b) => b.end - b.start < 1.2)
                    .map((b) => {
                      // Bars that run to the chart's right edge get their label on the left instead.
                      const atEdge = b.end >= to - 0.05
                      return (
                        <span
                          key={`${b.label}-label`}
                          className={cn(
                            "absolute text-[11px] whitespace-nowrap",
                            b.tone === "accent" ? "font-medium text-brand" : "text-muted-foreground",
                          )}
                          style={{
                            ...(atEdge
                              ? { right: `calc(100% - ${pos(b.start)} + 6px)` }
                              : { left: `calc(${pos(b.end)} + 6px)` }),
                            top: (b.row ?? 0) * ROW + 7,
                          }}
                        >
                          {b.label}
                        </span>
                      )
                    })}
                  {lane.points?.map((p, i) => (
                    <div key={p.label} className="absolute top-0 bottom-0" style={{ left: pos(p.at) }}>
                      <span className="absolute top-1/2 left-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-brand" />
                      <span
                        className={cn(
                          "absolute left-0 text-[11px] whitespace-nowrap text-ink",
                          (p.at - from) / span > 0.9 ? "-translate-x-full pr-2" : "-translate-x-1/2",
                          i % 2 === 0 ? "top-0" : "bottom-0",
                        )}
                      >
                        {p.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="grid grid-cols-[6.5rem_1fr]">
            <span />
            <div className="relative h-6">
              {years
                .filter((y) => y % 2 === 0)
                .map((y) => (
                  <span
                    key={y}
                    className="absolute top-2 -translate-x-1/2 font-mono text-[11px] text-muted-foreground tabular-nums"
                    style={{ left: pos(y) }}
                  >
                    {y}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>
    </figure>
  )
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("size-2.5 rounded-[3px]", className)} />
      {label}
    </span>
  )
}
