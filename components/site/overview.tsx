import { ArrowRight, Award, Languages, Mic } from "lucide-react"
import { heroStats, ioscoFacts, profile } from "@/lib/profile"
import { Reveal } from "./reveal"

/** Opening section: positioning statement plus a bento grid of the headline numbers. */
export function Overview() {
  return (
    <section id="overview" className="pt-6 pb-20 lg:pt-14 md:pb-24">
      <Reveal>
        <p className="eyebrow flex items-center gap-2">
          <span className="text-brand">00</span>
          <span aria-hidden>/</span>
          Overview
        </p>
        <p className="heading mt-4 max-w-3xl text-[2.1rem] leading-[1.08] md:text-5xl">
          Regulation, data and AI for the world&apos;s securities markets.
        </p>
        <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">{profile.tagline}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm text-primary-foreground transition-opacity hover:opacity-90"
          >
            Selected work
            <ArrowRight className="size-4" />
          </a>
          <a
            href="#profile"
            className="inline-flex h-11 items-center gap-2 rounded-full border bg-card px-5 text-sm transition-colors hover:border-foreground/30"
          >
            Career track
          </a>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
        {/* IOSCO feature tile */}
        <Reveal className="col-span-2 md:row-span-2">
          <div className="line-grid relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-card p-6">
            <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-brand/15 blur-3xl" />
            <div className="relative">
              <p className="eyebrow flex items-center gap-2">
                <span className="pulse-dot relative inline-block size-1.5 rounded-full bg-live text-live" />
                Now · Madrid
              </p>
              <p className="heading mt-4 text-2xl leading-tight">Policy Advisor &amp; Data Analyst at IOSCO</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                On secondment from SEBI to the General Secretariat of the International Organization of Securities
                Commissions, the global standard-setter for securities regulation.
              </p>
            </div>
            <dl className="relative mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border">
              {ioscoFacts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse justify-end bg-card/95 p-3.5">
                  <dt className="mt-1 text-xs leading-snug text-muted-foreground">{f.label}</dt>
                  <dd className="font-mono text-xl font-medium tabular-nums">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        {heroStats.map((s, i) => (
          <Metric key={s.label} value={s.value} label={s.label} accent={"accent" in s && s.accent} delay={60 + i * 40} />
        ))}

        <Reveal delay={60} className="col-span-2">
          <Tile icon={<Mic className="size-4" />} kicker="Speaker · Feb 2025">
            <p className="font-medium">IOSCO Asia-Pacific Regional Committee Plenary</p>
            <p className="mt-1 text-sm text-muted-foreground">Generative AI in financial supervision, Vietnam</p>
          </Tile>
        </Reveal>
        <Reveal delay={100}>
          <Tile icon={<Award className="size-4" />} kicker="Winner · 2024">
            <p className="font-medium">SEBI Codeathon</p>
            <p className="mt-1 text-sm text-muted-foreground">3 production tools</p>
          </Tile>
        </Reveal>
        <Reveal delay={140}>
          <Tile icon={<Languages className="size-4" />} kicker="Languages">
            <p className="font-medium">6 spoken</p>
            <p className="mt-1 text-sm text-muted-foreground">incl. Spanish</p>
          </Tile>
        </Reveal>
      </div>
    </section>
  )
}

function Metric({ value, label, delay, accent }: { value: string; label: string; delay?: number; accent?: boolean }) {
  return (
    <Reveal delay={delay}>
      <div className="flex h-full flex-col justify-between rounded-2xl border bg-card p-5">
        <p className={`font-mono text-3xl font-medium tracking-tight tabular-nums md:text-4xl ${accent ? "text-brand" : ""}`}>
          {value}
        </p>
        <p className="mt-6 text-[13px] leading-snug text-muted-foreground">{label}</p>
      </div>
    </Reveal>
  )
}

function Tile({ icon, kicker, children }: { icon: React.ReactNode; kicker: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-2xl border bg-card p-5">
      <div className="flex items-center gap-3">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">{icon}</span>
        <p className="eyebrow">{kicker}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  )
}
