"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowDownToLine, Github, Linkedin, Mail, Menu, PenLine, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { profile } from "@/lib/profile"
import { ThemeToggle } from "./theme-toggle"

export const sections = [
  { id: "overview", label: "Overview" },
  { id: "profile", label: "Profile" },
  { id: "work", label: "Work" },
  { id: "method", label: "Method" },
  { id: "skills", label: "Skills" },
  { id: "recognition", label: "Recognition" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
]

function useActiveSection() {
  const [active, setActive] = useState("overview")
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el))
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: "-25% 0px -65% 0px" },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

const socials = [
  { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: profile.github, label: "GitHub", Icon: Github },
  { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
]

/** Left identity + navigation rail. Sticky on desktop; on mobile it is the page's intro block. */
export function Rail() {
  const active = useActiveSection()

  return (
    <aside className="pt-24 pb-4 lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:py-14">
      <div>
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width={762}
          height={762}
          className="size-20 rounded-2xl object-cover object-[50%_30%] ring-1 ring-border"
        />
        <h1 className="heading mt-6 text-4xl lg:text-[2.6rem] lg:leading-[1.05]">{profile.name}</h1>
        <p className="mt-3 text-[15px] leading-snug">
          {profile.role}, <span className="font-medium">{profile.org}</span>
        </p>
        <p className="mt-1 text-[15px] leading-snug text-muted-foreground">Assistant General Manager, SEBI</p>

        <p className="mt-5 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs">
          <span className="pulse-dot relative inline-block size-1.5 rounded-full bg-live text-live" />
          Madrid · on secondment from SEBI
        </p>

        <nav aria-label="Sections" className="mt-14 hidden lg:block">
          <ul className="space-y-0.5">
            {sections.map((s, i) => {
              const on = active === s.id
              return (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="group flex items-center gap-3 py-1.5 text-sm" aria-current={on ? "true" : undefined}>
                    <span className="w-5 font-mono text-[10px] text-muted-foreground tabular-nums">
                      {String(i).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "h-px transition-all duration-300",
                        on ? "w-12 bg-brand" : "w-5 bg-muted-foreground/40 group-hover:w-12 group-hover:bg-foreground",
                      )}
                    />
                    <span className={cn("transition-colors", on ? "font-medium text-foreground" : "text-muted-foreground group-hover:text-foreground")}>
                      {s.label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
          <Link href="/blog" className="mt-4 inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <PenLine className="size-3.5" />
            Writing
          </Link>
        </nav>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm text-primary-foreground transition-opacity hover:opacity-90"
        >
          <ArrowDownToLine className="size-4" />
          CV
        </a>
        {socials.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            title={label}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:text-foreground"
          >
            <Icon className="size-[18px]" />
          </a>
        ))}
        <ThemeToggle className="hidden lg:inline-flex" />
      </div>
    </aside>
  )
}

/** Mobile-only top bar with the section menu and theme toggle. */
export function MobileBar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors lg:hidden",
        scrolled || open ? "border-b bg-background/90 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <div className="flex h-16 items-center justify-between px-5">
        <a href="#overview" onClick={() => setOpen(false)} className="text-[15px] font-semibold tracking-tight">
          {profile.name}
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-full border bg-card"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Sections" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t bg-background px-5 pb-10">
          <ul className="divide-y">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4">
                  <span className="text-2xl font-semibold tracking-tight">{s.label}</span>
                  <span className="font-mono text-xs text-muted-foreground">{String(i).padStart(2, "0")}</span>
                </a>
              </li>
            ))}
            <li>
              <Link href="/blog" onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4">
                <span className="text-2xl font-semibold tracking-tight">Writing</span>
                <span className="font-mono text-xs text-muted-foreground">blog</span>
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
