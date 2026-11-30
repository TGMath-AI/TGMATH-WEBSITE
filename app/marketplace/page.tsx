import type { Metadata } from "next";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Startup Directory & Marketplace — MATH at T-Hub",
  description:
    "Discover startups across the ecosystem, explore their solutions, and connect with innovators.",
};

const startups = [
  {
    name: "ProFinTech Technologies",
    sector: "Fintech",
    description:
      "AI- and marketplace-based financial solutions designed to help businesses access tailored financing and manage growth and operational needs.",
  },
  {
    name: "Sunrisemitra Global Technologies",
    sector: "Fintech",
    description:
      "AEPS enables essential digital banking services through Aadhaar-based biometric authentication, helping extend access to banking in underserved communities.",
  },
  {
    name: "RXR Solutions",
    sector: "Real Estate",
    description:
      "A real estate investment, development, and management firm focused on revitalization, innovation, community impact, and sustainability.",
  },
  {
    name: "Zenflow Systems",
    sector: "AI / SaaS",
    description:
      "An AI copilot platform designed to help accounting firms streamline services across clients and automate workflows.",
  },
  {
    name: "Advait Technology Labs",
    sector: "AI / Marketing",
    description:
      "An AI-powered funnel optimization platform enabling personalized customer experiences by connecting real-time interactions with business data.",
  },
  {
    name: "Eclatansys Information",
    sector: "AI / Marketing",
    description:
      "An AI-powered digital marketing solution covering ad creation, performance analysis, spend prediction, and lead generation.",
  },
  {
    name: "Makonis AI Solutions",
    sector: "Healthtech",
    description:
      "A digital healthcare platform designed to streamline appointment scheduling and documentation while supporting patient access to records.",
  },
  {
    name: "Monitra Healthcare",
    sector: "Healthtech",
    description: "Provides remote cardiac monitoring services.",
  },
  {
    name: "Salubrity Health",
    sector: "Wellness",
    description:
      "AI-enabled hair-care and wellness experiences using food-image analysis, personalized insights, and community engagement.",
  },
  {
    name: "SET V Global Healthcare",
    sector: "Healthtech",
    description:
      "AI-enabled medical imaging analysis designed to support diagnostic workflows and clinical decision-making.",
  },
  {
    name: "Twilight IT Professionals",
    sector: "Healthtech",
    description:
      "Behavioral-health solutions designed to support practitioners across care settings while minimizing disruption to existing workflows.",
  },
  {
    name: "Vaidhyamegha",
    sector: "Healthtech",
    description:
      "A healthcare technology company developing data-driven tools for clinical research, diagnostics, and patient management, built on cloud and AI.",
  },
];

export default function MarketplacePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Startup Directory & Marketplace"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Marketplace", href: "/marketplace" },
        ]}
        title={
          <>
            Discover startups
            <br />
            across the ecosystem.
          </>
        }
        lead="Explore the solutions built by startups in the MATH ecosystem and connect with the innovators behind them."
      />

      <PageSection className="border-b-0">
        <div className="grid gap-px bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
          {startups.map((startup) => (
            <div key={startup.name} className="bg-background p-8 group hover:bg-foreground/[0.02] transition-colors flex flex-col">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-lg bg-foreground/5 border border-foreground/10 flex items-center justify-center shrink-0">
                  <span className="font-display text-lg">{startup.name.charAt(0)}</span>
                </div>
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {startup.sector}
                </span>
              </div>
              <h2 className="font-display text-xl mb-3">{startup.name}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {startup.description}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Company descriptions are editorial summaries, confirmed with each startup before
          publication.
        </p>
      </PageSection>
    </PageShell>
  );
}
