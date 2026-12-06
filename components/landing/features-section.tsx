"use client";

import { useEffect, useRef, useState } from "react";
import {
  AIVisual3D,
  CollabVisual3D,
  DeployVisual3D,
  SecurityVisual3D,
} from "./feature-visuals-3d";

const features = [
  {
    number: "01",
    title: "Innovation Catalyst",
    description: "We help AI/ML startups explore real-world problem statements with research support and advanced technology environments.",
    visual: "ai",
  },
  {
    number: "02",
    title: "Empowering Startups",
    description: "Support product development through mentorship, technical guidance, and access to world-class infrastructure.",
    visual: "collab",
  },
  {
    number: "03",
    title: "Scaling Excellence",
    description: "Enable startups to scale with computing resources, optimized workflows, and support for production-ready AI systems.",
    visual: "deploy",
  },
  {
    number: "04",
    title: "Rapid Commercialization",
    description: "Move innovation toward the market through validation, pilot opportunities, and enterprise connections.",
    visual: "security",
  },
];

function AnimatedVisual({ type }: { type: string }) {
  switch (type) {
    case "deploy":
      return <DeployVisual3D />;
    case "ai":
      return <AIVisual3D />;
    case "collab":
      return <CollabVisual3D />;
    case "security":
      return <SecurityVisual3D />;
    default:
      return <DeployVisual3D />;
  }
}

const visualLabels: Record<string, string> = {
  deploy: "SCALING",
  ai: "AI CORE",
  collab: "COLLABORATION",
  security: "SECURITY",
};

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group relative transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 py-12 lg:py-20 border-b border-foreground/10">
        {/* Number */}
        <div className="shrink-0">
          <span className="font-mono text-sm text-muted-foreground">{feature.number}</span>
        </div>
        
        {/* Content */}
        <div className="flex-1 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-3xl lg:text-4xl font-display mb-4 group-hover:translate-x-2 transition-transform duration-500">
              {feature.title}
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {feature.description}
            </p>
          </div>
          
          {/* Visual */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xs aspect-[5/4] rounded-2xl border border-foreground/10 bg-foreground/[0.02] overflow-hidden group-hover:border-foreground/20 transition-colors duration-500">
              {/* Dot grid backdrop */}
              <div
                className="absolute inset-0 opacity-[0.15]"
                style={{
                  backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              />
              <span className="absolute top-3 left-4 text-[10px] font-mono tracking-widest text-muted-foreground">
                {visualLabels[feature.visual]}
              </span>
              <div className="absolute inset-0 flex items-center justify-center p-6 text-foreground">
                <AnimatedVisual type={feature.visual} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-24 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 lg:mb-24">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Why MATH
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            The cradle of
            <br />
            <span className="text-muted-foreground">AI/ML brilliance.</span>
          </h2>
        </div>

        {/* Features List */}
        <div>
          {features.map((feature, index) => (
            <FeatureCard key={feature.number} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
