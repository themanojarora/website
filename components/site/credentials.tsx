import { ChevronDown } from "lucide-react"
import { certifications, education, languages } from "@/lib/profile"
import { cn } from "@/lib/utils"
import { Reveal, Section, SectionHeading } from "./reveal"

export function Credentials() {
  const certCount = certifications.reduce((n, g) => n + g.items.length, 0)

  return (
    <Section id="credentials">
      <SectionHeading
        index="06"
        eyebrow="Education & credentials"
        title="An engineer by training who keeps studying finance and data"
      />

      <Reveal className="mt-10 grid gap-3 md:grid-cols-3">
        {education.map((e) => (
          <div key={e.degree} className="flex flex-col rounded-2xl border bg-card p-5">
            <p className="font-mono text-[11px] text-muted-foreground tabular-nums">{e.period}</p>
            <p className="mt-2 font-semibold leading-snug tracking-tight">{e.degree}</p>
            <p className="mt-1 text-sm text-muted-foreground">{e.school}</p>
            {e.note && (
              <p className="mt-auto pt-4">
                <span className="rounded-md bg-brand-soft px-2 py-0.5 font-mono text-xs text-brand">{e.note}</span>
              </p>
            )}
          </div>
        ))}
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <p className="eyebrow flex items-center gap-2 text-foreground">
            Certifications
            <span className="rounded-full bg-primary px-2 py-0.5 text-primary-foreground">{certCount}</span>
          </p>
          <div className="mt-3 divide-y rounded-2xl border bg-card">
            {certifications.map((g, i) => (
              <details key={g.group} open={i === 0} className="group">
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 select-none hover:bg-muted/50">
                  <span className="font-medium">{g.group}</span>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-muted-foreground">{g.items.length}</span>
                    <ChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
                  </span>
                </summary>
                <ul className="px-5 pb-4">
                  {g.items.map((c) => (
                    <li key={c.name} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-t border-dashed py-2.5 first:border-t-0">
                      <span className="text-sm leading-snug">{c.name}</span>
                      <span className="text-right text-xs text-muted-foreground">
                        {c.issuer}
                        {"year" in c && c.year && <span className="ml-2 font-mono">{c.year}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-2">
          <p className="eyebrow text-foreground">Languages</p>
          <ul className="mt-3 divide-y rounded-2xl border bg-card px-5">
            {languages.map((l) => (
              <li key={l.name} className="flex items-center justify-between gap-4 py-3">
                <span>
                  <span className="text-sm font-medium">{l.name}</span>
                  <span className="ml-2 text-xs text-muted-foreground">{l.label}</span>
                </span>
                <span className="flex gap-1" role="img" aria-label={`${l.label}, ${l.level} of 5`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={cn("h-1.5 w-4 rounded-full", i < l.level ? "bg-brand" : "bg-muted")} />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
