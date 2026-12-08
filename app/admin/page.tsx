import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
} from "@/components/pages/page-shell";
import { AdminPortal } from "@/components/admin/admin-portal";

export const metadata: Metadata = {
  title: "Admin Portal — TG MATH AI Centre of Excellence",
  description:
    "Manage tenders, procurement notices, and PDF documents exclusively through the TG MATH Admin Portal.",
};

export default function AdminPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Administration · Portal"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Admin Portal", href: "/admin" },
        ]}
        title={
          <>
            Admin
            <br />
            Portal.
          </>
        }
        lead="Manage Tenders, Careers, Media / In the News, Board of Directors, and Enquiries & Applications backed by Supabase."
      />

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-10">
          <SectionLabel>Content &amp; operations</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Manage TG MATH modules.
          </h2>
        </div>

        <AdminPortal />
      </PageSection>
    </PageShell>
  );
}
