import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

export function BlogHeader({ back = "/", label = "Home" }: { back?: string; label?: string }) {
  return (
    <header className="flex items-center justify-between">
      <Link href={back} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" />
        {label}
      </Link>
      <div className="flex items-center gap-3">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Manoj Arora
        </Link>
        <ThemeToggle />
      </div>
    </header>
  )
}
