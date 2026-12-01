import { recognition } from "@/lib/profile"
import { Reveal, Section, SectionHeading } from "./reveal"

export function Recognition() {
  return (
    <Section id="recognition">
      <SectionHeading index="05" eyebrow="Speaking & recognition" title="On stage with the world's securities regulators" />
      <ol className="mt-10 divide-y border-y">
        {recognition.map((r, i) => (
          <Reveal as="li" key={r.title} delay={i * 50}>
            <div className="grid gap-2 py-5 md:grid-cols-[7rem_7.5rem_1fr] md:gap-6">
              <p className="font-mono text-sm text-muted-foreground tabular-nums">{r.date}</p>
              <div>
                <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-brand uppercase">
                  {r.kind}
                </span>
              </div>
              <div>
                <h3 className="font-medium">
                  {r.title}
                  <span className="font-normal text-muted-foreground"> · {r.place}</span>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
