import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Co-working Space — T-Hub | MATH",
  description:
    "A fully managed workspace at T-Hub with plug-and-play infrastructure, cabins, meeting rooms, and a thriving startup community.",
};

const features = [
  "Plug-and-play workspace",
  "Options from 1 to 25 seats",
  "Cabin spaces",
  "Meeting rooms and event spaces",
  "Ergonomic setups",
];

const plans = [
  {
    name: "Flexi Seating",
    price: 7500,
    description: "Open seating, unlimited access",
    perks: ["Hot desk", "24/7 access", "Meeting rooms", "Wi-Fi", "Printer & scanner", "Cafeteria & pantry"],
    popular: false,
  },
  {
    name: "Fixed Seating",
    price: 10500,
    description: "Dedicated desk, unlimited access",
    perks: ["Dedicated desk", "24/7 access", "Meeting rooms", "Wi-Fi", "Printer & scanner", "Cafeteria & pantry"],
    popular: true,
  },
  {
    name: "Private Office",
    price: 48000,
    description: "Private cabin, from 4 seats",
    perks: ["Private cabin", "24/7 access", "Meeting rooms", "Wi-Fi", "Printer & scanner", "Cafeteria & pantry"],
    popular: false,
  },
  {
    name: "Virtual Plan",
    price: 6000,
    description: "Facility access, 5 days / month",
    perks: ["Meeting rooms", "Wi-Fi", "Printer & scanner", "Cafeteria & pantry"],
    popular: false,
  },
];

const eligible = [
  "Recognized as a DPIIT-registered startup or eligible for such recognition.",
  "Core offering is technology-based—software, hardware, deep tech, or an IP-led platform.",
  "Not primarily a service business such as consulting, outsourcing, staffing, or agency services.",
  "Demonstrates traction: MVP or prototype, paying customers, external funding, or active pilots.",
  "Incorporated within 10 years of the application date (confirm exact policy wording).",
];

const notEligible = [
  "Consulting, staffing, training, or marketing agencies.",
  "Academic coaching or educational institutions without technology innovation activity.",
  "NGOs or social enterprises without a scalable technology component.",
  "Organizations beyond the stated incorporation-age limit.",
  "Businesses primarily providing manual services.",
];

export default function CoWorkingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Co-working Space"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Co-working Space", href: "/co-working" },
        ]}
        title={
          <>
            Work, connect,
            <br />
            and grow at T-Hub.
          </>
        }
        lead="T-Hub offers a fully managed workspace with infrastructure and facilities designed to support startups and teams—plus a vibrant community of founders, mentors, and investors."
        actions={
          <>
            <PrimaryLink href="/#contact">Apply now</PrimaryLink>
            <OutlineLink href="/#contact">Track application status</OutlineLink>
          </>
        }
      />

      <PageSection>
        <div className="max-w-2xl mb-12">
          <SectionLabel>Workspace features</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Everything set up to build.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {features.map((feature) => (
            <span
              key={feature}
              className="inline-flex items-center gap-2 border border-foreground/15 rounded-full px-5 py-2 text-sm text-muted-foreground"
            >
              <Check className="w-4 h-4" />
              {feature}
            </span>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="max-w-2xl mb-12">
          <SectionLabel>Flexible plans</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Plans that scale with your team.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Flexible workspace options designed to help startups manage operational costs and adapt
            as teams grow. Availability, terms, access, and pricing are confirmed at application.
          </p>
        </div>

        <div className="grid gap-px bg-foreground/10 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-background p-8 flex flex-col ${
                plan.popular ? "lg:bg-foreground/[0.02]" : ""
              }`}
            >
              {plan.popular && (
                <span className="absolute top-8 right-8 font-mono text-[10px] tracking-widest uppercase bg-foreground text-background px-2 py-1">
                  Popular
                </span>
              )}
              <h3 className="font-display text-2xl mb-2">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-display text-4xl">₹{plan.price.toLocaleString("en-IN")}</span>
                <span className="text-sm text-muted-foreground">/mo</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono mb-6">+ GST</span>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 mt-0.5 shrink-0" />
                    {perk}
                  </li>
                ))}
              </ul>
              <a
                href="/#contact"
                className={`py-3 text-center text-sm font-medium transition-colors ${
                  plan.popular
                    ? "bg-foreground text-background hover:bg-foreground/90"
                    : "border border-foreground/20 hover:border-foreground hover:bg-foreground/5"
                }`}
              >
                Apply Now
              </a>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection className="border-b-0">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <SectionLabel>Eligibility criteria</SectionLabel>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Eligible startups should be legally incorporated entities developing and
              commercializing technology-based products, platforms, or IP-led services with
              potential for innovation, scalability, and impact.
            </p>
            <ul className="space-y-5">
              {eligible.map((item) => (
                <li key={item} className="flex gap-4">
                  <Check className="w-5 h-5 mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionLabel>Generally not eligible</SectionLabel>
            <ul className="space-y-5 mt-[4.5rem]">
              {notEligible.map((item) => (
                <li key={item} className="flex gap-4">
                  <X className="w-5 h-5 mt-0.5 shrink-0 text-muted-foreground" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <PrimaryLink href="/#contact">Apply for co-working space</PrimaryLink>
            </div>
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}
