"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight, Github, Lock, Plus } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { projects, type Project, type ProjectCategory } from "@/lib/profile"
import { ArchDiagram } from "./arch-diagram"
import { Reveal, Section, SectionHeading } from "./reveal"

const categories: ("All" | ProjectCategory)[] = ["All", "AI & LLMs", "Data & Dashboards", "Automation", "Data Engineering"]

export function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All")
  const [openId, setOpenId] = useState<string | null>(null)

  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter])
  const open = projects.find((p) => p.id === openId) ?? null

  return (
    <Section id="work">
      <SectionHeading
        index="02"
        eyebrow="Selected work"
        title={`${projects.length} systems, from LLM due diligence to live dashboards`}
        intro="Each card shows how the system works, from data in to result out. Most run inside SEBI and are not public; cards marked Live link to working versions."
      />

      <Reveal className="mt-8">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5 rounded-full border bg-card p-1 sm:inline-flex">
          {categories.map((c) => {
            const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length
            const on = filter === c
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(c)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors",
                  on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {c}
                <span className={cn("font-mono text-[10px]", on ? "opacity-70" : "opacity-60")}>{count}</span>
              </button>
            )
          })}
        </div>
      </Reveal>

      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {visible.map((p) => (
          <li key={p.id}>
            <ProjectCard project={p} onOpen={() => setOpenId(p.id)} />
          </li>
        ))}
      </ul>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpenId(null)}>
        <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto rounded-2xl p-0 sm:max-w-3xl">
          {open && <CaseStudy project={open} />}
        </DialogContent>
      </Dialog>
    </Section>
  )
}

function ProjectCard({ project: p, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-card text-left transition-all hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.35)] focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
    >
      <div className="dot-grid relative border-b px-4 pt-3 pb-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">{p.category}</span>
          {p.links?.length ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase">
              <span className="size-1.5 rounded-full bg-live" />
              {p.links.some((l) => l.kind === "live") ? "Live" : "Public"}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
              <Lock className="size-3" />
              Internal
            </span>
          )}
        </div>
        <ArchDiagram arch={p.arch} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow">{p.context}</p>
        <h3 className="mt-2 text-lg leading-snug font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <ul className="flex flex-wrap gap-1.5">
            {p.stack.slice(0, 3).map((s) => (
              <li key={s} className="rounded-md bg-muted px-2 py-0.5 font-mono text-[11px]">
                {s}
              </li>
            ))}
          </ul>
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
            <Plus className="size-4" />
          </span>
        </div>
      </div>
    </button>
  )
}

function CaseStudy({ project: p }: { project: Project }) {
  return (
    <article>
      <div className="dot-grid border-b p-6 pr-12 md:p-8 md:pr-14">
        <p className="eyebrow">
          {p.category} · {p.context}
        </p>
        <DialogTitle className="heading mt-3 text-2xl leading-tight md:text-3xl">{p.title}</DialogTitle>
        <DialogDescription className="mt-3 leading-relaxed text-muted-foreground">{p.summary}</DialogDescription>
        <div className="mt-6 rounded-xl border bg-card p-4">
          <ArchDiagram arch={p.arch} size="lg" />
        </div>
      </div>

      <div className="p-6 md:p-8">
        <dl className="grid gap-7 md:grid-cols-[8.5rem_1fr]">
          <dt className="eyebrow pt-1 text-foreground">The problem</dt>
          <dd className="leading-relaxed">{p.problem}</dd>

          <dt className="eyebrow pt-1 text-foreground">What I built</dt>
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

          <dt className="eyebrow pt-1 text-foreground">Outcome</dt>
          <dd className="leading-relaxed">{p.outcome}</dd>

          <dt className="eyebrow pt-1 text-foreground">Stack</dt>
          <dd>
            <ul className="flex flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <li key={s} className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs">
                  {s}
                </li>
              ))}
            </ul>
          </dd>

          {p.image && (
            <>
              <dt className="eyebrow pt-1 text-foreground">Screenshot</dt>
              <dd>
                <img
                  src={p.image}
                  alt={`Screenshot: ${p.title}`}
                  loading="lazy"
                  className="max-h-80 w-full rounded-lg border object-cover object-top"
                />
              </dd>
            </>
          )}
        </dl>

        {p.links?.length ? (
          <div className="mt-8 flex flex-wrap gap-2">
            {p.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm transition-opacity hover:opacity-90",
                  i === 0 ? "bg-primary text-primary-foreground" : "border bg-card",
                )}
              >
                {l.kind === "code" ? <Github className="size-4" /> : null}
                {l.label}
                <ArrowUpRight className="size-4" />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  )
}
