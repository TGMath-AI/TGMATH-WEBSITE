import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";
import posts from "@/content/blog-posts.json";

type Post = { slug: string; title: string; teaser: string; paragraphs: string[] };

const allPosts = posts as Post[];

export const metadata: Metadata = {
  title: "Blog — MATH at T-Hub",
  description:
    "Insights, ideas, and perspectives on artificial intelligence, technology, startups, and innovation.",
};

export default function BlogPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Blog"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Resources", href: "/resources/blog" },
          { name: "Blog", href: "/resources/blog" },
        ]}
        title={
          <>
            Insights on AI,
            <br />
            startups & innovation.
          </>
        }
        lead="Insights, ideas, and perspectives on artificial intelligence, technology, startups, and innovation."
      />

      <PageSection className="border-b-0">
        <div className="grid gap-px bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
          {allPosts.map((post, idx) => (
            <a
              key={post.slug}
              href={`/resources/blog/${post.slug}`}
              className="bg-background p-8 lg:p-10 group hover:bg-foreground/[0.02] transition-colors flex flex-col"
            >
              <div className="aspect-[16/9] bg-foreground/[0.03] border border-foreground/10 mb-6 flex items-center justify-center">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="font-display text-2xl leading-snug mb-3">{post.title}</h2>
              <p className="text-muted-foreground leading-relaxed flex-1">{post.teaser}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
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
