import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
  FeatureGrid,
} from "@/components/pages/page-shell";



export const metadata: Metadata = {
  title: {
    absolute: "About TGMath | AI Innovation & Machine Learning",
  },
  description:
    "Learn about TGMath AI Centre of Excellence, established by the Government of Telangana. Discover our mission to empower AI startups, support research and accelerate AI innovation across industries.",

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About TGMath | AI Innovation & Machine Learning",
    description:
      "Discover TGMath's mission, vision and role in empowering AI startups and advancing artificial intelligence innovation.",
    url: "https://tgmath.org/about",
    siteName: "TGMath",
    type: "website",
  },
};

const whyMath = [
  {
    title: "Innovation Catalyst",
    description:
      "Help AI/ML startups explore real-world problem statements, research support, and advanced technology environments.",
  },
  {
    title: "Empowering Startups",
    description:
      "Support product development through mentorship, technical guidance, and access to infrastructure.",
  },
  {
    title: "Scaling Excellence",
    description:
      "Enable startups to scale with computing resources, optimized workflows, and support for production-ready AI systems.",
  },
  {
    title: "Rapid Commercialization",
    description:
      "Help move innovation toward the market through validation, pilot opportunities, and enterprise connections.",
  },
  {
    title: "Ecosystem Synergy",
    description:
      "Bring startups, corporates, cloud partners, and investors together to foster collaboration and sustainable growth.",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About TGMath"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        title={
          <>
            The cradle of
            <br />
            AI/ML brilliance.
          </>
        }
        lead="TG MATH AI Centre of Excellence is a not-for-profit company incorporated under Section 8 of the Companies Act, 2013, established by the Government of Telangana under the Planning Department, supported by DST, GoI (NIDHI initiative). We empower AI-first startups, enable collaboration, and accelerate AI adoption across industries (both public & private enterprises)."
        actions={
          <>
            <PrimaryLink href="/#contact">Connect with MATH</PrimaryLink>
            <OutlineLink href="/programs">Explore programs</OutlineLink>
          </>
        }
      />

      <PageSection>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <SectionLabel>Mission</SectionLabel>
            <p className="text-2xl lg:text-3xl font-display leading-snug">
              To foster cutting-edge AI innovation and empower startups to build impactful
              solutions across sectors.
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              MATH supports AI-focused ventures, nurtures talent, and contributes to job
              creation—helping strengthen India&apos;s position in AI-driven entrepreneurship.
            </p>
          </div>
          <div>
            <SectionLabel>Vision</SectionLabel>
            <p className="text-2xl lg:text-3xl font-display leading-snug">
              Our vision is <span className="text-stroke">&ldquo;AI Everywhere.&rdquo;</span>
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              We aim to strengthen India&apos;s position in the global AI landscape by building an
              ecosystem rooted in research, innovation, collaboration, and world-class
              infrastructure.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="max-w-2xl mb-16">
          <SectionLabel>Why MATH</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            The architects of tomorrow&apos;s intelligence.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            MATH works at the intersection of innovation and possibility—connecting startups,
            academia, government, and industry to help shape the next generation of AI-driven
            solutions.
          </p>
        </div>
        <FeatureGrid items={whyMath} columns={3} />
      </PageSection>

      <PageSection className="border-b-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl tracking-tight max-w-xl">
              An ecosystem of startups and entrepreneurs.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl">
              We foster and support world-class innovation and ambitious entrepreneurs building
              scalable, sustainable enterprises.
            </p>
          </div>
          <div className="flex gap-4">
            <PrimaryLink href="/#contact">Contact us</PrimaryLink>
            <OutlineLink href="/board-of-directors">Board of Directors</OutlineLink>
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}
