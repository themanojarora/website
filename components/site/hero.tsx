import { ArrowDownToLine, ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import { heroStats, profile } from "@/lib/profile"
import { Reveal } from "./reveal"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      <div
        aria-hidden
        className="hairline-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black_10%,transparent_65%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-end gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <Reveal>
              <a
                href="#now"
                className="group inline-flex items-center gap-3 rounded-full border bg-card/70 py-1.5 pr-4 pl-3 text-sm shadow-[0_1px_0_rgba(0,0,0,0.03)] backdrop-blur transition-colors hover:border-brand/40"
              >
                <span className="pulse-dot relative inline-block size-2 rounded-full bg-brand text-brand" />
                <span>
                  Now at <strong className="font-medium">IOSCO</strong> in Madrid
                </span>
                <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </a>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display mt-8 text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.92]">{profile.name}</h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 font-serif text-2xl leading-snug text-ink-2 italic md:text-[2rem]">
                Policy Advisor &amp; Data Analyst at the International Organization of Securities Commissions.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{profile.tagline}</p>
            </Reveal>

            <Reveal delay={320} className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-paper transition-colors hover:bg-ink-2"
              >
                See my work
                <ArrowRight className="size-4" />
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border bg-card px-6 py-3 transition-colors hover:border-ink/30"
              >
                <ArrowDownToLine className="size-4" />
                Download CV
              </a>
              <div className="ml-1 flex items-center gap-1">
                <IconLink href={profile.linkedin} label="LinkedIn">
                  <Linkedin className="size-[18px]" />
                </IconLink>
                <IconLink href={profile.github} label="GitHub">
                  <Github className="size-[18px]" />
                </IconLink>
                <IconLink href={`mailto:${profile.email}`} label="Email">
                  <Mail className="size-[18px]" />
                </IconLink>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="md:col-span-5">
            <figure className="relative mx-auto max-w-sm md:ml-auto md:max-w-none">
              <div className="absolute -inset-3 -z-10 rounded-[1.75rem] border border-dashed border-ink/15" aria-hidden />
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-paper-2 ring-1 ring-ink/10">
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  className="size-full object-cover object-[50%_35%]"
                  width={762}
                  height={762}
                />
              </div>
              <figcaption className="absolute -bottom-6 -left-4 rounded-xl border bg-card/95 px-4 py-3 shadow-lg backdrop-blur md:-left-8">
                <p className="eyebrow">Based in</p>
                <p className="font-serif text-xl">Madrid, Spain</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">40.4168° N · 3.7038° W</p>
              </figcaption>
              <div className="absolute top-4 -right-3 rotate-2 rounded-md bg-ink px-3 py-1.5 font-mono text-[11px] tracking-wider text-paper uppercase shadow-md">
                IOSCO · General Secretariat
              </div>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden border-y bg-border md:mt-24 md:grid-cols-4">
            {heroStats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse justify-end bg-background py-7 pr-4 pl-4 first:pl-0 md:pr-6 md:pl-6 md:first:pl-0 [&:nth-child(3)]:pl-0 md:[&:nth-child(3)]:pl-6"
              >
                <dt className="mt-2 max-w-[16rem] text-sm leading-snug text-muted-foreground">{s.label}</dt>
                <dd className="display text-5xl tabular-nums md:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const external = href.startsWith("http")
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-paper-2 hover:text-ink"
    >
      {children}
    </a>
  )
}
