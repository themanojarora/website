import { approach } from "@/lib/profile"
import { Reveal, Section, SectionHeading } from "./reveal"

export function Method() {
  return (
    <Section id="method">
      <SectionHeading
        index="03"
        eyebrow="Method"
        title="How I build AI that a regulator can rely on"
        intro="The same four steps sit behind every system above."
      />
      <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
        {approach.map((s, i) => (
          <Reveal as="li" key={s.step} delay={i * 70} className="bg-card p-6">
            <span className="font-mono text-xs text-brand">{s.step}</span>
            <h3 className="mt-3 font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
