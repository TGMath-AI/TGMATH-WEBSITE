import type { Metadata } from "next";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Team — MATH at T-Hub",
  description: "Meet the team driving the growth of T-Hub's innovation ecosystem.",
};

const team = [
  { name: "Pooja Vidyashankar", role: "CEO" },
  { name: "Anirudh Reddy", role: "Head of Operations" },
  { name: "Suresh Kumara Subramaniam", role: "Head of Technology" },
  { name: "Roopa Yeddula", role: "Program Manager" },
  { name: "Sai Chandra", role: "Technical Associate" },
  { name: "Pratyush Mishra", role: "Business Associate" },
];

export default function TeamPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Team"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
          { name: "Team", href: "/team" },
        ]}
        title={
          <>
            The people driving
            <br />
            the ecosystem.
          </>
        }
        lead="Meet the team driving the growth of T-Hub's innovation ecosystem."
      />

      <PageSection className="border-b-0">
        <div className="grid gap-px bg-foreground/10 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div key={member.name} className="bg-background p-8 lg:p-10 group">
              <div className="w-16 h-16 rounded-full bg-foreground/5 border border-foreground/10 flex items-center justify-center mb-6 group-hover:border-foreground/30 transition-colors">
                <span className="font-display text-2xl">{member.name.charAt(0)}</span>
              </div>
              <h3 className="font-display text-2xl">{member.name}</h3>
              <p className="text-muted-foreground mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
