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
  title: "Event Gallery — MATH at T-Hub",
  description:
    "A look back at past events across the MATH ecosystem—summits, showcases, hackathons, and galas bringing founders, mentors, and partners together.",
};

const events = [
  {
    name: "MATHADEMIA 2024",
    year: "2024",
    kind: "Flagship",
    blurb:
      "A gathering of founders, mentors, and partners across the MATH Centre of Excellence to learn, connect, and celebrate the AI/ML community.",
  },
  {
    name: "MATH Innovation Gala 2024",
    year: "2024",
    kind: "Gala",
    blurb:
      "An evening recognising standout startups, mentors, and milestones from across the MATH ecosystem.",
  },
  {
    name: "Global AI Summit 2024",
    year: "2024",
    kind: "Summit",
    blurb:
      "Conversations with practitioners and leaders on where AI is heading and how the ecosystem can build for it.",
  },
  {
    name: "Startup Showcase",
    year: "2024",
    kind: "Showcase",
    blurb:
      "Portfolio startups presenting their products and progress to peers, mentors, and prospective partners.",
  },
  {
    name: "Pitch Games",
    year: "2024",
    kind: "Pitch",
    blurb:
      "A high-energy pitch format where founders sharpen their story in front of a live audience and panel.",
  },
  {
    name: "MATHack 2.0",
    year: "2024",
    kind: "Hackathon",
    blurb:
      "A hands-on hackathon bringing builders together to prototype AI solutions against real-world problem statements.",
  },
  {
    name: "AI Healthcare Summit 2025",
    year: "2025",
    kind: "Summit",
    blurb:
      "A focused look at how AI is reshaping diagnostics, care delivery, and health systems—bringing together founders and domain experts.",
  },
];

export default function EventGalleryPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Events · Gallery"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Events", href: "/events" },
          { name: "Gallery", href: "/events/gallery" },
        ]}
        title={
          <>
            A look back at
            <br />
            the ecosystem.
          </>
        }
        lead="Summits, showcases, hackathons, and galas from across the MATH ecosystem—moments where founders, mentors, and partners came together to build and celebrate."
        actions={
          <>
            <PrimaryLink href="/#contact">Host an event</PrimaryLink>
            <OutlineLink href="/events">All events</OutlineLink>
          </>
        }
      />

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-16">
          <SectionLabel>Past events</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Highlights & recaps.
          </h2>
        </div>

        <div className="grid gap-px bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
          {events.map((ev) => (
            <div key={ev.name} className="bg-background p-8 lg:p-10 flex flex-col group">
              <div className="aspect-[4/3] mb-6 border border-foreground/10 bg-foreground/[0.03] flex items-center justify-center overflow-hidden">
                <span className="font-display text-6xl text-foreground/10 group-hover:text-foreground/20 transition-colors">
                  {ev.year}
                </span>
              </div>
              <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-3">
                {ev.kind} · {ev.year}
              </span>
              <h3 className="font-display text-2xl leading-snug mb-3">{ev.name}</h3>
              <p className="text-muted-foreground leading-relaxed flex-1">{ev.blurb}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-muted-foreground max-w-2xl mx-auto">
          Photos and recaps are added as events wrap. Want to bring your event to the MATH
          community?
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <PrimaryLink href="/#contact">Get in touch</PrimaryLink>
          <OutlineLink href="/events">Upcoming events</OutlineLink>
        </div>
      </PageSection>
    </PageShell>
  );
}
