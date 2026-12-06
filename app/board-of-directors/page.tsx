import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Board of Directors — TG MATH AI Centre of Excellence",
  description:
    "Meet the Board of Directors guiding governance, strategy, and ecosystem impact at TG MATH AI Centre of Excellence.",
};

type BoardMember = {
  name: string;
  designation: string;
  affiliation: string;
  category: string;
  bio: string;
};

const boardMembers: BoardMember[] = [
  {
    name: "Shri Mallu Bhatti Vikramarka",
    designation: "Chairperson — TG MATH",
    affiliation: "Hon'ble Minister for Planning, Government of Telangana",
    category: "Chairperson",
    bio: "Provides strategic vision and institutional leadership as Chairperson of TG MATH AI Centre of Excellence under the Planning Department, Government of Telangana.",
  },
  {
    name: "Shri Gourav Uppal, IAS",
    designation: "Vice-Chairperson — TG MATH",
    affiliation: "Principal Secretary / Secretary to Govt, Planning Department",
    category: "Vice-Chairperson",
    bio: "Oversees policy alignment, governance, and state-level AI ecosystem initiatives for TG MATH AI Centre of Excellence.",
  },
  {
    name: "Shri SK Meera",
    designation: "Director — TG MATH",
    affiliation: "Director, Planning Department, Government of Telangana",
    category: "Director",
    bio: "Guides planning, programme oversight, and institutional coordination across Government of Telangana initiatives.",
  },
  {
    name: "Shri Rufus Datham",
    designation: "Director — TG MATH",
    affiliation: "Director, Department of Economics and Statistics",
    category: "Director",
    bio: "Advises on data governance, public-sector statistical datasets, and evidence-driven AI initiatives at TG MATH.",
  },
  {
    name: "Smt. Pooja Vidyashankar",
    designation: "Managing Director & CEO — TG MATH",
    affiliation: "TG MATH AI Centre of Excellence",
    category: "Managing Director & CEO",
    bio: "Leads executive operations, startup acceleration, GPU/compute infrastructure enablement, and partner programmes at TG MATH.",
  },
  {
    name: "Representative from Department of Science & Technology (DST), Government of India",
    designation: "Nominee Director — TG MATH",
    affiliation: "Department of Science & Technology (DST), Government of India",
    category: "DST, GoI",
    bio: "Represents the Department of Science & Technology (GoI) under the NIDHI programme, guiding national incubation and innovation alignment.",
  },
];

export default function BoardOfDirectorsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Governance · Leadership"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
          { name: "Board of Directors", href: "/board-of-directors" },
        ]}
        title={
          <>
            Board of
            <br />
            Directors.
          </>
        }
        lead="TG MATH AI Centre of Excellence is governed by a distinguished Board representing the Government of Telangana, the Department of Science and Technology (GoI), academia, and the innovation ecosystem."
      />

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-16">
          <SectionLabel>Board members</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Stewarding Telangana&apos;s AI ecosystem.
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {boardMembers.map((member) => (
            <article
              key={member.name}
              className="bg-background p-8 lg:p-10 group flex flex-col border border-foreground/10 hover:border-foreground/20 transition-colors duration-500"
            >
              <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-4">
                {member.category}
              </span>

              <h3 className="font-display text-2xl leading-snug">{member.name}</h3>
              <p className="text-sm font-medium text-foreground/80 mt-1">
                {member.designation}
              </p>
              <p className="font-mono text-xs text-muted-foreground mt-2 leading-relaxed">
                {member.affiliation}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-4 pt-4 border-t border-foreground/10 flex-1">
                {member.bio}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-12 border-t border-foreground/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl lg:text-3xl">
              Interested in collaborating with TG MATH?
            </h3>
            <p className="text-muted-foreground mt-2">
              Reach out to our leadership and programme office at T-Hub, Hyderabad.
            </p>
          </div>
          <PrimaryLink href="/#contact">Contact TG MATH</PrimaryLink>
        </div>
      </PageSection>
    </PageShell>
  );
}
