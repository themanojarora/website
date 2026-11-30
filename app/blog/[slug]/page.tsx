import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { formatDate, getPost, getPosts } from "@/lib/blog"
import { BlogHeader } from "@/components/site/blog-header"

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  return {
    title: `${post.title} · Manoj Arora`,
    description: post.summary,
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date },
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  return (
    <div className="mx-auto max-w-2xl px-5 py-10 md:py-16">
      <BlogHeader back="/blog" label="All posts" />
      <article className="mt-14">
        <p className="font-mono text-sm text-muted-foreground">
          {formatDate(post.date)} · {post.readingMinutes} min read
        </p>
        <h1 className="heading mt-3 text-4xl leading-tight">{post.title}</h1>
        {post.summary && <p className="mt-4 text-lg text-muted-foreground">{post.summary}</p>}
        <div className="prose-post mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />
        <p className="mt-16 border-t pt-6 text-xs text-muted-foreground">
          Views are my own and do not represent IOSCO, SEBI or any other institution.
        </p>
      </article>
    </div>
  )
}
