import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
} from "@/components/pages/page-shell";
import { getSupabaseAdmin } from "@/lib/supabase";
import { defaultBoardMembers, type BoardMember } from "@/lib/default-data";


export const metadata: Metadata = {
  title: {
    absolute: "Board of Directors | TGMath AI Centre of Excellence",
  },
  description:
    "Meet the Board of Directors of TG MATH AI Centre of Excellence, Telangana. Learn about the leaders representing government, academia, science and technology, and the AI innovation ecosystem.",
  alternates: {
    canonical: "/board-of-directors",
  },
  openGraph: {
    title: "Board of Directors | TGMath",
    description:
      "Discover the leadership and governance guiding TG MATH AI Centre of Excellence and Telangana's AI innovation ecosystem.",
    url: "https://tgmath.org/board-of-directors",
    siteName: "TGMath",
    type: "website",
  },
};


export const dynamic = "force-dynamic";

async function getBoardMembers(): Promise<BoardMember[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return defaultBoardMembers;

  const { data, error } = await supabase
    .from("board_members")
    .select("*")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) {
    return defaultBoardMembers;
  }

  return data.map((row) => ({
    id: row.id,
    name: row.name,
    designation: row.designation,
    affiliation: row.affiliation,
    category: row.category,
    bio: row.bio,
    photo: row.photo_url || "/placeholder-user.jpg",
    logo: row.logo_url || undefined,
    displayOrder: row.display_order ?? 0,
  }));
}

export default async function BoardOfDirectorsPage() {
  const boardMembers = await getBoardMembers();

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
        lead={
          <>
            TG MATH AI Centre of Excellence is governed by a distinguished Board representing the
            Government of Telangana, the Department of Science and Technology (GoI), academia, and
            the innovation ecosystem.
            <span className="block mt-4 font-mono text-sm lg:text-base font-semibold tracking-wider uppercase text-foreground">
              Constituted in accordance with the Government of Telangana&apos;s G.O.Rt.No.275.
            </span>
          </>
        }
      />

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-16">
          <SectionLabel>Board members</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Stewarding Telangana&apos;s AI ecosystem.
          </h2>
        </div>

        <div className="grid gap-px bg-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {boardMembers.map((member) => (
            <article
              key={member.name}
              className="bg-background p-8 lg:p-10 group flex flex-col"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-foreground/[0.03] border border-foreground/10 mb-6 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.photo}
                  alt={`${member.name} - ${member.designation}, TG MATH Board of Directors`}
                  className="w-full h-full object-cover object-top transition-all duration-500"
                />
                <span className="absolute top-3 left-3 font-mono text-[10px] tracking-widest uppercase bg-background/90 backdrop-blur-sm border border-foreground/15 px-2.5 py-1 text-foreground">
                  {member.category}
                </span>
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl leading-snug">{member.name}</h3>
                  <p className="text-sm font-medium text-foreground/80 mt-1">
                    {member.designation}
                  </p>
                </div>
                {member.logo && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={member.logo}
                    alt={`${member.name} organization logo`}
                    className="h-8 w-auto max-w-[80px] object-contain shrink-0"
                  />
                )}
              </div>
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
