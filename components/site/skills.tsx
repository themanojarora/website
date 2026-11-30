import { skills } from "@/lib/profile"
import { Reveal, Section, SectionHeading } from "./reveal"

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        index="04"
        eyebrow="Skills"
        title="Fluent in Python and in prospectuses"
        intro="A toolkit that runs from raw exchange APIs to policy notes, so a supervisory question can go from data to decision in one pair of hands."
      />
      <Reveal className="mt-10">
        <dl className="divide-y rounded-2xl border bg-card">
          {skills.map((g) => (
            <div key={g.group} className="grid gap-3 p-5 md:grid-cols-[13rem_1fr] md:gap-6">
              <dt className="flex items-baseline justify-between gap-3 md:block">
                <span className="font-medium">{g.group}</span>
                <span className="font-mono text-[11px] text-muted-foreground md:mt-1 md:block">{g.items.length} skills</span>
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-md border bg-background px-2.5 py-1 text-[13px]">
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  )
}
