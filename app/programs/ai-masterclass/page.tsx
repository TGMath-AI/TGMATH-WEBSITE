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
  title: {
    absolute: "AI Masterclass in Telangana | Practical AI Training | TGMath",
  },
  description:
    "Explore TGMath AI Masterclasses for startup founders, entrepreneurs, business leaders and MSMEs. Learn practical AI applications, business automation, AI agents and strategies through expert-led sessions.",
  alternates: {
    canonical: "/programs/ai-masterclass",
  },
  openGraph: {
    title: "AI Masterclass | Practical AI Training for Businesses | TGMath",
    description:
      "Learn how to apply artificial intelligence to business growth, automation and customer engagement through practical AI Masterclasses from TGMath.",
    url: "https://tgmath.org/programs/ai-masterclass",
    siteName: "TGMath",
    type: "website",
  },
};

const sessions = [
  {
    n: "01",
    status: "Completed",
    title: "AI Playbook for Small Business Owners",
    summary:
      "The practical AI playbook for small-business owners—AI-driven go-to-market strategy for non-tech businesses, with hands-on exercises.",
    speakers: [
      "Lakshmi Narasimha Moorthy — Co-Founder & CEO, nicheBrains (INSEAD)",
      "Kiran Babu — Founder & CEO, Rava.ai (Ex-Google)",
    ],
  },
  {
    n: "02",
    status: "Register Now",
    title: "AI-Driven Business Growth: Leveraging AI as a Revenue Driver",
    summary:
      "Transform customer experience from an expense into a revenue engine—capturing leads 24/7, qualifying prospects, and closing deals with conversational AI.",
    speakers: ["Gopi Krishna Lakkepuram — Founder & CEO, Hyperleap AI (Ex-Microsoft)"],
  },
  {
    n: "03",
    status: "Completed",
    title: "From Ideas to Agents: How to Build Your First AI Agent",
    summary:
      "Demystifying agentic AI—cognition, autonomy, memory, and tool use—plus a hands-on look at building agents without code.",
    speakers: ["Pratap Behera — Founder & CEO, Nagent.ai"],
  },
  {
    n: "04",
    status: "Register Now",
    title: "How MSMEs Can Use AI to Simplify Finance, Improve Cash Flow & Make Better Decisions",
    summary:
      "Why AI adoption is essential for MSMEs—what an AI Finance Co-Pilot is, and how it supports day-to-day finance operations without technical expertise.",
    speakers: ["Sandeep Kunkunuru — Co-Founder & CTO, Profintech Technologies"],
  },
];

const faqs = [
  {
    q: "What are the AI Masterclasses about?",
    a: "They help startup founders, entrepreneurs, and SME owners turn AI from a buzzword into a business growth tool—through hands-on workshops, real-world examples, and easy-to-use AI tools across marketing, operations, and customer engagement.",
  },
  {
    q: "Who should attend?",
    a: "Startup founders, entrepreneurs, and SME owners who want to apply AI practically in their business—whether you're technical or not.",
  },
  {
    q: "Do I need prior AI knowledge to participate?",
    a: "Not at all. All sessions are designed for non-technical participants, using practical examples and user-friendly AI tools you can start applying immediately.",
  },
  {
    q: "What will I gain?",
    a: "Hands-on strategies to automate tasks, AI-powered techniques for marketing and workflows, and a customized roadmap to implement AI in your business from day one.",
  },
  {
    q: "Is there a participation fee?",
    a: "No. The AI Masterclasses are completely free for all registered participants.",
  },
  {
    q: "How do I register?",
    a: "Click the registration link to secure your spot. Seats are limited, so early registration is recommended.",
  },
];

export default function AiMasterclassPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="AI Masterclass · Learning"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Programs", href: "/programs" },
          { name: "AI Masterclass", href: "/programs/ai-masterclass" },
        ]}
        title={
          <>
            Make AI work
            <br />
            for your business.
          </>
        }
        lead="The AI Masterclasses are designed for startup founders, business leaders, and SMEs who want to put AI to work. No jargon, no theory—just simple, practical ways to grow faster, work smarter, and stay competitive. Free for all registered participants."
        actions={
          <>
            <PrimaryLink href="/#contact">Register now</PrimaryLink>
            <OutlineLink href="/events">See all events</OutlineLink>
          </>
        }
      />

      <PageSection>
        <div className="max-w-2xl mb-16">
          <SectionLabel>The sessions</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Real speakers. Real playbooks.
          </h2>
        </div>
        <div className="grid gap-px bg-foreground/10 md:grid-cols-2">
          {sessions.map((s) => (
            <div key={s.n} className="bg-background p-8 lg:p-10 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-muted-foreground">{s.n}</span>
                <span
                  className={`font-mono text-[10px] tracking-widest uppercase px-2 py-1 ${
                    s.status === "Register Now"
                      ? "bg-foreground text-background"
                      : "border border-foreground/20 text-muted-foreground"
                  }`}
                >
                  {s.status}
                </span>
              </div>
              <h3 className="font-display text-2xl leading-snug mb-4">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 flex-1">{s.summary}</p>
              <ul className="space-y-1 border-t border-foreground/10 pt-5">
                {s.speakers.map((sp) => (
                  <li key={sp} className="text-sm text-muted-foreground">
                    {sp}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-16">
          <SectionLabel>Frequently asked questions</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">Good to know.</h2>
        </div>
        <div className="grid gap-px bg-foreground/10 md:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q} className="bg-background p-8">
              <h3 className="font-display text-xl mb-3">{f.q}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
