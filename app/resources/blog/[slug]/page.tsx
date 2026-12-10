import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";
import posts from "@/content/blog-posts.json";

type Post = { slug: string; title: string; teaser: string; paragraphs: string[] };

const allPosts = posts as Post[];

export function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }));
}


export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = allPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Blog Article Not Found | TGMath",
    };
  }

  const title = `${post.title} | AI & Technology Blog | TGMath`;

  return {
    title: {
      absolute: title,
    },
    description: post.teaser,
    alternates: {
      canonical: `/resources/blog/${slug}`,
    },
    openGraph: {
      title,
      description: post.teaser,
      url: `https://tgmath.org/resources/blog/${slug}`,
      siteName: "TGMath",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: post.teaser,
    },
  };
}


function isHeading(line: string) {
  return line.length < 70 && !/[.?!:]$/.test(line) && !line.includes(". ");
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = allPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = allPosts.filter((p) => p.slug !== slug).slice(0, 3);
  const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": post.title,
  "description": post.teaser,
  "url": `https://tgmath.org/resources/blog/${slug}`,
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `https://tgmath.org/resources/blog/${slug}`,
  },
  "publisher": {
    "@type": "Organization",
    "name": "TG MATH AI Centre of Excellence",
    "url": "https://tgmath.org",
  },
};

  
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />

      <PageHero
        eyebrow="TGMath Blog · AI & Innovation"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/resources/blog" },
        ]}
        title={post.title}
        lead={post.teaser}
      />

      <PageSection>
        <article className="max-w-3xl mx-auto">
          {post.paragraphs.map((para, i) =>
            isHeading(para) ? (
              <h2 key={i} className="font-display text-2xl lg:text-3xl mt-12 mb-4 first:mt-0">
                {para}
              </h2>
            ) : (
              <p key={i} className="text-muted-foreground leading-relaxed mb-5">
                {para}
              </p>
            )
          )}
        </article>
      </PageSection>

      <PageSection className="border-b-0">
        <h2 className="font-display text-2xl mb-8">Related posts</h2>
        <div className="grid gap-px bg-foreground/10 md:grid-cols-3">
          {related.map((p) => (
            <a
              key={p.slug}
              href={`/resources/blog/${p.slug}`}
              className="bg-background p-8 group hover:bg-foreground/[0.02] transition-colors flex flex-col"
            >
              <h3 className="font-display text-xl leading-snug mb-3 flex-1">
                {p.title}
              </h3>
              <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                Read more
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}

