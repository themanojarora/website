"use client"

import { useRef, useState, type KeyboardEvent } from "react"
import { ChevronDown, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"
import { journey, roles, timeline as rawTimeline, type Role } from "@/lib/profile"

type Bar = {
  label: string
  start: number
  end: number
  tone: "ink" | "accent" | "muted"
  open?: boolean
  row?: number
  roleId?: string
}
type Point = { label: string; at: number }
type Lane = { lane: string; items?: readonly Bar[]; points?: readonly Point[] }
type Timeline = { from: number; to: number; lanes: readonly Lane[] }

const timeline = rawTimeline as unknown as Timeline
const ROW = 30

/** Interactive career track (click a bar) synced with IOSCO | SEBI | SBI tabs. */
export function CareerExplorer() {
  const [selected, setSelected] = useState(roles[0].id)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const role = roles.find((r) => r.id === selected) ?? roles[0]

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
    e.preventDefault()
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + roles.length) % roles.length
    setSelected(roles[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div className="border-b p-5 md:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="eyebrow">Career track · {timeline.from} – today</p>
          <p className="text-xs text-muted-foreground">Select a role on the track or in the tabs</p>
        </div>
        <Track selected={selected} onSelect={setSelected} />
      </div>

      <div role="tablist" aria-label="Roles" className="grid grid-cols-3 border-b">
        {roles.map((r, i) => {
          const on = r.id === selected
          return (
            <button
              key={r.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`tab-${r.id}`}
              aria-selected={on}
              aria-controls="role-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setSelected(r.id)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={cn(
                "relative px-4 py-3.5 text-left transition-colors md:px-6",
                i > 0 && "border-l",
                on ? "bg-background/60" : "hover:bg-muted/60",
              )}
            >
              <span className="flex items-center gap-2 font-semibold">
                {r.orgShort}
                {r.current && <span className="size-1.5 rounded-full bg-live" aria-label="current" />}
              </span>
              <span className="mt-0.5 block font-mono text-[11px] text-muted-foreground tabular-nums">
                {r.start} – {r.end}
              </span>
              {on && <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-brand" />}
            </button>
          )
        })}
      </div>

      <div role="tabpanel" id="role-panel" aria-labelledby={`tab-${role.id}`} className="p-5 md:p-7">
        <RolePanel key={role.id} role={role} />
      </div>
    </div>
  )
}

function Track({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const { from, to } = timeline
  const span = to - from
  const frac = (x: number) => (x - from) / span
  const pos = (x: number) => `${frac(x) * 100}%`
  const years = Array.from({ length: to - from }, (_, i) => from + i)

  return (
    // rtl wrapper so narrow screens open scrolled to the most recent years
    <div className="mt-5 overflow-x-auto overflow-y-hidden pb-1 [direction:rtl]">
      <div className="min-w-[680px] [direction:ltr]">
        {timeline.lanes.map((lane) => {
          const rows = lane.items ? Math.max(...lane.items.map((b) => (b.row ?? 0) + 1)) : 2
          return (
            <div key={lane.lane} className="grid grid-cols-[5.5rem_1fr] border-b border-dashed last:border-b-0">
              <div className="flex items-center py-2.5 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                {lane.lane}
              </div>
              <div className="relative my-2.5" style={{ height: rows * ROW }}>
                {years.map((y) => (
                  <span key={y} aria-hidden className="absolute inset-y-0 w-px bg-border/70" style={{ left: pos(y) }} />
                ))}

                {lane.items?.map((b) => {
                  const narrow = b.end - b.start < 1.2
                  const interactive = Boolean(b.roleId)
                  const on = interactive && b.roleId === selected
                  const fill =
                    b.tone === "ink"
                      ? "var(--foreground)"
                      : b.tone === "accent"
                        ? "var(--brand)"
                        : "color-mix(in oklch, var(--muted-foreground) 20%, transparent)"
                  const cls = cn(
                    "absolute flex h-6 items-center overflow-hidden rounded-md px-2 text-[11px] font-medium whitespace-nowrap transition-shadow",
                    b.tone === "ink" && "text-background",
                    b.tone === "accent" && "text-brand-foreground",
                    b.tone === "muted" && "text-foreground",
                    b.open && "rounded-r-none",
                    interactive && "cursor-pointer hover:ring-2 hover:ring-brand/50",
                    on && "ring-2 ring-brand ring-offset-2 ring-offset-card",
                  )
                  const style = {
                    left: pos(b.start),
                    width: `calc(${pos(b.end)} - ${pos(b.start)})`,
                    top: (b.row ?? 0) * ROW + 3,
                    // Open-ended (ongoing) bars fade out at the right instead of stopping.
                    background: b.open ? `linear-gradient(to right, ${fill} calc(100% - 22px), transparent)` : fill,
                  }
                  return interactive ? (
                    <button
                      key={b.label}
                      type="button"
                      title={`Show ${b.label}`}
                      aria-label={`Show ${b.label}`}
                      aria-pressed={on}
                      onClick={() => onSelect(b.roleId!)}
                      className={cls}
                      style={style}
                    >
                      {!narrow && b.label}
                    </button>
                  ) : (
                    <div key={b.label} title={b.label} className={cls} style={style}>
                      {!narrow && b.label}
                    </div>
                  )
                })}

                {lane.items
                  ?.filter((b) => b.end - b.start < 1.2)
                  .map((b) => {
                    const atEdge = b.end >= to - 0.05
                    return (
                      <span
                        key={`${b.label}-label`}
                        className={cn(
                          "pointer-events-none absolute text-[11px] whitespace-nowrap",
                          b.tone === "accent" ? "font-medium text-brand" : "text-muted-foreground",
                        )}
                        style={{
                          ...(atEdge ? { right: `calc(100% - ${pos(b.start)} + 8px)` } : { left: `calc(${pos(b.end)} + 6px)` }),
                          top: (b.row ?? 0) * ROW + 7,
                        }}
                      >
                        {b.label}
                      </span>
                    )
                  })}

                {lane.points?.map((p, i) => (
                  <div key={p.label} className="absolute inset-y-0" style={{ left: pos(p.at) }}>
                    <span className="absolute top-1/2 left-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-brand" />
                    <span
                      className={cn(
                        "absolute left-0 text-[11px] whitespace-nowrap",
                        i % 2 === 0 ? "top-0" : "bottom-0",
                        frac(p.at) > 0.9 ? "-translate-x-full pr-2" : "-translate-x-1/2",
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

        <div className="grid grid-cols-[5.5rem_1fr]">
          <span />
          <div className="relative h-6">
            {years
              .filter((y) => y % 2 === 0)
              .map((y) => (
                <span
                  key={y}
                  className="absolute top-2 -translate-x-1/2 font-mono text-[10px] text-muted-foreground tabular-nums"
                  style={{ left: pos(y) }}
                >
                  {y}
                </span>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function RolePanel({ role }: { role: Role }) {
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="heading text-2xl">{role.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {role.org}
            {role.unit && <> · {role.unit}</>}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Chip className="font-mono tabular-nums">
            {role.start} – {role.end}
          </Chip>
          <Chip>
            <MapPin className="size-3" />
            {role.location}
          </Chip>
          {role.status && <Chip className="border-brand/30 bg-brand-soft text-foreground">{role.status}</Chip>}
        </div>
      </div>

      <p className="mt-5 max-w-3xl leading-relaxed">{role.summary}</p>

      {role.id === "iosco" ? (
        <div className="mt-7 grid gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow text-foreground">{role.groups[0].heading}</p>
            <ol className="mt-3 space-y-3">
              {role.groups[0].points.map((p, i) => (
                <li key={i} className="grid grid-cols-[1.75rem_1fr] text-[15px] leading-relaxed text-muted-foreground">
                  <span className="font-mono text-xs leading-[1.75] text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="eyebrow text-foreground">The road to Madrid</p>
            <ol className="relative mt-4 space-y-4 border-l pl-5">
              {journey.map((j, i) => {
                const last = i === journey.length - 1
                return (
                  <li key={j.year} className="relative">
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2",
                        last ? "border-brand bg-brand" : "border-muted-foreground/50 bg-card",
                      )}
                    />
                    <p className="font-mono text-xs text-muted-foreground">
                      {j.year} · {j.place}
                    </p>
                    <p className={cn("mt-0.5 text-sm leading-snug", last ? "font-medium" : "text-muted-foreground")}>{j.text}</p>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      ) : (
        <div className="mt-6 divide-y rounded-xl border">
          {role.groups.map((g, i) => (
            <details key={g.heading} open={i === 0} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-4 py-3.5 select-none hover:bg-muted/50 md:px-5">
                <span className="font-medium">{g.heading}</span>
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-muted-foreground">{g.points.length} points</span>
                  <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
                </span>
              </summary>
              <ul className="space-y-2.5 px-4 pb-5 md:px-5">
                {g.points.map((p, j) => (
                  <li key={j} className="grid grid-cols-[0.9rem_1fr] text-[15px] leading-relaxed text-muted-foreground">
                    <span aria-hidden className="mt-[0.7em] h-px w-2 bg-brand" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      )}
    </div>
  )
}

function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 text-xs", className)}>
      {children}
    </span>
  )
}
