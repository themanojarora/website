import { skills } from "@/lib/profile"
import { Reveal, SectionHeading } from "./reveal"

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="06"
          eyebrow="Skills"
          title="Fluent in Python and in prospectuses."
          intro="A working toolkit that runs from raw exchange APIs to policy notes, so one person can carry a supervisory question from data to decision."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={(i % 3) * 80} className="bg-card p-6 md:p-8">
              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-2xl">{g.group}</h3>
                <span className="font-mono text-[11px] text-muted-foreground">{String(g.items.length).padStart(2, "0")}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border bg-background px-3 py-1 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
