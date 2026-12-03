import type { ReactNode } from "react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { ArrowUpRight } from "lucide-react";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay">
      <Navigation />
      {children}
      <FooterSection />
    </main>
  );
}

type Crumb = { name: string; href: string };

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  actions,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
}) {
  return (
    <section className="relative pt-36 lg:pt-48 pb-16 lg:pb-24 border-b border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {breadcrumbs && (
          <nav className="flex items-center gap-2 mb-8 font-mono text-xs text-muted-foreground">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {i > 0 && <span className="text-foreground/20">/</span>}
                <a href={crumb.href} className="hover:text-foreground transition-colors">
                  {crumb.name}
                </a>
              </span>
            ))}
          </nav>
        )}

        <span className="inline-flex items-center gap-3 font-mono text-xs tracking-widest text-muted-foreground uppercase mb-6">
          <span className="w-8 h-px bg-foreground/30" />
          {eyebrow}
        </span>

        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.95] max-w-4xl">
          {title}
        </h1>

        {lead && (
          <p className="mt-8 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            {lead}
          </p>
        )}

        {actions && <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">{actions}</div>}
      </div>
    </section>
  );
}

export function PageSection({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative py-20 lg:py-28 border-b border-foreground/10 ${className}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">{children}</div>
    </section>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-6">
      {children}
    </span>
  );
}

export function PrimaryLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 h-14 rounded-full text-base font-medium hover:bg-foreground/90 transition-colors group"
    >
      {children}
      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export function OutlineLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 border border-foreground/20 px-8 h-14 rounded-full text-base font-medium hover:bg-foreground/5 hover:border-foreground/40 transition-colors"
    >
      {children}
    </a>
  );
}

export function FeatureGrid({
  items,
  columns = 2,
}: {
  items: { title: string; description: string }[];
  columns?: 2 | 3 | 4;
}) {
  const cols =
    columns === 4
      ? "md:grid-cols-2 lg:grid-cols-4"
      : columns === 3
        ? "md:grid-cols-3"
        : "md:grid-cols-2";
  return (
    <div className={`grid gap-px bg-foreground/10 ${cols}`}>
      {items.map((item, idx) => (
        <div key={item.title} className="bg-background p-8 lg:p-10 group hover:bg-foreground/[0.02] transition-colors">
          <span className="font-mono text-xs text-muted-foreground">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-2xl mt-3 mb-3">{item.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
