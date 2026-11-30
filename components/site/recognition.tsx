import { recognition } from "@/lib/profile"
import { Reveal, SectionHeading } from "./reveal"

export function Recognition() {
  return (
    <section id="recognition" className="border-t bg-paper-2/60 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="07"
          eyebrow="Speaking & recognition"
          title="On stage with the world's securities regulators."
        />

        <ol className="mt-14 border-t">
          {recognition.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 60}>
              <div className="grid gap-3 border-b py-7 md:grid-cols-12 md:gap-10">
                <p className="font-mono text-sm tabular-nums md:col-span-2">{r.date}</p>
                <div className="md:col-span-2">
                  <span className="inline-block rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] tracking-wider text-paper uppercase">
                    {r.kind}
                  </span>
                </div>
                <div className="md:col-span-8">
                  <h3 className="font-serif text-2xl leading-snug">
                    {r.title}
                    <span className="text-muted-foreground"> · {r.place}</span>
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted-foreground">{r.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
