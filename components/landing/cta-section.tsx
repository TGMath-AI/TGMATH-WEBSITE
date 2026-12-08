"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { AnimatedTetrahedron } from "./animated-tetrahedron";

export function CtaSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isContactOpen, setIsContactOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#contact") {
        setSubmitted(false);
        setErrorMsg(null);
        setIsContactOpen(true);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || isSending) return;

    setIsSending(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          topic,
          message: message.trim(),
        }),
      });

      const result = (await res.json().catch(() => ({}))) as {
        error?: string;
        emailSent?: boolean;
        emailError?: string | null;
      };

      if (!res.ok) {
        throw new Error(result.error || "Unable to send your enquiry right now.");
      }

      if (result.emailSent === false && result.emailError) {
        throw new Error(`Enquiry saved, but email failed: ${result.emailError}`);
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setOrganization("");
      setMessage("");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to submit enquiry.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div
          className={`relative border border-foreground transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          onMouseMove={handleMouseMove}
        >
          {/* Spotlight effect */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(0,0,0,0.15), transparent 40%)`,
            }}
          />

          <div className="relative z-10 px-8 lg:px-16 py-16 lg:py-24">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
              {/* Left content */}
              <div className="flex-1">
                <h2 className="text-4xl lg:text-7xl font-display tracking-tight mb-8 leading-[0.95]">
                  Ready to build
                  <br />
                  the future of AI?
                </h2>

                <p className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-xl">
                  We foster world-class innovation and ambitious entrepreneurs building
                  scalable, sustainable, AI-first enterprises. Join the MATH ecosystem.
                </p>

                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMsg(null);
                      setIsContactOpen(true);
                    }}
                    className="bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base rounded-full group"
                  >
                    Contact Us
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-14 px-8 text-base rounded-full border-foreground/20 hover:bg-foreground/5"
                  >
                    <a href="/co-working#apply">Apply Now</a>
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground mt-8 font-mono">
                  Reachus@tgmath.org · T-Hub, Hyderabad
                </p>
              </div>

              {/* Right animation */}
              <div className="hidden lg:flex items-center justify-center w-[500px] h-[500px] -mr-16">
                <AnimatedTetrahedron />
              </div>
            </div>
          </div>

          {/* Decorative corner */}
          <div className="absolute top-0 right-0 w-32 h-32 border-b border-l border-foreground/10" />
          <div className="absolute bottom-0 left-0 w-32 h-32 border-t border-r border-foreground/10" />
        </div>
      </div>

      {/* Contact Us Modal */}
      {isContactOpen && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <div className="bg-background border border-foreground/15 max-w-lg w-full p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setIsContactOpen(false)}
              className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close contact form"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">
              Get in touch
            </span>
            <h3 id="contact-modal-title" className="font-display text-3xl mt-1 mb-6">
              Contact TG MATH
            </h3>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 mx-auto text-green-600" />
                <h4 className="font-display text-2xl">Enquiry received</h4>
                <p className="text-sm text-muted-foreground">
                  Thank you for reaching out. Our team will review your message and respond
                  shortly.
                </p>
                <Button
                  type="button"
                  onClick={() => setIsContactOpen(false)}
                  className="rounded-full px-6"
                >
                  Done
                </Button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="border border-red-500/30 bg-red-500/5 px-4 py-2.5 text-xs text-red-600 dark:text-red-400">
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Organization</label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Startup / Company"
                      className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Topic</label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                    >
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Startup Incubation">Startup Incubation</option>
                      <option value="Partnerships & Corporate">Partnerships &amp; Corporate</option>
                      <option value="Procurement & Tenders">Procurement &amp; Tenders</option>
                      <option value="Media & Press">Media &amp; Press</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can TG MATH help you?"
                    className="w-full bg-background border border-foreground/20 px-4 py-2.5 text-sm focus:outline-none focus:border-foreground"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsContactOpen(false)}
                    className="px-5 py-2.5 rounded-full border border-foreground/20 text-sm hover:bg-foreground/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSending}
                    className="bg-foreground text-background px-6 py-2.5 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors disabled:opacity-50"
                  >
                    {isSending ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
