import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";


export const metadata: Metadata = {
  title: {
    absolute: "AI & Startup Programs | TGMath",
  },
  description:
    "Explore TGMath programs, including MATH Nuage virtual incubation, AI Masterclass, and Corporate Innovation. Discover opportunities for AI startups, learning and enterprise collaboration.",
  alternates: {
    canonical: "/programs",
  },
  openGraph: {
    title: "AI & Startup Programs | TGMath",
    description:
      "Discover TGMath's AI incubation, masterclass and corporate innovation programs for startups, learners and enterprises.",
    url: "https://tgmath.org/programs",
    siteName: "TGMath",
    type: "website",
  },
};


const programs = [
  {
    name: "MATH Nuage",
    tag: "Virtual Incubation",
    description:
      "Build, validate, and scale your AI startup—virtually. Access guidance, resources, and ecosystem connections to help your startup progress.",
    href: "/programs/nuage",
  },
  {
    name: "AI Masterclass",
    tag: "Learning",
    description:
      "Hands-on workshops, seminars, and skill-building across AI/ML, entrepreneurship, product development, and business strategy.",
    href: "/programs/ai-masterclass",
  },
  {
    name: "Corporate Innovation",
    tag: "Partnerships",
    description:
      "Connect enterprises with startups to co-create solutions, accelerate R&D, and bring new approaches to real innovation challenges.",
    href: "/programs/corporate-innovation",
  },
];

export default function ProgramsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Programs"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Programs", href: "/programs" },
        ]}
        title={
          <>
            One ecosystem.
            <br />
            Many ways to grow.
          </>
        }
        lead="From virtual incubation to corporate collaboration, MATH programs help founders move from experimentation to implementation and growth."
      />

      <PageSection className="border-b-0">
        <div className="grid gap-px bg-foreground/10 md:grid-cols-3">
          {programs.map((program, idx) => (
            <a
              key={program.name}
              href={program.href}
              className="bg-background p-8 lg:p-12 group hover:bg-foreground/[0.02] transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {program.tag}
                </span>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl mb-4">{program.name}</h2>
              <p className="text-muted-foreground leading-relaxed flex-1">{program.description}</p>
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
