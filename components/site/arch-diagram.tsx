import { ArrowRight, UserCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Project } from "@/lib/profile"

/**
 * Uniform system diagram used for every project: Sources → Engine (+ human review) → Outputs.
 * `size="sm"` is the card thumbnail; `size="lg"` is the case-study view.
 */
export function ArchDiagram({ arch, size = "sm" }: { arch: Project["arch"]; size?: "sm" | "lg" }) {
  const lg = size === "lg"
  return (
    <div
      className={cn("grid items-start", lg ? "gap-3" : "gap-1.5")}
      style={{ gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1.1fr) auto minmax(0,1fr)" }}
      role="img"
      aria-label={`Sources: ${arch.sources.join(", ")}. Processing: ${arch.engine.join(", ")}${
        arch.review ? `, then ${arch.review.toLowerCase()}` : ""
      }. Outputs: ${arch.outputs.join(", ")}.`}
    >
      <Column label="Sources" lg={lg}>
        {arch.sources.map((s) => (
          <Node key={s} lg={lg} className="bg-muted/80">
            {s}
          </Node>
        ))}
      </Column>
      <Arrow lg={lg} />
      <Column label="Engine" lg={lg}>
        {arch.engine.map((s) => (
          <Node key={s} lg={lg} className="border-brand/35 bg-brand-soft font-medium">
            {s}
          </Node>
        ))}
        {arch.review && (
          <Node lg={lg} className="border-dashed border-brand/50 bg-card text-brand">
            <UserCheck className={cn("shrink-0", lg ? "size-3.5" : "size-3")} />
            {arch.review}
          </Node>
        )}
      </Column>
      <Arrow lg={lg} />
      <Column label="Outputs" lg={lg}>
        {arch.outputs.map((s) => (
          <Node key={s} lg={lg} className="bg-card">
            {s}
          </Node>
        ))}
      </Column>
    </div>
  )
}

function Column({ label, lg, children }: { label: string; lg: boolean; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className={cn("font-mono tracking-wider text-muted-foreground uppercase", lg ? "text-[10px]" : "text-[9px]")}>
        {label}
      </span>
      {children}
    </div>
  )
}

function Node({ children, lg, className }: { children: React.ReactNode; lg: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 rounded-md border leading-tight",
        lg ? "px-2.5 py-2 text-[13px]" : "px-2 py-1.5 text-[11px]",
        className,
      )}
    >
      {children}
    </span>
  )
}

function Arrow({ lg }: { lg: boolean }) {
  return <ArrowRight aria-hidden className={cn("self-center text-muted-foreground/70", lg ? "mt-5 size-4" : "mt-4 size-3.5")} />
}
