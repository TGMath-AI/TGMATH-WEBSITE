import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "CaseLab — Innovation Partnerships | MATH at T-Hub",
  description:
    "CaseLab connects corporates seeking solutions to innovation challenges with startups ready to develop and deliver them.",
};

const audiences = [
  {
    label: "For Startups",
    body: "Discover challenges from leading corporates, submit your solutions, and explore opportunities to expand your network and bring innovations to market.",
    cta: { label: "Explore challenges", href: "/#contact" },
  },
  {
    label: "For Corporates",
    body: "Share your innovation challenges and connect with startups working on relevant technologies and solutions. Discover new approaches to accelerate R&D and innovation.",
    cta: { label: "Explore startup matches", href: "/#contact" },
  },
  {
    label: "For Incubators",
    body: "Help your incubated startups discover real corporate problems, pursue collaboration opportunities, and track innovation progress.",
    cta: { label: "Join as an incubator", href: "/#contact" },
  },
];

export default function CaseLabPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="CaseLab (Beta) · Innovation Partnerships"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Platforms", href: "/platforms" },
          { name: "CaseLab", href: "/platforms/caselab" },
        ]}
        title={
          <>
            Your launchpad for
            <br />
            innovation partnerships.
          </>
        }
        lead="Post challenges. Discover solutions. Build partnerships. CaseLab connects corporates seeking solutions to innovation challenges with startups ready to develop and deliver them."
        actions={<PrimaryLink href="/#contact">Get started</PrimaryLink>}
      />

      <PageSection className="border-b-0">
        <div className="grid gap-px bg-foreground/10 md:grid-cols-3">
          {audiences.map((item, idx) => (
            <div key={item.label} className="bg-background p-8 lg:p-10 flex flex-col">
              <span className="font-mono text-xs text-muted-foreground mb-6">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-2xl lg:text-3xl mb-4">{item.label}</h2>
              <p className="text-muted-foreground leading-relaxed flex-1">{item.body}</p>
              <a
                href={item.cta.href}
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium hover:underline underline-offset-4"
              >
                {item.cta.label}
              </a>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-muted-foreground max-w-2xl mx-auto">
          CaseLab connects innovation ecosystems to transform ideas into impact through meaningful
          partnerships.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <PrimaryLink href="/#contact">Sign up</PrimaryLink>
          <OutlineLink href="/platforms">All platforms</OutlineLink>
        </div>
      </PageSection>
    </PageShell>
  );
}
