"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

const startups = [
  {
    name: "DIBR Tech Private Limited",
    sector: "Deep Tech / Data",
    description:
      "Multi Cloud Data Digital Assistant (Autonomous Agent Analytics) — a deeptech B2B product.",
  },
  {
    name: "Drut Technologies",
    sector: "Cloud / Infrastructure",
    description:
      "Founded in 2018 by a proven cloud development team, Drut Technologies is a growing technology company…",
  },
  {
    name: "Deep Element Information Technologies Private Limited",
    sector: "AI / Search",
    description:
      "Tejas is a vector search engine optimized for cost when the volume of data becomes higher than 100…",
  },
  {
    name: "Ikonz Studios Private Limited",
    sector: "AI / Content",
    description:
      "Effortlessly generate video content for creators, agencies, and brands through a smart Q&A interface…",
  },
  {
    name: "Inception R & D Operations",
    sector: "AI / E-commerce",
    description:
      "They utilize AutoML to analyze e-commerce data and deliver real-time insights and recommendations thro…",
  },
  {
    name: "NRI PelliGola",
    sector: "Consumer / Matrimony",
    description: "AI matchmaker (webapp and mobile app) for Indian arranged marriages.",
  },
  {
    name: "Meeami Technologies",
    sector: "AI / Audio",
    description:
      "Meeami Technologies focuses on improving audio clarity, noise cancellation, personalized voice…",
  },
  {
    name: "Meridian Data Labs",
    sector: "IoT / Cloud",
    description:
      "They specialize in providing IoT data management, cloud migration, and data analytics solutions to enhan…",
  },
  {
    name: "Metabrix Labs",
    sector: "AI / 3D Graphics",
    description:
      "Generating 3D images from a single 2D picture or prompt, with applications in gaming and virtual try-ons…",
  },
];

type Tab = "Startups" | "Advertise";

export function StartupDirectory() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<Tab>("Startups");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return startups;
    return startups.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.sector.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
        <div className="flex items-center gap-1">
          {(["Startups", "Advertise"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                tab === t
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === "Startups" && (
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search startups…"
              className="w-full h-11 pl-11 pr-4 rounded-full border border-foreground/15 bg-background text-sm focus:outline-none focus:border-foreground/40 transition-colors"
            />
          </div>
        )}
      </div>

      {tab === "Startups" ? (
        <>
          <div className="grid gap-px bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((startup) => (
              <div
                key={startup.name}
                className="bg-background p-8 group hover:bg-foreground/[0.02] transition-colors flex flex-col"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-lg bg-foreground/5 border border-foreground/10 flex items-center justify-center shrink-0">
                    <span className="font-display text-lg">{startup.name.charAt(0)}</span>
                  </div>
                  <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                    {startup.sector}
                  </span>
                </div>
                <h2 className="font-display text-xl mb-3">{startup.name}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {startup.description}
                </p>
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-16">
              No startups match &ldquo;{query}&rdquo;.
            </p>
          )}
          <p className="mt-6 text-sm text-muted-foreground">
            Showing {filtered.length} of 100+ startups across the MATH marketplace. Company
            descriptions are editorial summaries, confirmed with each startup before publication.
          </p>
        </>
      ) : (
        <div className="border border-foreground/10 p-10 lg:p-16 text-center">
          <h3 className="font-display text-2xl mb-3">Advertise on the marketplace</h3>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Reach founders, mentors, and investors across the MATH ecosystem. Get in touch to list
            your startup or feature your product in the marketplace.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 h-12 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors mt-8"
          >
            Get in touch
          </a>
        </div>
      )}
    </div>
  );
}
