"use client";

const partners = [
  { name: "Google", logo: "/partners/google.png" },
  { name: "NVIDIA", logo: "/partners/nvidia.png" },
  { name: "AWS", logo: "/partners/aws.png" },
  { name: "USM", logo: "/partners/usm.png" },
  { name: "TriNet", logo: "/partners/trinet.png" },
  { name: "Microsoft Azure", logo: "/partners/microsoft-azure.png" },
  { name: "PC Solutions", logo: "/partners/pc-solutions.png" },
  { name: "Digital Labs", logo: "/partners/digital-labs.png" },
];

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
        <div className="flex gap-6 marquee">
          {[...Array(2)].map((_, setIdx) => (
            <div key={setIdx} className="flex gap-6 shrink-0">
              {partners.map((partner) => (
                <div
                  key={`${setIdx}-${partner.name}`}
                  className="shrink-0 w-44 h-24 flex items-center justify-center border border-foreground/10 bg-background hover:border-foreground/30 transition-colors duration-300"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-[70%] max-h-[50%] object-contain opacity-80 hover:opacity-100 transition-opacity"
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
