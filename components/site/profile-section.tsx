import { profile, stakeholders } from "@/lib/profile"
import { CareerExplorer } from "./career-explorer"
import { Reveal, Section, SectionHeading } from "./reveal"

/** About + current role + experience, combined into one section with the interactive career track. */
export function ProfileSection() {
  return (
    <Section id="profile">
      <SectionHeading index="01" eyebrow="Profile" title="A regulator who builds, and an engineer who knows the rulebook." />

      <div className="mt-10 grid gap-10 md:grid-cols-5">
        <Reveal className="space-y-5 md:col-span-3">
          {profile.intro.map((p, i) => (
            <p key={i} className={i === 0 ? "text-lg leading-relaxed" : "leading-relaxed text-muted-foreground"}>
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={100} className="space-y-8 md:col-span-2">
          <div>
            <p className="eyebrow">Focus areas</p>
            <ul className="mt-3 divide-y border-y">
              {profile.focus.map((f, i) => (
                <li key={f} className="flex items-baseline gap-3 py-2.5 text-sm">
                  <span className="font-mono text-[10px] text-brand">{String(i + 1).padStart(2, "0")}</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Institutions I work with</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {stakeholders.map((s) => (
                <li key={s} className="rounded-full border bg-card px-2.5 py-1 text-xs">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-12">
        <CareerExplorer />
      </Reveal>
    </Section>
  )
}
