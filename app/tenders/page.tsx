import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
} from "@/components/pages/page-shell";
import { TendersDirectory } from "@/components/tenders/tenders-directory";

export const metadata: Metadata = {
  title: "Tenders — TG MATH AI Centre of Excellence",
  description:
    "Tenders and procurement notices issued by TG MATH AI Centre of Excellence. View tender details and download supporting documents.",
};

const process = [
  "View tender details and download the supporting documents from the listing below.",
  "Prepare your technical and financial bids as per the stated requirements.",
  "Submit bids via the email or address specified in the tender description.",
  "Shortlisted bidders will be contacted for clarifications or presentations.",
];

export default function TendersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Procurement · Tenders"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Tenders", href: "/tenders" },
        ]}
        title={
          <>
            Tenders &amp;
            <br />
            procurement notices.
          </>
        }
        lead="TG MATH AI Centre of Excellence periodically invites bids for infrastructure, services, and partnerships. Browse published tenders, view details, and download supporting documents below."
        actions={<PrimaryLink href="/#contact">Contact procurement team</PrimaryLink>}
      />

      <PageSection>
        <TendersDirectory />
      </PageSection>

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-16">
          <SectionLabel>How to participate</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Submitting a bid.
          </h2>
        </div>
        <ol className="space-y-6 max-w-2xl">
          {process.map((step, idx) => (
            <li key={step} className="flex gap-4">
              <span className="font-mono text-xs text-muted-foreground mt-1">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-muted-foreground">{step}</span>
            </li>
          ))}
        </ol>
      </PageSection>
    </PageShell>
  );
}
