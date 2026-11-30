import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  PrimaryLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "FAQs — MATH at T-Hub",
  description:
    "Frequently asked questions about the MATH Centre of Excellence, programs, resources, and how to engage.",
};

const faqs = [
  {
    q: "What is an AI/ML startup incubator, and how can it help my startup?",
    a: "We provide resources such as mentorship, help raising capital, office space, community and network, corporate partnerships, technical resources, and access to industry experts.",
  },
  {
    q: "What is the MATH Centre of Excellence (CoE)?",
    a: "MATH (Machine Learning & Artificial Intelligence Technology Hub) CoE fosters expertise, collaboration, and innovation in AI and ML. It serves as a focal point for knowledge sharing, research, and development.",
  },
  {
    q: "Why should my startup consider joining MATH CoE?",
    a: "We provide startups with expertise access, resource availability, infrastructure, and collaboration opportunities—accelerating their growth and development.",
  },
  {
    q: "What resources and support does MATH CoE offer to startups?",
    a: "Alongside infrastructure and mentorship, we offer cohort and accelerator programs along with workshops.",
  },
  {
    q: "How do startups benefit from collaboration within MATH CoE?",
    a: "Startups have the opportunity to utilize the infrastructure, including the computing lab and data lake.",
  },
  {
    q: "Which startups are eligible, and is there a cost to join?",
    a: "We welcome startups working on AI/ML applications across various industries. Generally, startups with a promising AI/ML focus, innovative ideas, and potential for growth are encouraged to apply. There is a modest fee for co-working space, and program costs vary depending on the program you choose.",
  },
  {
    q: "What mentorship and guidance can startups expect?",
    a: "Startups gain access to experienced mentors, advisors, and industry experts. Mentorship may cover technical guidance, business strategy, fundraising, and other aspects crucial to startup success.",
  },
  {
    q: "Does MATH provide funding opportunities?",
    a: "We provide access to a network of investors and help startups gain insight into the fundraising process and the variety of financing options available.",
  },
  {
    q: "How does MATH support intellectual property and patenting?",
    a: "MATH guides startups toward protecting their innovations, with access to expert advice on IP and patenting as part of the broader support ecosystem.",
  },
  {
    q: "How can I engage with MATH virtually?",
    a: "Through remote access to facilities, virtual collaboration platforms, remote mentorship, online workshops and training, virtual networking events, cloud-based infrastructure, online community forums, virtual demo days and pitch sessions, and virtual incubation programs.",
  },
];

export default function FaqsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="FAQs"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "FAQs", href: "/faqs" },
        ]}
        title={<>Questions, answered.</>}
        lead="Common questions about the MATH Centre of Excellence, our programs, and how to get involved."
      />

      <PageSection>
        <div className="grid gap-px bg-foreground/10">
          {faqs.map((f, idx) => (
            <div key={f.q} className="bg-background p-8 lg:p-10 flex flex-col md:flex-row gap-6">
              <span className="font-mono text-xs text-muted-foreground md:w-16 shrink-0 md:pt-1.5">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div className="max-w-3xl">
                <h2 className="font-display text-xl lg:text-2xl mb-3">{f.q}</h2>
                <p className="text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection className="border-b-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight max-w-xl">
            Still have questions?
          </h2>
          <PrimaryLink href="/#contact">Contact the MATH team</PrimaryLink>
        </div>
      </PageSection>
    </PageShell>
  );
}
