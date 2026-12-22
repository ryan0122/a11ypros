import { notFound } from "next/navigation"
import type { Metadata } from "next"
import he from "he"
import { getPostBySlug, getPosts, getPostsForListing } from "@/lib/api/posts/dataApi"
import ArticleTemplate, { RelatedPost } from "@/components/templates/ArticleTemplate"
import { articleStructuredData, toJsonLd } from "@/lib/seo/structuredData"
import { metaTitle } from "@/lib/seo/metaTitle"

type PageProps = {
  params: Promise<{ slug: string }>
}

// Prerender every post at build time; content only changes on deploy
export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

// Generate SEO metadata and social open graph tags
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params
  const post = await getPostBySlug(resolvedParams.slug)

  if (!post) {
    return {
      title: "Post Not Found - A11Y Pros",
      description: "This blog post does not exist or has been removed.",
    }
  }

  const title = metaTitle(post.rankMathMeta, post.title.rendered)
  const siteUrl = process.env.NEXT_PUBLIC_URL || "https://a11ypros.com"
  const postUrl = `${siteUrl}/blog/${resolvedParams.slug}`

  return {
    title,
    description: post.seoDescription || post.excerpt?.rendered?.replace(/<[^>]*>/g, '').trim(),
    openGraph: {
      authors: post.author_name || "A11Y Pros",
      title,
      description: post.seoDescription || post.excerpt?.rendered?.replace(/<[^>]*>/g, '').trim(),
      url: postUrl,
      type: "article",
      images: post.featured_image_url ? [{ url: post.featured_image_url, width: 1200, height: 630 }] : `${siteUrl}/og_banner.jpg`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.seoDescription || post.excerpt?.rendered?.replace(/<[^>]*>/g, '').trim(),
      images: post.featured_image_url ? [post.featured_image_url] : `${siteUrl}/og_banner.jpg`,
    },
    alternates: {
      canonical: postUrl,
    },
  }
}

const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "for", "of", "to", "in", "on", "with", "how", "what", "why", "is", "are", "your", "you", "do", "need", "from", "by", "at", "that", "this",
])

function tokenize(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]+/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP_WORDS.has(w))
  )
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params
  const [post, allPosts] = await Promise.all([
    getPostBySlug(resolvedParams.slug),
    getPostsForListing(),
  ])

  if (!post) {
    return notFound()
  }

  const currentTokens = tokenize(`${post.slug} ${post.title.rendered}`)
  const relatedPosts: RelatedPost[] = allPosts
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      const tokens = tokenize(`${p.slug} ${p.title.rendered}`)
      let score = 0
      for (const t of tokens) {
        if (currentTokens.has(t)) score += 1
      }
      return { post: p, score }
    })
    .sort((a, b) => b.score - a.score || new Date(b.post.date).getTime() - new Date(a.post.date).getTime())
    .slice(0, 3)
    .map(({ post: p }) => ({
      slug: p.slug,
      title: he.decode(p.title.rendered),
      date: p.date,
      featured_image_url: p.featured_image_url,
    }))

  const siteUrl = process.env.NEXT_PUBLIC_URL || "https://a11ypros.com"
  const postUrl = `${siteUrl}/blog/${resolvedParams.slug}`

  const structuredData = articleStructuredData({
    slug: post.slug,
    title: post.title.rendered,
    description: post.seoDescription || "",
    date: post.date,
    authorName: post.author_name,
    image: post.featured_image_url,
    schemaType: post.schemaType,
    faqs: post.faqs,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(structuredData) }}
      />
      <ArticleTemplate post={post} postUrl={postUrl} relatedPosts={relatedPosts} />
    </>
  )
}
