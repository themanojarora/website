import { profile, stakeholders } from "@/lib/profile"
import { Reveal, SectionHeading } from "./reveal"

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          index="02"
          eyebrow="About"
          title={
            <>
              A regulator who builds, and an engineer who knows the <em>rulebook</em>.
            </>
          }
        />

        <div className="mt-14 grid gap-14 md:grid-cols-12 md:gap-10">
          <Reveal className="space-y-6 md:col-span-6 md:col-start-4">
            {profile.intro.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-serif text-2xl leading-snug text-ink md:text-[1.65rem]"
                    : "text-lg leading-relaxed text-muted-foreground"
                }
              >
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={120} className="space-y-10 md:col-span-3">
            <div>
              <p className="eyebrow">Focus areas</p>
              <ul className="mt-4 divide-y border-y">
                {profile.focus.map((f, i) => (
                  <li key={f} className="flex items-baseline gap-3 py-3 text-[15px]">
                    <span className="font-mono text-[11px] text-brand">{String(i + 1).padStart(2, "0")}</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Institutions I have worked with</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stakeholders.map((s) => (
                  <li key={s} className="rounded-full border bg-card px-3 py-1 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
