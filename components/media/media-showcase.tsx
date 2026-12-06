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
    id: "the-hindu-tg-math-launch",
    title: "Telangana & DST Inaugurate TG MATH AI Centre of Excellence at T-Hub",
    publication: "The Hindu",
    category: "Newspaper Articles",
    date: "14 Mar 2025",
    summary:
      "The Government of Telangana and the Department of Science and Technology (GoI) launched TG MATH at T-Hub to accelerate AI/ML startups and deep-tech talent across India.",
    excerpt:
      "Backed by the Planning Department, Government of Telangana, and DST under the NIDHI programme, TG MATH AI Centre of Excellence provides high-performance GPU compute, curated data lakes, and enterprise market access for early-stage AI founders.",
    image: "/events/stage-keynote.jpg",
    url: "#article",
  },
  {
    id: "economic-times-nuage-cohort",
    title: "TG MATH Announces New Cohort Under MATH Nuage Acceleration Programme",
    publication: "The Economic Times",
    category: "Press Coverage",
    date: "22 Aug 2025",
    summary:
      "Over 25 AI-first startups selected for cloud credits, mentorship, and investor readiness through TG MATH's flagship acceleration track.",
    excerpt:
      "Selected startups receive access to over $2M+ in partner cloud infrastructure, domain mentorship from industry practitioners, and direct introductions to institutional venture funds.",
    image: "/events/conference-panel.jpg",
    url: "#article",
  },
  {
    id: "yourstory-ai-ecosystem-hyderabad",
    title: "How TG MATH Is Turning Hyderabad Into India's Applied AI Launchpad",
    publication: "YourStory",
    category: "News Publications",
    date: "10 Nov 2025",
    summary:
      "An inside look at how TG MATH's CaseLab, AI Career Finder, and Data Lake initiatives are bridging research and commercial AI deployment.",
    excerpt:
      "From healthcare diagnostics to mobility and agri-tech, startups incubated at TG MATH are deploying production AI models built on sovereign compute and curated public datasets.",
    image: "/events/awards-backdrop.jpg",
    url: "#article",
  },
  {
    id: "telangana-today-ai-healthcare",
    title: "AI Healthcare Summit 2025 Spotlights Clinical AI Startups at TG MATH",
    publication: "Telangana Today",
    category: "Newspaper Articles",
    date: "19 Jan 2026",
    summary:
      "Founders, hospital networks, and policymakers convened at T-Hub to chart responsible clinical AI adoption across Telangana.",
    excerpt:
      "The summit featured live demonstrations of diagnostic imaging, triage automation, and multilingual patient engagement tools developed by TG MATH cohort startups.",
    image: "/events/award-ceremony.jpg",
    url: "#article",
  },
  {
    id: "inc42-gpu-compute-access",
    title: "Addressing the GPU Bottleneck: TG MATH Expands Compute Access for Startups",
    publication: "Inc42",
    category: "Media Mentions",
    date: "04 Apr 2026",
    summary:
      "TG MATH partners with hyperscalers and domestic data-centre providers to subsidise GPU training clusters for seed-stage AI teams.",
    excerpt:
      "By pooling compute grants from AWS, Google Cloud, Microsoft Azure, and domestic GPU infrastructure partners, TG MATH lowers the capital barrier for foundational and fine-tuned model builders.",
    url: "#article",
  },
  {
    id: "deccan-chronicle-mathack",
    title: "MATHack Brings 400+ AI Engineers Together to Solve Public-Sector Challenges",
    publication: "Deccan Chronicle",
    category: "Press Coverage",
    date: "18 Sep 2026",
    summary:
      "Builders prototyped AI solutions for urban mobility, water management, and citizen grievance redressal during the 48-hour hackathon.",
    excerpt:
      "Winning teams earned direct entry into TG MATH's pre-incubation track along with mentorship from government department leads and cloud credits.",
    url: "#article",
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

            <div className="flex items-center justify-between pt-6 border-t border-foreground/10">
              <span className="font-mono text-xs text-muted-foreground">
                Featured in {activeArticle.publication}
              </span>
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
      )}
    </>
  );
}
