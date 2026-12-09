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
    absolute: "Corporate Innovation | Enterprise-Startup Collaboration | TGMath",
  },
  description:
    "Discover TGMath Corporate Innovation, connecting enterprises with AI and deep-tech startups to accelerate R&D, co-create solutions, explore pilot projects and solve real business challenges.",
  alternates: {
    canonical: "/programs/corporate-innovation",
  },
  openGraph: {
    title: "Corporate Innovation | Enterprise-Startup Collaboration | TGMath",
    description:
      "Connect with innovative startups, accelerate research and development, and build solutions to enterprise challenges through TGMath Corporate Innovation.",
    url: "https://tgmath.org/programs/corporate-innovation",
    siteName: "TGMath",
    type: "website",
  },
};


const forCorporates = [
  {
    title: "Accelerate R&D",
    description:
      "Discover new approaches from startups working on relevant technologies and solutions to accelerate innovation.",
  },
  {
    title: "Co-create Solutions",
    description:
      "Share your innovation challenges and connect with startups ready to develop and deliver against them.",
  },
  {
    title: "Pilot Opportunities",
    description:
      "Explore pilots to test solutions, gather feedback, and validate new ideas in real operating conditions.",
  },
  {
    title: "Ecosystem Access",
    description:
      "Tap into a vibrant community of startups, mentors, investors, and government partners at T-Hub.",
  },
];

export default function CorporateInnovationPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Corporate Innovation · Partnerships"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Programs", href: "/programs" },
          { name: "Corporate Innovation", href: "/programs/corporate-innovation" },
        ]}
        title={
          <>
            Where enterprises and
            <br />
            startups build together.
          </>
        }
        lead="MATH connects corporates seeking solutions to innovation challenges with startups ready to develop and deliver them—fostering collaboration and sustainable growth across the ecosystem."
        actions={
          <>
            <PrimaryLink href="/#contact">Partner with MATH</PrimaryLink>
            <OutlineLink href="/platforms/caselab">Explore CaseLab</OutlineLink>
          </>
        }
      />

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-16">
          <SectionLabel>For corporates</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Innovate with the ecosystem.
          </h2>
        </div>
        <FeatureGrid items={forCorporates} columns={4} />
      </PageSection>
    </PageShell>
  );
}
