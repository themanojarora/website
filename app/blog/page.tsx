import type { Metadata } from "next"
import Link from "next/link"
import { BlogHeader } from "@/components/site/blog-header"
import { formatDate, getPosts } from "@/lib/blog"

export const metadata: Metadata = {
  title: "Writing · Manoj Arora",
  description: "Notes on securities regulation, SupTech, data and AI in financial supervision.",
}

export default function BlogIndex() {
  const posts = getPosts()
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 md:py-16">
      <BlogHeader />
      <p className="eyebrow mt-14">Writing</p>
      <h1 className="heading mt-3 text-4xl">Notes on regulation, data and AI</h1>
      <p className="mt-3 text-muted-foreground">
        Personal views on supervisory technology, market data and the responsible use of AI in finance.
      </p>

      {posts.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed p-8 text-center text-muted-foreground">First posts coming soon.</p>
      ) : (
        <ul className="mt-12 divide-y border-y">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group grid gap-1 py-6 md:grid-cols-[8rem_1fr] md:gap-6">
                <span className="font-mono text-sm text-muted-foreground tabular-nums">{formatDate(p.date)}</span>
                <span>
                  <span className="text-lg font-semibold tracking-tight group-hover:text-brand">
                    {p.title}
                    {p.draft && <span className="ml-2 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] uppercase">draft</span>}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{p.summary}</span>
                  <span className="mt-2 block font-mono text-[11px] text-muted-foreground">
                    {p.readingMinutes} min read{p.tags.length ? ` · ${p.tags.join(" · ")}` : ""}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

