"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { DepartmentBanner } from "@/components/landing/department-banner";
import { navGroups, navTabs } from "@/components/landing/nav-data";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 transition-all duration-500 ${
        isScrolled 
          ? "top-4 left-4 right-4" 
          : "top-0 left-0 right-0"
      }`}
    >
      <div
        className={`overflow-hidden transition-all duration-500 ${
          isScrolled || isMobileMenuOpen ? "max-h-0 opacity-0" : "max-h-16 sm:max-h-20 lg:max-h-24 opacity-100"
        }`}
      >
        <DepartmentBanner />
      </div>

      <nav
        className={`mx-auto transition-all duration-500 ${
          isScrolled || isMobileMenuOpen
            ? "bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-2xl shadow-lg max-w-[1200px]"
            : "bg-transparent max-w-[1400px]"
        }`}
      >
        <div 
          className={`flex items-center justify-between transition-all duration-500 px-6 lg:px-8 ${
            isScrolled ? "h-14" : "h-20"
          }`}
        >
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/tg-math-blue.png"
              alt="TG MATH"
              className={`w-auto transition-all duration-500 ${isScrolled ? "h-6" : "h-8"}`}
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navGroups.map((group) => (
              <div
                key={group.title}
                className="relative"
                onMouseEnter={() => setOpenGroup(group.title)}
                onMouseLeave={() => setOpenGroup(null)}
              >
                <a
                  href={group.href}
                  className="flex items-center gap-1 text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 relative group py-2"
                >
                  {group.title}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      openGroup === group.title ? "rotate-180" : ""
                    }`}
                  />
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full" />
                </a>

                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 ${
                    openGroup === group.title
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="min-w-[200px] rounded-xl border border-foreground/10 bg-background/95 backdrop-blur-xl shadow-lg p-2">
                    {group.links.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        className="block rounded-lg px-3 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-foreground/5 transition-colors duration-200 whitespace-nowrap"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {navTabs.map((tab) => (
              <a
                key={tab.name}
                href={tab.href}
                className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 relative group py-2 whitespace-nowrap"
              >
                {tab.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="/#contact" className={`text-foreground/70 hover:text-foreground transition-all duration-500 ${isScrolled ? "text-xs" : "text-sm"}`}>
              Contact
            </a>
            <Button
              asChild
              size="sm"
              className={`bg-foreground hover:bg-foreground/90 text-background rounded-full transition-all duration-500 ${isScrolled ? "px-4 h-8 text-xs" : "px-6"}`}
            >
              <a href="/about">Explore MATH</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

      </nav>
      
      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-background z-40 transition-all duration-500 ${
          isMobileMenuOpen 
            ? "opacity-100 pointer-events-auto" 
            : "opacity-0 pointer-events-none"
        }`}
        style={{ top: 0 }}
      >
        <div className="flex flex-col h-full px-8 pt-28 pb-8">
          {/* Navigation Links */}
          <div className="flex-1 flex flex-col justify-center gap-4 overflow-y-auto">
            {navGroups.map((group, i) => (
              <div
                key={group.title}
                className={`transition-all duration-500 ${
                  isMobileMenuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: isMobileMenuOpen ? `${i * 75}ms` : "0ms" }}
              >
                <button
                  onClick={() =>
                    setOpenMobileGroup(
                      openMobileGroup === group.title ? null : group.title
                    )
                  }
                  className="flex items-center gap-3 text-3xl sm:text-4xl font-display text-foreground hover:text-muted-foreground transition-colors"
                >
                  {group.title}
                  <ChevronDown
                    className={`w-6 h-6 transition-transform duration-300 ${
                      openMobileGroup === group.title ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openMobileGroup === group.title ? "max-h-96 mt-3" : "max-h-0"
                  }`}
                >
                  <div className="flex flex-col gap-3 pl-1">
                    {group.links.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-lg text-foreground/70 hover:text-foreground transition-colors"
                      >
                        {link.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            {navTabs.map((tab) => (
              <a
                key={tab.name}
                href={tab.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl sm:text-4xl font-display text-foreground hover:text-muted-foreground transition-colors"
              >
                {tab.name}
              </a>
            ))}
          </div>
          
          {/* Bottom CTAs */}
          <div className={`flex gap-4 pt-8 border-t border-foreground/10 transition-all duration-500 ${
            isMobileMenuOpen 
              ? "opacity-100 translate-y-0" 
              : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: isMobileMenuOpen ? "300ms" : "0ms" }}
          >
            <Button
              asChild
              variant="outline"
              className="flex-1 rounded-full h-14 text-base"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <a href="/#contact">Contact</a>
            </Button>
            <Button
              asChild
              className="flex-1 bg-foreground text-background rounded-full h-14 text-base"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <a href="/about">Explore MATH</a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
