"use client"

import { useEffect, useRef, type ElementType, type ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Fades children in once they scroll into view. Respects reduced-motion via CSS. */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className,
}: {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={cn("reveal", className)}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  tone = "light",
  className,
}: {
  index: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  tone?: "light" | "dark"
  className?: string
}) {
  const dark = tone === "dark"
  return (
    <Reveal className={cn("grid gap-6 md:grid-cols-12 md:gap-10", className)}>
      <div className="md:col-span-3">
        <p className={cn("eyebrow flex items-center gap-3", dark && "text-paper/60")}>
          <span className={cn("text-brand", dark && "text-brand")}>{index}</span>
          <span className={cn("h-px w-8", dark ? "bg-paper/25" : "bg-border")} />
          {eyebrow}
        </p>
      </div>
      <div className="md:col-span-9">
        <h2 className={cn("display text-4xl leading-[1.05] md:text-5xl", dark && "text-paper")}>{title}</h2>
        {intro && (
          <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground", dark && "text-paper/70")}>
            {intro}
          </p>
        )}
      </div>
    </Reveal>
  )
}
