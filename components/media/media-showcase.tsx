"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Newspaper, Calendar, X } from "lucide-react";
import {
  defaultMediaItems,
  type MediaCategory,
  type MediaItem,
} from "@/lib/default-data";

export type { MediaCategory, MediaItem };

const categories: MediaCategory[] = [
  "All",
  "Press Coverage",
  "Newspaper Articles",
  "Media Mentions",
  "News Publications",
];

export function MediaShowcase() {
  const [items, setItems] = useState<MediaItem[]>(defaultMediaItems);
  const [selectedCategory, setSelectedCategory] = useState<MediaCategory>("All");
  const [activeArticle, setActiveArticle] = useState<MediaItem | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadNews() {
      try {
        const res = await fetch("/api/news");
        if (res.ok) {
          const data = (await res.json()) as {
            source?: string;
            articles?: MediaItem[];
          };
          if (!cancelled && data.source === "supabase" && Array.isArray(data.articles) && data.articles.length > 0) {
            setItems(data.articles);
          }
        }
      } catch {
        // Keep default fallback items
      }
    }
    void loadNews();
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered =
    selectedCategory === "All"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <>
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
