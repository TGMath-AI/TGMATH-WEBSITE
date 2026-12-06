import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
} from "@/components/pages/page-shell";
import { MediaShowcase } from "@/components/media/media-showcase";

export const metadata: Metadata = {
  title: "In the News — TG MATH AI Centre of Excellence",
  description:
    "Press coverage, newspaper articles, media mentions, and news publications featuring TG MATH AI Centre of Excellence.",
};

export default function MediaPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Media · In the News"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "In the News", href: "/media" },
        ]}
        title={
          <>
            TG MATH in
            <br />
            the news.
          </>
        }
        lead="Press coverage, newspaper articles, media mentions, and news publications highlighting TG MATH AI Centre of Excellence, our startups, and ecosystem milestones."
        actions={<PrimaryLink href="/#contact">Media &amp; press enquiries</PrimaryLink>}
      />

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-12">
          <SectionLabel>Press &amp; publications</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Stories &amp; coverage.
          </h2>
        </div>

        <MediaShowcase />
      </PageSection>
    </PageShell>
  );
}
