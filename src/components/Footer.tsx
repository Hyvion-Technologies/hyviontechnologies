"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SocialIcon } from "./BrandIcons";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG, WHATSAPP_URL } from "@/data/site";

export function Footer() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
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
        body: JSON.stringify({ email: email.trim(), website }),
      });
      const data = await res.json();
      if (res.ok && data.delivered) {
        setStatus("sent");
        setFeedback(data.message || "Subscribed successfully.");
        setEmail("");
      } else {
        setStatus("error");
        setFeedback(data.message || "Unable to complete subscription right now.");
      }
    } catch {
      setStatus("error");
      setFeedback("Unable to reach the subscription endpoint right now.");
    }
  }

  return (
    <footer className="bg-[#06162D] text-white border-t border-[#8EDBFF]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Top Row: Newsletter Bar */}
        <div className="mb-14 grid gap-6 rounded-xl border border-[#8EDBFF]/15 bg-[#081C38] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">
              Newsletter
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Get Practical Web &amp; SEO Tips
            </h2>
            <p className="mt-1.5 text-sm text-[#8EDBFF]/85">
              Short notes on website speed, Shopify, WordPress, and search visibility. No spam.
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
                className="flex-1 rounded-lg border border-[#8EDBFF]/25 bg-[#06162D]/90 px-4 py-3 text-sm text-white placeholder:text-[#8EDBFF]/55 focus:border-[#00D9FF] focus:outline-none focus:ring-2 focus:ring-[#00D9FF]/40"
              />
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="footer-newsletter-website">Website</label>
                <input
                  id="footer-newsletter-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#168BFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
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
            <Link
              href="/"
              aria-label="Hyvion Technologies Home"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              <BrandLogo variant="dark" />
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#00D9FF]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#8EDBFF]/85 max-w-sm">
              Web engineering, e-commerce storefronts, and search growth from a remote Lahore team.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {SITE_CONFIG.social.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#8EDBFF]/25 bg-[#0B2242]/75 px-3.5 py-2 text-xs font-medium text-[#8EDBFF] transition hover:border-[#00D9FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
                >
                  <SocialIcon name={soc.name} className="h-3.5 w-3.5" />
                  <span>{soc.name}</span>
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#8EDBFF]/25 bg-[#0B2242]/75 px-3.5 py-2 text-xs font-medium text-[#8EDBFF] transition hover:border-[#00D9FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
              >
                <SocialIcon name="whatsapp" className="h-3.5 w-3.5 text-[#00D9FF]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#8EDBFF]/85">
              {SITE_CONFIG.footerCompanyLinks.map((nav) => (
                <li key={nav.href}>
                  <Link
                    href={nav.href}
                    className="hover:text-[#00D9FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] rounded"
                  >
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
            <ul className="mt-4 space-y-2.5 text-sm text-[#8EDBFF]/85">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#00D9FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] rounded"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#8EDBFF]/85">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#00D9FF] mt-0.5" />
                <span>{SITE_CONFIG.contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8EDBFF]/75">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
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
