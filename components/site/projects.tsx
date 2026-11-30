"use client"

import { useMemo, useState } from "react"
import { ArrowRight, ArrowUpRight, BarChart3, BrainCircuit, Database, Lock, Workflow } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { projects, type Project, type ProjectCategory } from "@/lib/profile"
import { Reveal, SectionHeading } from "./reveal"

const categoryIcon: Record<ProjectCategory, typeof BrainCircuit> = {
  "AI & LLMs": BrainCircuit,
  "Data & Dashboards": BarChart3,
  Automation: Workflow,
  "Data Engineering": Database,
}

const categories: ("All" | ProjectCategory)[] = ["All", "AI & LLMs", "Data & Dashboards", "Automation", "Data Engineering"]

export function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All")
  const [openId, setOpenId] = useState<string | null>(null)

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )
  const open = projects.find((p) => p.id === openId) ?? null

  return (
    <section id="work" className="border-t bg-paper-2/60 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="05"
          eyebrow="Selected work"
          title={`${projects.length} systems, from LLM due diligence to live public dashboards.`}
          intro="Most of these run inside SEBI and are not public. The dashboards are live, and every card opens a short case study."
        />

        <Reveal className="mt-12 flex flex-wrap gap-2" >
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {categories.map((c) => {
              const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length
              const active = filter === c
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(c)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors",
                    active ? "border-ink bg-ink text-paper" : "bg-card hover:border-ink/30",
                  )}
                >
                  {c}
                  <span className={cn("font-mono text-[11px]", active ? "text-paper/60" : "text-muted-foreground")}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} onOpen={() => setOpenId(p.id)} />
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpenId(null)}>
        <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto rounded-2xl p-0 sm:max-w-3xl">
          {open && <CaseStudy project={open} />}
        </DialogContent>
      </Dialog>
    </section>
  )
}

function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: () => void }) {
  const Icon = categoryIcon[p.category]
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-card text-left transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_18px_40px_-24px_rgba(20,28,46,0.35)] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b bg-paper-2">
        {p.image ? (
          <img
            src={p.image}
            alt=""
            loading="lazy"
            className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="hairline-grid flex size-full flex-col justify-between gap-3 p-5">
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-xl bg-ink text-paper">
                <Icon className="size-5" />
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                <Lock className="size-3" />
                Internal · not public
              </span>
            </div>
            {p.flow && <Flow steps={p.flow} />}
          </div>
        )}
        {p.link && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-card/95 px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase shadow-sm">
            <span className="size-1.5 rounded-full bg-emerald-600" />
            Live
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{p.context}</p>
        <h3 className="mt-3 font-serif text-2xl leading-tight">{p.title}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.summary}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <ul className="flex flex-wrap gap-1.5">
            {p.stack.slice(0, 3).map((s) => (
              <li key={s} className="rounded-md bg-paper-2 px-2 py-0.5 font-mono text-[11px] text-ink-2">
                {s}
              </li>
            ))}
          </ul>
          <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brand" />
        </div>
      </div>
    </button>
  )
}

const flowLabels = ["In", "How", "Out"]

function Flow({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="space-y-1.5">
      {steps.map((s, i) => (
        <li
          key={i}
          className="grid grid-cols-[2.5rem_1fr] items-center gap-2 rounded-lg border bg-card/90 px-3 py-1.5 text-[13px] leading-snug"
        >
          <span className="font-mono text-[10px] tracking-wider text-brand uppercase">{flowLabels[i]}</span>
          <span className="truncate">{s}</span>
        </li>
      ))}
    </ol>
  )
}

function CaseStudy({ project: p }: { project: Project }) {
  return (
    <article>
      {p.image && (
        <div className="max-h-72 overflow-hidden border-b bg-paper-2">
          <img src={p.image} alt={`Screenshot: ${p.title}`} className="w-full object-cover object-top" />
        </div>
      )}
      <div className="p-6 md:p-10">
        <p className="eyebrow">
          {p.category} · {p.context}
        </p>
        <DialogTitle className="display mt-3 text-3xl leading-tight md:text-4xl">{p.title}</DialogTitle>
        <DialogDescription className="mt-3 text-lg leading-relaxed text-muted-foreground">{p.summary}</DialogDescription>

        <dl className="mt-8 grid gap-8 md:grid-cols-[9rem_1fr]">
          {p.flow && (
            <>
              <dt className="eyebrow pt-1 text-ink">At a glance</dt>
              <dd>
                <Flow steps={p.flow} />
              </dd>
            </>
          )}

          <dt className="eyebrow pt-1 text-ink">The problem</dt>
          <dd className="leading-relaxed">{p.problem}</dd>

          <dt className="eyebrow pt-1 text-ink">What I built</dt>
          <dd>
            <ol className="space-y-2.5">
              {p.approach.map((a, i) => (
                <li key={i} className="grid grid-cols-[1.75rem_1fr] leading-relaxed">
                  <span className="font-mono text-xs leading-[1.75] text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
          </dd>

          <dt className="eyebrow pt-1 text-ink">Outcome</dt>
          <dd className="leading-relaxed">{p.outcome}</dd>

          <dt className="eyebrow pt-1 text-ink">Stack</dt>
          <dd>
            <ul className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s} className="rounded-md bg-paper-2 px-2 py-0.5 font-mono text-xs text-ink-2">
                  {s}
                </li>
              ))}
            </ul>
          </dd>
        </dl>

        {p.link && (
          <a
            href={p.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm text-paper transition-colors hover:bg-ink-2"
          >
            {p.link.label}
            <ArrowUpRight className="size-4" />
          </a>
        )}
      </div>
    </article>
  )
}
