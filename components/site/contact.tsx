import { ArrowDownToLine, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { profile } from "@/lib/profile"
import { Reveal, Section, SectionHeading } from "./reveal"

export function Contact() {
  const links = [
    { href: `mailto:${profile.email}`, label: "Email", value: profile.email, Icon: Mail },
    { href: profile.linkedin, label: "LinkedIn", value: "in/themanojarora", Icon: Linkedin },
    { href: profile.github, label: "GitHub", value: "themanojarora", Icon: Github },
  ]

  return (
    <>
      <Section id="contact">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let's talk regulation, data and AI"
          intro="I'm happy to hear from regulators, researchers and builders working on SupTech, market data or the responsible use of AI in finance. ¿Hablamos?"
        />

        <Reveal className="mt-10 grid gap-3 md:grid-cols-[1.5fr_1fr_1fr]">
          {links.map(({ href, label, value, Icon }) => {
            const external = href.startsWith("http")
            return (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex items-center justify-between gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-brand/50"
              >
                <span className="min-w-0">
                  <span className="eyebrow flex items-center gap-2">
                    <Icon className="size-3.5" />
                    {label}
                  </span>
                  <span className="mt-1.5 block truncate text-[15px]">{value}</span>
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
              </a>
            )
          })}
        </Reveal>

        <Reveal delay={100} className="mt-6 flex flex-wrap items-center gap-5">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm text-primary-foreground transition-opacity hover:opacity-90"
          >
            <ArrowDownToLine className="size-4" />
            Download CV (PDF)
          </a>
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="size-4" />
            {profile.location} · CET
          </span>
        </Reveal>
      </Section>

      <footer className="flex flex-col gap-2 border-t py-8 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="max-w-md md:text-right">
          Views on this site are my own and do not represent IOSCO, SEBI or any other institution.
        </p>
      </footer>
    </>
  )
}
