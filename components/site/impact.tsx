import { approach, impact } from "@/lib/profile"
import { Reveal, SectionHeading } from "./reveal"

export function Impact() {
  return (
    <section id="impact" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="04"
          eyebrow="Impact"
          title="Measured in days saved, pages read and tools other teams adopted."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impact.map((m, i) => (
            <Reveal key={m.title} delay={i * 80} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border bg-card p-6">
                <p className="display text-5xl tabular-nums">{m.metric}</p>
                <p className="mt-1 font-mono text-[11px] tracking-wider text-brand uppercase">{m.unit}</p>
                <h3 className="mt-8 font-medium">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-24 grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3">
            <p className="eyebrow">Method</p>
          </div>
          <div className="md:col-span-9">
            <h3 className="display text-3xl md:text-4xl">How I build AI that a regulator can rely on.</h3>
          </div>
        </Reveal>

        <ol className="relative mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute top-5 right-[12.5%] left-[12.5%] hidden h-px bg-border md:block" />
          {approach.map((s, i) => (
            <Reveal as="li" key={s.step} delay={i * 90} className="relative">
              <span className="relative z-10 flex size-10 items-center justify-center rounded-full border bg-background font-mono text-sm md:mx-auto">
                {s.step}
              </span>
              <h4 className="mt-5 font-serif text-xl leading-snug md:text-center">{s.title}</h4>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground md:text-center">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
