import type { Metadata } from "next";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";
import { StartupDirectory } from "@/components/marketplace/startup-directory";

export const metadata: Metadata = {
  title: "Startup Marketplace — MATH at T-Hub",
  description:
    "1 Platform. 100+ AI Based Startups. Unlimited Opportunities. Discover startups across the MATH ecosystem and connect with innovators.",
};

export default function MarketplacePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Startup Marketplace"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Marketplace", href: "/marketplace" },
        ]}
        title={
          <>
            1 Platform. 100+ AI
            <br />
            Based Startups.
          </>
        }
        lead="Unlimited opportunities—explore the solutions built by startups in the MATH ecosystem and connect with the innovators behind them."
      />

      <PageSection className="border-b-0">
        <StartupDirectory />
      </PageSection>
    </PageShell>
  );
}
