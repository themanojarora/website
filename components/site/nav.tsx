"use client"

import { useEffect, useState } from "react"
import { ArrowDownToLine, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { profile } from "@/lib/profile"

const links = [
  { id: "now", label: "Now", n: "01" },
  { id: "about", label: "About", n: "02" },
  { id: "experience", label: "Experience", n: "03" },
  { id: "work", label: "Work", n: "05" },
  { id: "skills", label: "Skills", n: "06" },
  { id: "recognition", label: "Recognition", n: "07" },
  { id: "credentials", label: "Credentials", n: "08" },
  { id: "contact", label: "Contact", n: "09" },
]

export function Nav() {
  const [active, setActive] = useState<string>("")
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, y / max) : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el))
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-35% 0px -60% 0px" },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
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
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "border-b bg-paper/92 backdrop-blur-md" : "border-b border-transparent",
      )}
    >
      <div
        aria-hidden
        className="absolute bottom-[-1px] left-0 h-px bg-brand transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Primary">
        <a href="#top" className="group flex items-baseline gap-3" onClick={() => setOpen(false)}>
          <span className="font-serif text-xl tracking-tight">{profile.name}</span>
          <span className="eyebrow hidden sm:inline">
            {profile.org} · Madrid
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-sm transition-colors",
                  active === l.id ? "text-ink" : "text-muted-foreground hover:text-ink",
                )}
              >
                {active === l.id && (
                  <span aria-hidden className="absolute inset-0 -z-10 rounded-full bg-paper-2 ring-1 ring-border" />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm text-paper transition-colors hover:bg-ink-2 sm:inline-flex"
          >
            <ArrowDownToLine className="size-4" />
            CV
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full ring-1 ring-border lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t bg-paper px-5 pb-10 lg:hidden">
          <ul className="divide-y">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4"
                >
                  <span className="font-serif text-3xl">{l.label}</span>
                  <span className="eyebrow">{l.n}</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-paper"
          >
            <ArrowDownToLine className="size-4" />
            Download CV
          </a>
        </div>
      )}
    </header>
  )
}
