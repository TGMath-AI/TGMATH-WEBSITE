"use client";

const partners = [
  { name: "Google", logo: "/partners/google.png" },
  { name: "AWS", logo: "/partners/aws.png" },
  { name: "USM", logo: "/partners/usm.png" },
  { name: "Microsoft Azure", logo: "/partners/microsoft-azure.png" },
  { name: "Patil Group of Companies", logo: "/partners/patil-group.png" },
  { name: "Pi", logo: "/partners/pi.png" },
];

// Repeated enough times that one strip comfortably spans any viewport,
// so the marquee flows continuously instead of showing a visible seam.
const partnersStrip = [...partners, ...partners, ...partners, ...partners];

export function PartnersSection() {
  return (
    <section className="relative py-24 lg:py-32 border-t border-foreground/10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Partners
            <span className="w-8 h-px bg-foreground/30" />
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
            Meet our partners.
          </h2>
        </div>
      </div>

      {/* Full-width logo marquee */}
      <div className="w-full">
        <div className="flex gap-10 lg:gap-16 marquee">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex items-center gap-14 lg:gap-20 shrink-0">
              {partnersStrip.map((partner, i) => (
                <div
                  key={`${setIdx}-${i}`}
                  className="shrink-0 h-16 lg:h-20 flex items-center justify-center"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-full w-auto object-contain drop-shadow-lg opacity-90 hover:opacity-100 hover:drop-shadow-2xl hover:scale-105 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
