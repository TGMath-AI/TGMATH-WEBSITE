import type { Metadata } from "next";
import { Check } from "lucide-react";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
  FeatureGrid,
} from "@/components/pages/page-shell";
import { ApplicationForm } from "@/components/co-working/application-form";


export const metadata: Metadata = {
  title: {
    absolute: "MATH Nuage | Virtual AI Startup Incubation Program",
  },
  description:
    "Explore MATH Nuage, a virtual incubation program for AI, machine learning and deep-tech startups. Access expert mentorship, technology resources, investor exposure and startup ecosystem connections.",
  alternates: {
    canonical: "/programs/nuage",
  },
  openGraph: {
    title: "MATH Nuage | Virtual AI Startup Incubation Program",
    description:
      "Build, validate and scale your AI startup with virtual incubation, expert mentorship, technology resources and investor connections from MATH Nuage.",
    url: "https://tgmath.org/programs/nuage",
    siteName: "TGMath",
    type: "website",
  },
};


const whyNuage = [
  {
    title: "Cutting-Edge Resources",
    description:
      "Access AI/ML tools, cloud computing, specialized frameworks, and technology infrastructure to support development and deployment.",
  },
  {
    title: "Expert Guidance",
    description:
      "Receive mentorship on product strategy, technical implementation, market positioning, and fundraising.",
  },
  {
    title: "Funding & Investor Exposure",
    description:
      "Present your progress through pitch sessions and demo days and connect with potential investors.",
  },
  {
    title: "A Vibrant Community",
    description:
      "Connect with entrepreneurs, investors, mentors, and industry experts to share knowledge and build relationships.",
  },
];

const offerings = [
  {
    title: "Expert Mentorship & Guidance",
    description:
      "Personalized support in product strategy, technical implementation, market positioning, and fundraising.",
  },
  {
    title: "Technology Resources & Infrastructure",
    description:
      "AI/ML tools, cloud resources, specialized frameworks, and hardware to support experimentation and development.",
  },
  {
    title: "Learning & Skill Development",
    description:
      "Build knowledge in AI/ML, entrepreneurship, product development, and business strategy through workshops and hands-on learning.",
  },
  {
    title: "Networking & Community",
    description:
      "Connect with entrepreneurs, investors, and industry experts across the innovation ecosystem.",
  },
  {
    title: "Investor Exposure",
    description:
      "Showcase your startup through pitch sessions, investor meetings, and demo days.",
  },
];

const outcomes = [
  { label: "Product refinement", detail: "Develop and improve your product or service with guidance and support." },
  { label: "Funding access", detail: "Opportunities to pitch to investors and pursue funding for growth." },
  { label: "Visibility", detail: "Build awareness within the startup ecosystem through showcases and pitch sessions." },
  { label: "Validation & credibility", detail: "Gain ecosystem validation through program participation." },
  { label: "Pilot opportunities", detail: "Explore pilots to test solutions, gather feedback, and establish credibility." },
  { label: "Business strategy", detail: "Strengthen go-to-market plans, revenue models, and competitive positioning." },
  { label: "Network expansion", detail: "Build connections with mentors, advisors, investors, and founders." },
  { label: "Partnerships", detail: "Explore strategic collaborations with established organizations." },
];

const eligibility = [
  { label: "Stage-agnostic growth", detail: "Startups at different stages of development." },
  { label: "Scalable solutions", detail: "Products with significant market potential and a path to sustainable growth." },
  { label: "Technical depth", detail: "Strong technology foundations, preferably leveraging advanced AI/ML." },
  { label: "Active technical engagement", detail: "Commitment from the CTO or key technical leaders to participate." },
];

const process = [
  "Complete the online application form.",
  "The selection committee reviews applications.",
  "Shortlisted startups are invited for interviews.",
  "Selected applicants receive an acceptance notification.",
];

const faqs = [
  "Is there a fee to join the Nuage flagship program?",
  "Can startups participate if they are not headquartered in Hyderabad?",
  "What startup stages are considered?",
  "Can unregistered startups apply?",
  "What is included in the program?",
  "What technical support is available after joining?",
  "Who can I contact for additional information?",
];

export default function NuagePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="MATH Nuage · Virtual Incubation"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Programs", href: "/programs" },
          { name: "MATH Nuage", href: "/programs/nuage" },
        ]}
        title={
          <>
            Build, validate, and scale
            <br />
            your AI startup—virtually.
          </>
        }
        lead="MATH Nuage provides a virtual incubation platform for entrepreneurs building machine learning, artificial intelligence, and deep-tech solutions. Access guidance, resources, and ecosystem connections to help your startup progress."
        actions={<PrimaryLink href="#apply">Apply now</PrimaryLink>}
      />

      <PageSection>
        <div className="max-w-2xl mb-16">
          <SectionLabel>Why choose MATH Nuage</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Everything you need, wherever you are.
          </h2>
        </div>
        <FeatureGrid items={whyNuage} columns={4} />
      </PageSection>

      <PageSection>
        <div className="max-w-2xl mb-16">
          <SectionLabel>Program offerings</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Support across every dimension.
          </h2>
        </div>
        <FeatureGrid items={offerings} columns={3} />
      </PageSection>

      <PageSection>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <SectionLabel>Expected outcomes</SectionLabel>
            <ul className="space-y-6">
              {outcomes.map((item) => (
                <li key={item.label} className="flex gap-4">
                  <Check className="w-5 h-5 mt-0.5 shrink-0" />
                  <span>
                    <span className="font-medium">{item.label}:</span>{" "}
                    <span className="text-muted-foreground">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionLabel>Eligibility — who we&apos;re looking for</SectionLabel>
            <ul className="space-y-6 mb-12">
              {eligibility.map((item) => (
                <li key={item.label} className="flex gap-4">
                  <Check className="w-5 h-5 mt-0.5 shrink-0" />
                  <span>
                    <span className="font-medium">{item.label}:</span>{" "}
                    <span className="text-muted-foreground">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <SectionLabel>Application process</SectionLabel>
            <ol className="space-y-4">
              {process.map((step, idx) => (
                <li key={step} className="flex gap-4">
                  <span className="font-mono text-xs text-muted-foreground mt-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <SectionLabel>Nuage FAQ</SectionLabel>
        <div className="grid gap-px bg-foreground/10 sm:grid-cols-2">
          {faqs.map((q) => (
            <div key={q} className="bg-background p-6 lg:p-8">
              <p className="font-display text-xl leading-snug">{q}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Answers are confirmed at application. Contact the MATH team for additional detail.
        </p>
      </PageSection>

      <PageSection id="apply" className="border-b-0">
        <div className="max-w-2xl mb-12">
          <SectionLabel>Apply to MATH Nuage</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Tell us about your startup.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Six quick steps—founder, startup, product, team, market, and funding details—so the
            selection committee can review your application for virtual incubation.
          </p>
        </div>
        <ApplicationForm defaultProgram="Virtual Incubation" />
        <div className="mt-12">
          <OutlineLink href="/programs">All programs</OutlineLink>
        </div>
      </PageSection>
    </PageShell>
  );
}
