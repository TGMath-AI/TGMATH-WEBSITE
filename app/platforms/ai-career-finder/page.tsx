import type { Metadata } from "next";
import { Check } from "lucide-react";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "AI Career Finder — MATH at T-Hub",
  description:
    "AI Career Finder connects AI/ML startups with talent and helps candidates discover opportunities, build skills, and connect with the innovation ecosystem.",
};

const forStartups = [
  "Join our talent network and connect with professionals exploring new opportunities.",
  "Access specialized AI/ML talent with skills relevant to your business and sector.",
  "Showcase your organization, culture, and opportunities to motivated candidates.",
  "Coordinate and manage interview interactions.",
];

const forCandidates = [
  "Explore roles across industries and career stages.",
  "Connect with professionals and expand your network.",
  "Develop your skills through workshops and learning resources.",
  "Gain insights from industry experts and practitioners.",
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-5">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <Check className="w-5 h-5 mt-0.5 shrink-0" />
          <span className="text-muted-foreground">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AiCareerFinderPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="AI Career Finder · Talent"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Platforms", href: "/platforms" },
          { name: "AI Career Finder", href: "/platforms/ai-career-finder" },
        ]}
        title={
          <>
            Find talent. Discover
            <br />
            opportunities. Grow.
          </>
        }
        lead="AI Career Finder connects AI/ML startups with emerging and experienced talent—and helps candidates discover opportunities, build skills, and connect with the innovation ecosystem."
        actions={
          <>
            <PrimaryLink href="/#contact">Login as a recruiter</PrimaryLink>
            <OutlineLink href="/#contact">Login as a job seeker</OutlineLink>
          </>
        }
      />

      <PageSection className="border-b-0">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <SectionLabel>For startups</SectionLabel>
            <h2 className="font-display text-3xl lg:text-4xl tracking-tight mb-8">
              Elevate your talent acquisition.
            </h2>
            <List items={forStartups} />
          </div>
          <div>
            <SectionLabel>For candidates</SectionLabel>
            <h2 className="font-display text-3xl lg:text-4xl tracking-tight mb-8">
              Your gateway to career opportunities.
            </h2>
            <List items={forCandidates} />
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}
