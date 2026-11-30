import { certifications, education, languages } from "@/lib/profile"
import { cn } from "@/lib/utils"
import { Reveal, SectionHeading } from "./reveal"

export function Credentials() {
  const certCount = certifications.reduce((n, g) => n + g.items.length, 0)

  return (
    <section id="credentials" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="08"
          eyebrow="Education & credentials"
          title="An engineer by training who keeps studying finance and data."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h3 className="eyebrow text-ink">Education</h3>
            <ol className="mt-5 space-y-4">
              {education.map((e) => (
                <li key={e.degree} className="rounded-2xl border bg-card p-6">
                  <p className="font-mono text-xs text-muted-foreground tabular-nums">{e.period}</p>
                  <p className="mt-2 font-serif text-2xl leading-snug">{e.degree}</p>
                  <p className="mt-1 text-[15px] text-muted-foreground">{e.school}</p>
                  {e.note && (
                    <p className="mt-3 inline-block rounded-md bg-brand-soft px-2 py-0.5 font-mono text-xs text-brand">
                      {e.note}
                    </p>
                  )}
                </li>
              ))}
            </ol>

            <h3 className="eyebrow mt-12 text-ink">Languages</h3>
            <ul className="mt-5 divide-y rounded-2xl border bg-card px-6">
              {languages.map((l) => (
                <li key={l.name} className="flex items-center justify-between gap-4 py-3.5">
                  <span className="font-medium">{l.name}</span>
                  <span className="flex items-center gap-3">
                    <span className="hidden text-sm text-muted-foreground sm:inline">{l.label}</span>
                    <span className="flex gap-1" aria-label={`${l.label}, ${l.level} of 5`} role="img">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className={cn("h-2 w-5 rounded-full", i < l.level ? "bg-ink" : "bg-ink/10")} />
                      ))}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <h3 className="eyebrow flex items-center gap-3 text-ink">
              Certifications
              <span className="rounded-full bg-ink px-2 py-0.5 text-paper">{certCount}</span>
            </h3>
            <div className="mt-5 space-y-8">
              {certifications.map((g) => (
                <div key={g.group}>
                  <p className="font-serif text-xl">{g.group}</p>
                  <ul className="mt-3 divide-y border-y">
                    {g.items.map((c) => (
                      <li key={c.name} className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-3">
                        <span className="text-[15px] leading-snug">{c.name}</span>
                        <span className="text-right text-sm text-muted-foreground">
                          {c.issuer}
                          {"year" in c && c.year && <span className="ml-2 font-mono text-xs">{c.year}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
