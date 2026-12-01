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
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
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
  className,
}: {
  index: string
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  className?: string
}) {
  return (
    <Reveal className={className}>
      <p className="eyebrow flex items-center gap-2">
        <span className="text-brand">{index}</span>
        <span aria-hidden>/</span>
        {eyebrow}
      </p>
      <h2 className="heading mt-3 text-3xl leading-tight md:text-4xl">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">{intro}</p>}
    </Reveal>
  )
}

/** Shared section wrapper: consistent spacing and a hairline divider between sections. */
export function Section({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("border-t py-20 first:border-t-0 md:py-24", className)}>
      {children}
    </section>
  )
}
