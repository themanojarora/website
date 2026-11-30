import { ArrowUpRight, MapPin } from "lucide-react"
import { roles } from "@/lib/profile"
import { CareerChart } from "./career-chart"
import { Reveal, SectionHeading } from "./reveal"

export function Experience() {
  return (
    <section id="experience" className="border-t bg-paper-2/60 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="A bank, a national regulator, and now a global standard-setter."
          intro="Each role went deeper into how financial markets are supervised, and into the data and tools that make supervision work."
        />

        <Reveal className="mt-14">
          <CareerChart />
        </Reveal>

        <ol className="mt-16 space-y-6">
          {roles.map((r) => (
            <Reveal as="li" key={r.id}>
              <article className="grid gap-8 rounded-2xl border bg-card p-6 md:grid-cols-12 md:p-10">
                <header className="md:sticky md:top-24 md:col-span-4 md:self-start">
                  <div className="flex items-center gap-3">
                    <span className="display text-5xl leading-none md:text-6xl">{r.orgShort}</span>
                    {r.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 font-mono text-[10px] tracking-wider text-brand uppercase">
                        <span className="pulse-dot relative inline-block size-1.5 rounded-full bg-brand text-brand" />
                        Current
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-mono text-sm tabular-nums">
                    {r.start} — {r.end}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPin className="size-3.5" />
                    {r.location}
                  </p>
                  {r.status && (
                    <p className="mt-4 inline-block rounded-md border border-ink/15 px-2.5 py-1 font-mono text-[11px] tracking-wide text-ink-2">
                      {r.status}
                    </p>
                  )}
                </header>

                <div className="md:col-span-8">
                  <h3 className="font-serif text-3xl leading-tight">{r.title}</h3>
                  <p className="mt-1 text-[15px] text-muted-foreground">
                    {r.org}
                    {r.unit && <> · {r.unit}</>}
                  </p>
                  <p className="mt-5 text-lg leading-relaxed">{r.summary}</p>

                  {r.id === "iosco" ? (
                    <a
                      href="#now"
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
                    >
                      More on my IOSCO role
                      <ArrowUpRight className="size-4" />
                    </a>
                  ) : (
                    <div className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-2">
                      {r.groups.map((g) => (
                        <div key={g.heading}>
                          <h4 className="eyebrow text-ink">{g.heading}</h4>
                          <ul className="mt-3 space-y-3">
                            {g.points.map((p, i) => (
                              <li key={i} className="grid grid-cols-[0.9rem_1fr] text-[15px] leading-relaxed text-muted-foreground">
                                <span aria-hidden className="mt-[0.7em] h-px w-2 bg-brand" />
                                <span>{p}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
