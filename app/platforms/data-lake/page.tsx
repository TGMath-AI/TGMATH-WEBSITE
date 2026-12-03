import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Data Lake — Datasets & Insights | MATH at T-Hub",
  description:
    "Access a broad range of structured and unstructured datasets to support startup research, experimentation, and innovation.",
};

const sectors = [
  "Administration",
  "Agriculture",
  "Animal Husbandry & Livestock",
  "Automobile",
  "Energy",
  "Irrigation",
  "Tourism & Culture",
  "Transportation",
  "Urban",
  "Water Quality",
  "GITF",
  "Industries",
];

const datasets = [
  "Telangana Industries TS-iPASS Data",
  "Daily Prices of Market Yard Commodities in Telangana",
  "Regional Transport Authority Vehicle Online Sales Data",
];

const collections = [
  "Transport Department datasets",
  "General Transit Feed Specification (GTFS) for Hyderabad",
  "Energy consumption data",
];

const apis = [
  "Telangana Industries TS-iPASS Data",
  "Daily Prices of Market Yard Commodities in Telangana",
  "Regional Transport Authority Vehicle Online Sales Data",
];

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-background p-8 lg:p-10">
      <SectionLabel>{title}</SectionLabel>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item} className="text-muted-foreground leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DataLakePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Data Lake · Data"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Platforms", href: "/platforms" },
          { name: "Data Lake", href: "/platforms/data-lake" },
        ]}
        title={
          <>
            Explore data.
            <br />
            Discover insights.
          </>
        }
        lead="The Data Lake is a centralized repository designed to store, process, manage, and secure structured, semi-structured, and unstructured data at scale—helping organizations unlock value from diverse data resources."
        actions={
          <>
            <PrimaryLink href="/#contact">Explore data</PrimaryLink>
            <OutlineLink href="/#contact">Apply now</OutlineLink>
          </>
        }
      />

      <PageSection>
        <SectionLabel>Sectors</SectionLabel>
        <div className="flex flex-wrap gap-3">
          {sectors.map((sector) => (
            <span
              key={sector}
              className="border border-foreground/15 rounded-full px-5 py-2 text-sm text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-colors"
            >
              {sector}
            </span>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="grid gap-px bg-foreground/10 md:grid-cols-3">
          <ListCard title="Featured datasets" items={datasets} />
          <ListCard title="Featured collections" items={collections} />
          <ListCard title="Featured APIs" items={apis} />
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Dataset and API availability, licensing, and links are confirmed before access is granted.
        </p>
      </PageSection>
    </PageShell>
  );
}
