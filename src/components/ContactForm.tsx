"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Info, Mail, MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import {
  CONTACT_BUDGET_OPTIONS,
  CONTACT_TIMELINE_OPTIONS,
} from "@/data/pricing";
import { contactInquirySchema } from "@/lib/schemas";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const [budget, setBudget] = useState<string>(CONTACT_BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState<string>(CONTACT_TIMELINE_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot spam field
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "sent" | "unconfigured" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  function validateClient() {
    const parsed = contactInquirySchema.safeParse({
      fullName,
      email,
      phone,
      service,
      budget,
      timeline,
      message,
      website,
    });
    if (parsed.success) {
      setErrors({});
      return true;
    }
    const nextErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!nextErrors[key]) {
        nextErrors[key] = issue.message;
      }
    }
    setErrors(nextErrors);
    return false;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validateClient()) return;

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          budget,
          timeline,
          message: message.trim(),
          website,
        }),
      });
      const data = await res.json();

      if (res.ok && data.delivered) {
        setStatus("sent");
        setFeedback(
          data.message ||
            "Your project inquiry has been delivered successfully."
        );
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setErrors({});
      } else if (data.configured === false) {
        setStatus("unconfigured");
        setFeedback(
          data.message ||
            `Live email delivery is not configured yet. Reach us directly at ${SITE_CONFIG.contact.email} or via WhatsApp.`
        );
      } else {
        setStatus("error");
        setFeedback(
          data.message || "Something went wrong while sending your inquiry."
        );
      }
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while reaching the contact endpoint. Please try again."
      );
    }
  }

  const mailtoFallback = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${service}`
  )}&body=${encodeURIComponent(
    `Name: ${fullName}\nEmail: ${email}\nPhone / WhatsApp: ${phone}\nService: ${service}\nBudget: ${budget}\nTimeline: ${timeline}\n\n${message}`
  )}`;

  const whatsappFallback = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Hyvion, I'd like a quote for ${service} (${budget}, timeline: ${timeline}). ${message}`
  )}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
          >
            Full Name *
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#06162D]/20 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#0B5CC2] focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#B91C1C] font-medium">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[#06162D]/20 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#0B5CC2] focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#B91C1C] font-medium">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
          >
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 315 4909015"
            className="w-full rounded-xl border border-[#06162D]/20 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#0B5CC2] focus:bg-white focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#B91C1C] font-medium">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
          >
            Service Required *
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-[#06162D]/20 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#0B5CC2] focus:bg-white focus:outline-none"
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Website Maintenance & Support">
              Website Maintenance &amp; Support
            </option>
            <option value="Multiple Services / Full Digital Strategy">
              Multiple Services / Full Digital Strategy
            </option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-budget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
          >
            Budget Range *
          </label>
          <select
            id="contact-budget"
            name="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-[#06162D]/20 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#0B5CC2] focus:bg-white focus:outline-none"
          >
            {CONTACT_BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-timeline"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
          >
            Target Timeline *
          </label>
          <select
            id="contact-timeline"
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-[#06162D]/20 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#0B5CC2] focus:bg-white focus:outline-none"
          >
            {CONTACT_TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
        >
          Project Details *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project goals, pages or features needed, and any existing website or store URL..."
          className="w-full rounded-xl border border-[#06162D]/20 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#0B5CC2] focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#B91C1C] font-medium">
            {errors.message}
          </p>
        )}
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-2xl border border-[#0B5CC2]/30 bg-[#E6F7FF] p-4 text-sm text-[#06162D] flex items-start gap-3"
        >
          {status === "sent" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0B5CC2] mt-0.5" />
          ) : (
            <Info className="h-5 w-5 shrink-0 text-[#0B5CC2] mt-0.5" />
          )}
          <div className="space-y-2.5">
            <p className="font-medium">{feedback}</p>
            {(status === "unconfigured" || status === "error") && (
              <div className="flex flex-wrap gap-4">
                <a
                  href={mailtoFallback}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5CC2] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send via Email App
                </a>
                <a
                  href={whatsappFallback}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5CC2] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Send via WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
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
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F6FE0] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#06162D] disabled:opacity-60"
      >
        {status === "loading" ? "Sending Inquiry..." : "Send Project Inquiry"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
