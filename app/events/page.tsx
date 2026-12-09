import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
} from "@/components/pages/page-shell";
import { EventsCalendar } from "@/components/events/events-calendar";
import { PastEventsCarousel } from "@/components/events/past-events-carousel";


export const metadata: Metadata = {
  title: {
    absolute: "AI & Startup Events in Hyderabad | Workshops & Networking | TGMath",
  },
  description:
    "Explore AI and technology events, startup workshops, networking sessions, masterclasses and innovation showcases at TGMath and T-Hub in Hyderabad. Discover upcoming events and ecosystem opportunities.",
  alternates: {
    canonical: "/events",
  },
  openGraph: {
    title: "AI & Startup Events in Hyderabad | TGMath",
    description:
      "Discover upcoming AI workshops, startup events, networking sessions and technology innovation programs at TGMath and T-Hub.",
    url: "https://tgmath.org/events",
    siteName: "TGMath",
    type: "website",
  },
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
        actions={<PrimaryLink href="/#contact">Host an Event</PrimaryLink>}
      />

      <PageSection>
        <div className="max-w-2xl mb-12">
          <SectionLabel>Our Events</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            What&apos;s on the calendar.
          </h2>
        </div>
        <EventsCalendar />
      </PageSection>

      <PageSection>
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div className="max-w-2xl">
            <SectionLabel>Glimpse From The Past</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
              Moments from the ecosystem.
            </h2>
          </div>
          <a
            href="/events/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all shrink-0"
          >
            View the full gallery
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
        <PastEventsCarousel />
      </PageSection>

      <PageSection className="border-b-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <SectionLabel>Explore our Events</SectionLabel>
            <h2 className="font-display text-3xl lg:text-4xl tracking-tight max-w-xl">
              Host an event of any size at T-Hub.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Get the best in-house help and hands-on support from the T-Hub team, from planning
              through to the day itself.
            </p>
            <div className="mt-8 flex gap-4">
              <PrimaryLink href="/#contact">Host an Event</PrimaryLink>
              <OutlineLink href="/events/gallery">Past events</OutlineLink>
            </div>
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}
