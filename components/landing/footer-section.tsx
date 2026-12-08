"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatedWave } from "./animated-wave";
import { navGroups } from "./nav-data";

const socialLinks = [
  { name: "LinkedIn", href: "#" },
  { name: "X", href: "#" },
  { name: "Email", href: "mailto:Reachus@tgmath.org" },
];

export function FooterSection() {
  return (
    <footer className="relative border-t border-foreground/10">
      {/* Animated wave background */}
      <div className="absolute inset-0 h-64 opacity-20 pointer-events-none overflow-hidden">
        <AnimatedWave />
      </div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="col-span-2">
              <a href="/" className="inline-flex items-center gap-2 mb-6">
                <span className="text-2xl font-display">MATH</span>
                <span className="text-xs text-muted-foreground font-mono">CoE</span>
              </a>

              <p className="text-muted-foreground leading-relaxed mb-6 max-w-xs">
                TG MATH AI Centre of Excellence is a not-for-profit company incorporated
                under Section 8 of the Companies Act, 2013, established by the Government
                of Telangana under the Planning Department, supported by DST, GoI (NIDHI
                initiative).
              </p>

              <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-xs">
                T-Hub, 7th Floor, Plot No. 1/C, Sy No. 83/1, Raidurgam, Knowledge City,
                Serilingampally, Hyderabad, Telangana 500081, India.
                <br />
                <a href="mailto:Reachus@tgmath.org" className="hover:text-foreground transition-colors">
                  Reachus@tgmath.org
                </a>
              </p>

              {/* Social Links */}
              <div className="flex gap-6">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {navGroups.map(({ title, links }) => (
              <div key={title}>
                <h3 className="text-sm font-medium mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            @2026 TGMATH All rights reserved
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Hyderabad, India
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
