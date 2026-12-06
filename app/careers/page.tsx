import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
} from "@/components/pages/page-shell";
import { CareersDirectory } from "@/components/careers/careers-directory";

export const metadata: Metadata = {
  title: "Careers — TG MATH AI Centre of Excellence",
  description:
    "Explore open roles at TG MATH AI Centre of Excellence, view job details, and download official Job Description (JD) PDFs.",
};

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Careers · Join TG MATH"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Careers", href: "/careers" },
        ]}
        title={
          <>
            Build India&apos;s
            <br />
            AI ecosystem.
          </>
        }
        lead="Join TG MATH AI Centre of Excellence at T-Hub, Hyderabad. Explore open roles across AI infrastructure, startup incubation, data platforms, and ecosystem operations—and download official Job Description PDFs."
        actions={<PrimaryLink href="mailto:Reachus@tgmath.org">Send general application</PrimaryLink>}
      />

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-12">
          <SectionLabel>Open positions</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Current opportunities.
          </h2>
        </div>

        <CareersDirectory />
      </PageSection>
    </PageShell>
  );
}
