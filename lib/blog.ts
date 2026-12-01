import fs from "node:fs"
import path from "node:path"
import { marked } from "marked"

/**
 * Blog posts are Markdown files in /content/blog.
 * File name = URL slug (e.g. llm-review.md → /blog/llm-review).
 * Files starting with "_" are ignored, and posts with `draft: true` are hidden in production.
 *
 * Front matter (between --- lines at the top):
 *   title: Post title
 *   date: 2026-12-01
 *   summary: One-sentence description for the list and link previews
 *   tags: AI, SupTech
 *   draft: true
 */

export type Post = {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  draft: boolean
  readingMinutes: number
  html: string
}

const DIR = path.join(process.cwd(), "content", "blog")

function parse(file: string): Post {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8").replace(/\r\n/g, "\n")
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  const meta: Record<string, string> = {}
  const body = match ? match[2] : raw
  if (match) {
    for (const line of match[1].split("\n")) {
      const i = line.indexOf(":")
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "")
    }
  }
  const words = body.split(/\s+/).filter(Boolean).length
  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title ?? file,
    date: meta.date ?? "",
    summary: meta.summary ?? "",
    tags: meta.tags ? meta.tags.split(",").map((t) => t.trim()).filter(Boolean) : [],
    draft: meta.draft === "true",
    readingMinutes: Math.max(1, Math.round(words / 220)),
    html: marked.parse(body, { async: false }) as string,
  }
}

export function getPosts(): Post[] {
  if (!fs.existsSync(DIR)) return []
  const showDrafts = process.env.NODE_ENV !== "production"
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(parse)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug)
}

export function formatDate(iso: string) {
  if (!iso) return ""
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })
}
