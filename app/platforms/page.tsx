import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Platforms — MATH at T-Hub",
  description:
    "MATH platforms: AI Career Finder for talent, CaseLab for innovation partnerships, and Data Lake for datasets and insights.",
};

const platforms = [
  {
    name: "AI Career Finder",
    tag: "Talent",
    description:
      "Connect AI/ML startups with emerging and experienced talent—and help candidates discover opportunities, build skills, and connect with the ecosystem.",
    href: "/platforms/ai-career-finder",
  },
  {
    name: "CaseLab",
    tag: "Beta · Partnerships",
    description:
      "Post challenges, discover solutions, and build partnerships. CaseLab connects corporates seeking solutions with startups ready to deliver them.",
    href: "/platforms/caselab",
  },
  {
    name: "Data Lake",
    tag: "Data",
    description:
      "Explore structured and unstructured datasets to support startup research, experimentation, and innovation.",
    href: "/platforms/data-lake",
  },
];

export default function PlatformsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Platforms"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Platforms", href: "/platforms" },
        ]}
        title={
          <>
            Tools that turn
            <br />
            ideas into impact.
          </>
        }
        lead="MATH platforms give founders the talent, partnerships, and data they need to build, validate, and scale AI solutions."
      />

      <PageSection className="border-b-0">
        <div className="grid gap-px bg-foreground/10 md:grid-cols-3">
          {platforms.map((platform, idx) => (
            <a
              key={platform.name}
              href={platform.href}
              className="bg-background p-8 lg:p-12 group hover:bg-foreground/[0.02] transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {platform.tag}
                </span>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl mb-4">{platform.name}</h2>
              <p className="text-muted-foreground leading-relaxed flex-1">{platform.description}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                Learn more
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
