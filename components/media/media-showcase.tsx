"use client";

import { useState } from "react";
import { ArrowUpRight, Newspaper, Calendar, X } from "lucide-react";

export type MediaCategory =
  | "All"
  | "Press Coverage"
  | "Newspaper Articles"
  | "Media Mentions"
  | "News Publications";

export type MediaItem = {
  id: string;
  title: string;
  publication: string;
  category: Exclude<MediaCategory, "All">;
  date: string;
  summary: string;
  excerpt: string;
  image?: string;
  url: string;
};

const categories: MediaCategory[] = [
  "All",
  "Press Coverage",
  "Newspaper Articles",
  "Media Mentions",
  "News Publications",
];

const mediaItems: MediaItem[] = [
  {
    id: "siasat-ai-saksham-launch",
    title: "Telangana launches 'AI Saksham' to train govt employees in AI",
    publication: "The Siasat Daily",
    category: "Newspaper Articles",
    date: "28 Oct 2026",
    summary:
      "Telangana Deputy Chief Minister Mallu Bhatti Vikramarka launched the AI Saksham capacity-building initiative, run by TG MATH with support from the Planning Department, to train state government employees in responsible AI adoption.",
    excerpt:
      "Inaugurated at MCR HRD Institute in Hyderabad, AI Saksham equips government staff with practical AI skills for drafting reports, analyzing data, tracking public expenditure, and accelerating citizen grievance resolution while upholding strict data security guardrails.",
    image: "/ai-saksham.jpeg",
    url: "https://www.siasat.com/telangana-launches-ai-saksham-to-train-govt-employees-in-ai-3566251/",
  },
  {
    id: "math-roadshow-ai-healthcare",
    title: "AI Will Not Replace People in Healthcare — Making Healthcare AI Work in the Real World",
    publication: "TG MATH · LinkedIn",
    category: "Media Mentions",
    date: "2026",
    summary:
      "At the MATH Roadshow in collaboration with HyderabadMavericks and Global HealthX, leaders explored the diagnostics gap, clinical decision-making, mental health access, and drug discovery.",
    excerpt:
      "Healthcare professionals who know how to work with AI will help define the future of healthcare. CognitiveBotics (Udaya Dintyala) and Healix Engage (Varun Mallapragada) presented practical innovations, alongside panellists Kinjal Saxena, Sarvesh Singh, Dr Sonali Chaturvedi, and Amol Kodag, moderated by Pooja Vidyashankar.",
    image: "/healthcare.jpeg",
    url: "https://lnkd.in/gq-hi3TM",
  },
  {
    id: "the-hindu-global-ai-summit",
    title: "Hyderabad to host Global AI Summit; MATH Centre of Excellence highlighted",
    publication: "The Hindu",
    category: "Newspaper Articles",
    date: "08 Mar 2024",
    summary:
      "Coverage of Telangana's AI ecosystem roadmap and the inauguration of the Machine Learning & AI Technology Hub (MATH) at T-Hub.",
    excerpt:
      "The initiative brings together government, academia including IIIT Hyderabad and IIT Hyderabad, and startups to build cross-domain AI solutions and strengthen Telangana's AI infrastructure.",
    image: "/global-ai-summit.jpg",
    url: "https://www.thehindu.com/news/cities/Hyderabad/hyderabad-to-host-global-ai-summit-in-july/article67925643.ece",
  },
  {
    id: "telangana-today-mathack-2",
    title: "MATH, DST & T-Hub announce MATHack 2.0 in Hyderabad",
    publication: "Telangana Today",
    category: "Press Coverage",
    date: "2024",
    summary:
      "MATH, in partnership with DST and T-Hub, announced MATHack 2.0—a 36-hour AI-focused hackathon bringing builders together ahead of the Global AI Innovation Summit.",
    excerpt:
      "Participants built generative AI and machine learning prototypes addressing real-world public-sector and industry problem statements.",
    image: "/events/conference-panel.jpg",
    url: "https://telanganatoday.com/math-dst-t-hub-announces-mathack-2-0-in-hyderabad",
  },
  {
    id: "telangana-today-splink-pro",
    title: "MATH at T-Hub launches Splink Pro, India's first AI-led wellbeing platform",
    publication: "Telangana Today",
    category: "News Publications",
    date: "2024",
    summary:
      "MATH hosted the launch of Splink Pro, an AI-driven human performance and wellbeing platform combining cognition, nutrition, and movement insights.",
    excerpt:
      "The platform delivers personalized assessments targeting learning, focus, and fitness, showcasing applied AI innovation emerging from the MATH ecosystem.",
    image: "/events/awards-backdrop.jpg",
    url: "https://telanganatoday.com/math-at-t-hub-launches-splink-pro-indias-first-ai-led-wellbeing-platform",
  },
  {
    id: "nie-worlds-largest-hackathon",
    title: "World's largest hackathon in Hyderabad's T-Hub: Over 2,000 take part",
    publication: "The New Indian Express",
    category: "Press Coverage",
    date: "07 Sep 2024",
    summary:
      "Over 2,000 AI engineers, students, and startup builders participated in the mega AI hackathon hosted at T-Hub as part of the Global AI Summit initiatives.",
    excerpt:
      "The event challenged teams to design and deploy scalable AI/ML applications across healthcare, urban mobility, and civic governance.",
    image: "/mathhack.avif",
    url: "https://www.newindianexpress.com/cities/hyderabad/2024/Sep/07/worlds-largest-hackathon-in-hyderabads-t-hub-over-2000-take-part",
  },
];

export function MediaShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<MediaCategory>("All");
  const [activeArticle, setActiveArticle] = useState<MediaItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? mediaItems
      : mediaItems.filter((item) => item.category === selectedCategory);

  return (
    <>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm transition-colors border ${
                active
                  ? "bg-foreground text-background border-foreground"
                  : "bg-background text-muted-foreground border-foreground/15 hover:text-foreground hover:border-foreground/30"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Media Grid */}
      <div className="grid gap-px bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="bg-background p-8 lg:p-10 flex flex-col group hover:bg-foreground/[0.02] transition-colors"
          >
            <div className="aspect-[16/9] bg-foreground/[0.03] border border-foreground/10 mb-6 overflow-hidden flex items-center justify-center relative">
              {item.image ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              ) : (
                <Newspaper className="w-8 h-8 text-muted-foreground/50" />
              )}
              <span className="absolute top-3 left-3 font-mono text-[10px] tracking-widest uppercase bg-background/90 backdrop-blur-sm border border-foreground/15 px-2.5 py-1">
                {item.category}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 text-xs font-mono text-muted-foreground mb-3">
              <span className="text-foreground/80 font-medium">{item.publication}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {item.date}
              </span>
            </div>

            <h3 className="font-display text-2xl leading-snug mb-3">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed flex-1">
              {item.summary}
            </p>

            <button
              type="button"
              onClick={() => setActiveArticle(item)}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-left group-hover:gap-3 transition-all"
            >
              Read coverage
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </article>
        ))}
      </div>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="media-modal-title"
        >
          <div className="bg-background border border-foreground/15 max-w-2xl w-full p-8 lg:p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close article preview"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-[10px] tracking-widest uppercase bg-foreground text-background px-2.5 py-1">
                {activeArticle.category}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {activeArticle.publication} · {activeArticle.date}
              </span>
            </div>

            <h2 id="media-modal-title" className="font-display text-3xl lg:text-4xl leading-tight mb-6">
              {activeArticle.title}
            </h2>

            {activeArticle.image && (
              <div className="aspect-[16/9] overflow-hidden border border-foreground/10 mb-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className="text-foreground/90 leading-relaxed mb-4">
              {activeArticle.summary}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {activeArticle.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-foreground/10">
              <span className="font-mono text-xs text-muted-foreground">
                Featured in {activeArticle.publication}
              </span>
              <div className="flex items-center gap-3">
                {activeArticle.url.startsWith("http") && (
                  <a
                    href={activeArticle.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors"
                  >
                    Read full article
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-5 py-2.5 rounded-full border border-foreground/20 text-sm font-medium hover:bg-foreground/5 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
