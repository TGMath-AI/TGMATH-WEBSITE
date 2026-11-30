import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Events — MATH at T-Hub",
  description:
    "Discover upcoming events, workshops, networking sessions, startup showcases, and ecosystem programs at T-Hub.",
};

export default function EventsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Events"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Events", href: "/events" },
        ]}
        title={
          <>
            Where the ecosystem
            <br />
            comes together.
          </>
        }
        lead="Discover upcoming events, workshops, networking sessions, startup showcases, and ecosystem programs."
      />

      <PageSection>
        <div className="grid gap-px bg-foreground/10 md:grid-cols-2">
          <div className="bg-background p-10 lg:p-12">
            <SectionLabel>Upcoming</SectionLabel>
            <h2 className="font-display text-3xl mb-4">Events calendar</h2>
            <p className="text-muted-foreground leading-relaxed">
              Workshops, networking sessions, startup showcases, and ecosystem programs—announced as
              they are scheduled. Check back for upcoming dates.
            </p>
          </div>
          <a
            href="/events/gallery"
            className="bg-background p-10 lg:p-12 group hover:bg-foreground/[0.02] transition-colors"
          >
            <SectionLabel>Past events</SectionLabel>
            <h2 className="font-display text-3xl mb-4">Highlights & recaps</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Explore highlights from previous events across the MATH and T-Hub ecosystem—summits,
              showcases, hackathons, and galas.
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
              View the gallery
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>
        </div>
      </PageSection>

      <PageSection className="border-b-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl tracking-tight max-w-xl">
              Host an event at T-Hub.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Bring your event to life with in-house support and hands-on assistance from the T-Hub
              team.
            </p>
          </div>
          <PrimaryLink href="/#contact">Host an event</PrimaryLink>
        </div>
      </PageSection>
    </PageShell>
  );
}
