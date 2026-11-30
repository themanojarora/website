import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { profile } from "@/lib/profile"
import { Reveal } from "./reveal"

export function Contact() {
  const links = [
    { href: `mailto:${profile.email}`, label: "Email", value: profile.email, Icon: Mail },
    { href: profile.linkedin, label: "LinkedIn", value: "in/themanojarora", Icon: Linkedin },
    { href: profile.github, label: "GitHub", value: "themanojarora", Icon: Github },
  ]

  return (
    <section id="contact" className="relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -left-40 size-[34rem] rounded-full bg-brand/25 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-paper/60">
            <span className="text-brand">09</span>
            <span className="h-px w-8 bg-paper/25" />
            Contact
          </p>
          <h2 className="display mt-8 max-w-4xl text-5xl leading-[1.02] text-paper md:text-7xl">
            Let&apos;s talk regulation, data and <em className="text-brand-soft">AI</em>.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
            I&apos;m happy to hear from regulators, researchers and builders working on SupTech, market data or the
            responsible use of AI in finance. ¿Hablamos?
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-paper/15 bg-paper/15 md:grid-cols-3">
          {links.map(({ href, label, value, Icon }) => {
            const external = href.startsWith("http")
            return (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-4 bg-ink p-6 transition-colors hover:bg-ink-2 md:p-8"
              >
                <span>
                  <span className="eyebrow flex items-center gap-2 text-paper/50">
                    <Icon className="size-3.5" />
                    {label}
                  </span>
                  <span className="mt-2 block text-lg break-all text-paper">{value}</span>
                </span>
                <ArrowUpRight className="size-5 shrink-0 text-paper/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </a>
            )
          })}
        </Reveal>

        <Reveal delay={200} className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-ink transition-colors hover:bg-brand-soft"
          >
            <ArrowDownToLine className="size-4" />
            Download CV (PDF)
          </a>
          <span className="inline-flex items-center gap-2 text-paper/60">
            <MapPin className="size-4" />
            {profile.location} · CET
          </span>
        </Reveal>
      </div>

      <footer className="relative border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-paper/50 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p className="max-w-xl md:text-right">
            Views on this site are my own and do not represent IOSCO, SEBI or any other institution.
          </p>
        </div>
      </footer>
    </section>
  )
}
