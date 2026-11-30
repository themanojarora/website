import { ioscoFacts, journey, roles } from "@/lib/profile"
import { Reveal, SectionHeading } from "./reveal"

export function Now() {
  const iosco = roles.find((r) => r.id === "iosco")!

  return (
    <section id="now" className="relative overflow-hidden bg-ink py-24 text-paper md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-brand/20 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          tone="dark"
          index="01"
          eyebrow="Now"
          title={
            <>
              Policy Advisor &amp; Data Analyst at <em className="text-brand-soft">IOSCO</em>, Madrid.
            </>
          }
          intro={iosco.summary}
        />

        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-7 md:col-start-4">
            <p className="eyebrow text-paper/60">What I bring to the role</p>
            <ol className="mt-6 space-y-6">
              {iosco.groups[0].points.map((p, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-paper/15 pt-6">
                  <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-relaxed text-paper/85">{p}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-paper/15 md:grid-cols-4">
            {ioscoFacts.map((f) => (
              <div key={f.label} className="bg-ink p-6 md:p-8">
                <p className="display text-4xl text-paper md:text-5xl">{f.value}</p>
                <p className="mt-2 text-sm leading-snug text-paper/60">{f.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-[11px] text-paper/40">About IOSCO · source: iosco.org</p>
        </Reveal>

        <Reveal className="mt-20">
          <p className="eyebrow text-paper/60">The road to Madrid</p>
          <ol className="relative mt-8 grid gap-8 md:grid-cols-5 md:gap-6">
            <span aria-hidden className="absolute top-[7px] right-0 left-0 hidden h-px bg-paper/20 md:block" />
            {journey.map((j, i) => {
              const last = i === journey.length - 1
              return (
                <li key={j.year} className="relative pl-7 md:pl-0">
                  <span
                    aria-hidden
                    className={`absolute top-1 left-0 size-[15px] rounded-full border-2 md:static md:block ${
                      last ? "border-brand bg-brand" : "border-paper/50 bg-ink"
                    }`}
                  />
                  <p className="font-mono text-sm text-paper md:mt-5">{j.year}</p>
                  <p className="eyebrow mt-1 text-paper/50">{j.place}</p>
                  <p className={`mt-3 text-sm leading-relaxed ${last ? "text-paper" : "text-paper/70"}`}>{j.text}</p>
                </li>
              )
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
