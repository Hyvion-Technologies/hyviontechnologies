"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "unconfigured" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.delivered) {
        setStatus("sent");
        setFeedback(data.message || "Subscribed successfully.");
        setEmail("");
      } else if (data.configured === false) {
        setStatus("unconfigured");
        setFeedback(
          data.message ||
            "Newsletter integration is ready for configuration. Add CONTACT_WEBHOOK_URL in .env.local to activate live subscriptions."
        );
      } else {
        setStatus("error");
        setFeedback(data.message || "Please enter a valid email address.");
      }
    } catch {
      setStatus("error");
      setFeedback("Unable to reach the subscription endpoint right now.");
    }
  }

  return (
    <footer className="relative overflow-hidden bg-[#06162D] text-white border-t border-[#8EDBFF]/15">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[42rem] -translate-x-1/2 rounded-full bg-[#168BFF]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Row: Newsletter Bar */}
        <div className="mb-14 grid gap-6 rounded-3xl border border-[#8EDBFF]/20 bg-[#0B2242]/65 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">
              Insights &amp; Updates
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Stay Ahead With Digital Engineering Insights
            </h2>
            <p className="mt-1.5 text-sm text-[#8EDBFF]/80">
              Practical articles on web architecture, Shopify &amp; WordPress optimization, and organic growth.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your business email"
                className="flex-1 rounded-full border border-[#8EDBFF]/25 bg-[#06162D]/90 px-5 py-3 text-sm text-white placeholder:text-[#8EDBFF]/50 focus:border-[#00D9FF] focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] px-6 py-3 text-sm font-semibold text-[#06162D] transition hover:brightness-105 disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Subscribe"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {feedback && (
              <p
                role="status"
                className="mt-3 flex items-start gap-2 text-xs text-[#8EDBFF]"
              >
                {status === "sent" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                ) : (
                  <Info className="h-4 w-4 shrink-0 text-[#8EDBFF] mt-0.5" />
                )}
                <span>{feedback}</span>
              </p>
            )}
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-[#8EDBFF]/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" aria-label="Hyvion Technologies Home">
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00D9FF]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#8EDBFF]/80 max-w-sm">
              Hyvion Technologies builds modern websites, e-commerce platforms, Shopify &amp; WordPress experiences, and growth-focused digital solutions tailored to forward-thinking businesses.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {SITE_CONFIG.social.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#8EDBFF]/20 bg-[#0B2242]/70 px-3.5 py-1.5 text-xs font-medium text-[#8EDBFF] transition hover:border-[#00D9FF] hover:text-white"
                >
                  {soc.name}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#8EDBFF]/80">
              {SITE_CONFIG.navigation.map((nav) => (
                <li key={nav.href}>
                  <Link href={nav.href} className="hover:text-[#00D9FF] transition-colors">
                    {nav.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#8EDBFF]/80">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#00D9FF] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#8EDBFF]/80">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.emailPlaceholder}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.emailPlaceholder}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                <span>{SITE_CONFIG.contact.phonePlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                <span>{SITE_CONFIG.contact.locationPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8EDBFF]/70">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#00D9FF] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#00D9FF] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
