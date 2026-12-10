
import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: { absolute: "Mentors | AI & Startup Experts | TGMath" },
  description:
    "Meet the mentors supporting AI and deep-tech founders at TG MATH AI Centre of Excellence.",
  alternates: { canonical: "/mentors" },
  openGraph: {
    title: "Mentors | TGMath",
    description:
      "Meet experienced mentors supporting AI, machine learning and deep-tech startups at TGMath.",
    url: "https://tgmath.org/mentors",
    siteName: "TGMath",
    type: "website",
  },
};

type Mentor = {
  id: string;
  name: string;
  designation: string;
  organization: string;
  photo: string;
  expertise: string[];
  linkedin?: string;
  bio?: string;
};

// Add approved mentor profiles here.
const mentors: Mentor[] = [];

export default function MentorsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Expertise · Guidance · Ecosystem"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
          { name: "Mentors", href: "/mentors" },
        ]}
        title={<>Meet our<br />Mentors.</>}
        lead="Experienced leaders, founders and specialists sharing their knowledge to help AI and deep-tech innovators build, validate and scale."
      />

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-16">
          <SectionLabel>Our mentor network</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Guidance that moves innovation forward.
          </h2>
          <p className="text-muted-foreground leading-relaxed mt-5">
            Our mentors bring practical experience and domain knowledge
            to support founders and emerging teams across the AI ecosystem.
          </p>
        </div>

        {mentors.length > 0 ? (
          <div className="grid gap-px bg-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
            {mentors.map((mentor) => (
              <article
                key={mentor.id}
                className="bg-background p-8 lg:p-10 flex flex-col"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-foreground/[0.03] border border-foreground/10 mb-6">
                  <img
                    src={mentor.photo || "/placeholder-user.jpg"}
                    alt={`${mentor.name} — mentor at TGMath`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <h3 className="font-display text-2xl">{mentor.name}</h3>
                <p className="text-sm font-medium mt-1">
                  {mentor.designation}
                </p>
                <p className="font-mono text-xs text-muted-foreground mt-2">
                  {mentor.organization}
                </p>

                {mentor.bio && (
                  <p className="text-sm text-muted-foreground mt-4">
                    {mentor.bio}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-foreground/10">
                  {mentor.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[10px] uppercase border border-foreground/15 px-2.5 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {mentor.linkedin && (
                  <a
                    href={mentor.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm underline underline-offset-4 mt-5 w-fit"
                  >
                    LinkedIn profile
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-foreground/15 px-8 py-16 text-center">
            <p className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              Mentor profiles coming soon
            </p>
            <h3 className="font-display text-3xl mt-4">
              Our mentor network is taking shape.
            </h3>
            <p className="text-muted-foreground mt-4">
              We are preparing the mentor profiles. Please check back soon.
            </p>
          </div>
        )}

        <div className="mt-16 pt-12 border-t border-foreground/10 flex flex-col lg:flex-row justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl">
              Interested in mentoring with TGMath?
            </h3>
            <p className="text-muted-foreground mt-2">
              Get in touch with the TGMath team.
            </p>
          </div>
          <PrimaryLink href="/#contact">Contact TGMath</PrimaryLink>
        </div>
      </PageSection>
    </PageShell>
  );
}
