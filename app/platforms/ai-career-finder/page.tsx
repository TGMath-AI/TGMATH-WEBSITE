import type { Metadata } from "next";
import { Check, MapPin, Clock } from "lucide-react";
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

const postings = [
  {
    title: "AI/ML Engineering Intern",
    company: "MATH Nuage Cohort Startup",
    type: "Internship",
    location: "Hyderabad · On-site",
    duration: "3-6 months",
  },
  {
    title: "Data Science Intern",
    company: "T-Hub Portfolio Startup",
    type: "Internship",
    location: "Hyderabad · Hybrid",
    duration: "6 months",
  },
  {
    title: "Product Design Intern",
    company: "MATH Ecosystem Partner",
    type: "Internship",
    location: "Remote",
    duration: "3 months",
  },
  {
    title: "Machine Learning Engineer",
    company: "AI Masterclass Alumni Startup",
    type: "Full-time",
    location: "Hyderabad · On-site",
    duration: "Full-time",
  },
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

      <PageSection>
        <div className="max-w-2xl mb-12">
          <SectionLabel>Open roles</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Internship &amp; job postings.
          </h2>
        </div>

        <div className="grid gap-px bg-foreground/10">
          {postings.map((posting) => (
            <div
              key={posting.title}
              className="bg-background p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase px-2 py-1 ${
                      posting.type === "Internship"
                        ? "bg-foreground text-background"
                        : "border border-foreground/20 text-muted-foreground"
                    }`}
                  >
                    {posting.type}
                  </span>
                  <span className="text-sm text-muted-foreground">{posting.company}</span>
                </div>
                <h3 className="font-display text-xl lg:text-2xl">{posting.title}</h3>
                <div className="flex flex-wrap gap-6 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {posting.location}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {posting.duration}
                  </span>
                </div>
              </div>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 border border-foreground/20 px-6 py-3 text-sm font-medium hover:bg-foreground/5 hover:border-foreground/40 transition-colors shrink-0"
              >
                Apply now
              </a>
            </div>
          ))}
        </div>
      </PageSection>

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
