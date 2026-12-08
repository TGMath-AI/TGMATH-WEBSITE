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
import { ApplicationForm } from "@/components/co-working/application-form";

export const metadata: Metadata = {
  title: "Co-working Space — T-Hub | MATH",
  description:
    "A fully managed workspace at T-Hub with plug-and-play infrastructure, cabins, meeting rooms, and a thriving startup community.",
};

const features = [
  { title: "Plug-and-play workspace", image: "/WhatsApp Image 2026-12-08 at 11.27.06 AM.jpeg" },
  { title: "Workspaces from 1 to 25 seats", image: "/WhatsApp Image 2026-12-08 at 11.27.06 AM (1).jpeg" },
  { title: "Cabin spaces", image: "/WhatsApp Image 2026-12-08 at 11.27.07 AM.jpeg" },
  { title: "Meeting rooms & event spaces", image: "/WhatsApp Image 2026-12-08 at 11.27.07 AM (1).jpeg" },
  { title: "Enhanced ergonomic setups", image: "/WhatsApp Image 2026-12-08 at 11.27.07 AM (2).jpeg" },
  { title: "Breakout & lounge areas", image: "/WhatsApp Image 2026-12-08 at 11.27.08 AM.jpeg" },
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
            <PrimaryLink href="#apply">Apply now</PrimaryLink>
            <OutlineLink href="/#contact">Track application status</OutlineLink>
          </>
        }
      />

      {/* Campus banner */}
      <div className="relative aspect-[16/7] overflow-hidden border-b border-foreground/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img6.jpg"
          alt="Aerial night view of the T-Hub campus in Hyderabad"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 max-w-[1400px] mx-auto px-6 lg:px-12 pb-8 lg:pb-12">
          <span className="inline-flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase mb-3">
            <span className="w-8 h-px bg-foreground/30" />
            T-Hub, Hyderabad
          </span>
          <h2 className="font-display text-3xl lg:text-5xl tracking-tight">
            India&apos;s largest innovation campus.
          </h2>
        </div>
      </div>

      <PageSection>
        <div className="max-w-2xl mb-12">
          <SectionLabel>Workspace features</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            India&apos;s best-in-class infrastructure and facilities.
          </h2>
        </div>
        <div className="grid gap-px bg-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="bg-background group">
              <div className="aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span className="font-medium">{feature.title}</span>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <SectionLabel>Community</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
              Be part of a vibrant community.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Startups, mentors, investors, industry leaders, serial entrepreneurs, and government
              collaborate, network, and create shared value every day at T-Hub.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Exclusive access to a host of programs and learning opportunities",
                "Choose from a wide range of networking opportunities & events",
                "Network with the experienced, resourceful T-Hub team",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-muted-foreground">
                  <Check className="w-4 h-4 mt-1 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <PrimaryLink href="#apply">Looking for seats?</PrimaryLink>
            </div>
          </div>
          <div className="aspect-[4/3] overflow-hidden bg-foreground/[0.02] border border-foreground/10 flex items-center justify-center p-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/tg-math-blue.png"
              alt="TG MATH AI Centre of Excellence"
              className="w-full max-w-sm h-auto object-contain"
            />
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="max-w-2xl mb-12">
          <SectionLabel>Flexible plans</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Scalable, flexible plans.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Choose from a range of scalable, flexible plans and manage your operational expenses
            better. No hidden costs or surprises—get all the exclusive benefits at no additional
            cost. No need for long term commitment; get 24/7 access to the facility for as long as
            you need it.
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
                href="#apply"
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
              <PrimaryLink href="#apply">Apply for co-working space</PrimaryLink>
            </div>
          </div>
        </div>
      </PageSection>

      <PageSection id="apply" className="border-b-0">
        <div className="max-w-2xl mb-12">
          <SectionLabel>Apply for a co-working space</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Tell us about your startup.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Six quick steps—founder, startup, product, team, market, and funding details—so we can
            match you to the right program and workspace.
          </p>
        </div>
        <ApplicationForm />
      </PageSection>
    </PageShell>
  );
}
