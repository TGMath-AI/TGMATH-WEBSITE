import type { Metadata } from "next";
import { FileText, Calendar, Download } from "lucide-react";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Tenders — MATH at T-Hub",
  description:
    "Current and past tenders, RFPs, and procurement notices issued by the MATH Centre of Excellence at T-Hub.",
};

const activeTenders = [
  {
    title: "Supply & Installation of GPU Compute Infrastructure",
    ref: "MATH/TND/2026/01",
    published: "15 Nov 2026",
    closes: "20 Dec 2026",
    status: "Open",
  },
  {
    title: "Empanelment of AI/ML Mentors & Subject Matter Experts",
    ref: "MATH/TND/2026/02",
    published: "01 Dec 2026",
    closes: "10 Jan 2027",
    status: "Open",
  },
];

const pastTenders = [
  {
    title: "Co-working Space Interior Fit-out",
    ref: "MATH/TND/2025/07",
    published: "02 Aug 2025",
    closes: "30 Aug 2025",
    status: "Closed",
  },
  {
    title: "Data Lake Platform — Cloud Services Partner",
    ref: "MATH/TND/2025/04",
    published: "10 Apr 2025",
    closes: "05 May 2025",
    status: "Awarded",
  },
];

const process = [
  "Download the tender document and annexures from the listing below.",
  "Prepare your technical and financial bids as per the stated format.",
  "Submit bids before the closing date via the email address in the tender document.",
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
        lead="MATH, supported by the Department of Science and Technology, Government of India, periodically invites bids for infrastructure, services, and partnerships. Browse active and past tenders below."
        actions={<PrimaryLink href="/#contact">Contact procurement team</PrimaryLink>}
      />

      <PageSection>
        <div className="max-w-2xl mb-16">
          <SectionLabel>Active tenders</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Currently open for bidding.
          </h2>
        </div>

        <div className="grid gap-px bg-foreground/10">
          {activeTenders.map((tender) => (
            <div
              key={tender.ref}
              className="bg-background p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase bg-foreground text-background px-2 py-1">
                    {tender.status}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{tender.ref}</span>
                </div>
                <h3 className="font-display text-xl lg:text-2xl">{tender.title}</h3>
                <div className="flex flex-wrap gap-6 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Published {tender.published}
                  </span>
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Closes {tender.closes}
                  </span>
                </div>
              </div>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 border border-foreground/20 px-6 py-3 text-sm font-medium hover:bg-foreground/5 hover:border-foreground/40 transition-colors shrink-0"
              >
                <Download className="w-4 h-4" />
                Request document
              </a>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection>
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

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-16">
          <SectionLabel>Past tenders</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Closed &amp; awarded.
          </h2>
        </div>

        <div className="grid gap-px bg-foreground/10">
          {pastTenders.map((tender) => (
            <div
              key={tender.ref}
              className="bg-background p-6 lg:p-8 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase border border-foreground/20 text-muted-foreground px-2 py-1">
                    {tender.status}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{tender.ref}</span>
                </div>
                <h3 className="font-display text-xl lg:text-2xl flex items-center gap-2">
                  <FileText className="w-4 h-4 text-muted-foreground" />
                  {tender.title}
                </h3>
                <div className="flex flex-wrap gap-6 mt-3 text-sm text-muted-foreground">
                  <span>Published {tender.published}</span>
                  <span>Closed {tender.closes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
