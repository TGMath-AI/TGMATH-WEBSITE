"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const photos = [
  { src: "/events/stage-keynote.jpg", alt: "Keynote address on stage at a MATH event" },
  { src: "/events/conference-panel.jpg", alt: "Panel discussion in front of a full conference hall" },
  { src: "/events/award-ceremony.jpg", alt: "Award presentation moment at a MATH ceremony" },
  { src: "/events/awards-backdrop.jpg", alt: "Awards stage backdrop at a MATH recognition event" },
];

export function PastEventsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, photos.length - 1));
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
    setActive(clamped);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    let closest = 0;
    let closestDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    });
    setActive(closest);
  };

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((photo) => (
          <div
            key={photo.src}
            className="shrink-0 snap-start w-[75%] sm:w-[45%] lg:w-[23%] aspect-[3/4] overflow-hidden border border-foreground/10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-8">
        <div className="flex items-center gap-2">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                active === i ? "w-6 bg-foreground" : "w-1.5 bg-foreground/20"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollToIndex(active - 1)}
            aria-label="Previous photo"
            className="w-9 h-9 flex items-center justify-center border border-foreground/15 rounded-full hover:border-foreground/40 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollToIndex(active + 1)}
            aria-label="Next photo"
            className="w-9 h-9 flex items-center justify-center border border-foreground/15 rounded-full hover:border-foreground/40 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
