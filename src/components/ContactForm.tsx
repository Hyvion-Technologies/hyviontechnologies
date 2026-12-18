"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Info, Mail, MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG, WHATSAPP_URL } from "@/data/site";
import { CONTACT_BUDGET_OPTIONS } from "@/data/pricing";
import { contactSchema, TIMELINE_OPTIONS } from "@/lib/validation";

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const initialPackage = searchParams.get("package") || "";

  const defaultBudget =
    initialPackage === "Starter"
      ? CONTACT_BUDGET_OPTIONS[0]
      : initialPackage === "Business"
        ? CONTACT_BUDGET_OPTIONS[1]
        : initialPackage === "Premium"
          ? CONTACT_BUDGET_OPTIONS[2]
          : CONTACT_BUDGET_OPTIONS[1];

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const [budget, setBudget] = useState<string>(defaultBudget);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [message, setMessage] = useState(
    initialPackage ? `Interested in the ${initialPackage} website package. ` : ""
  );
  const [website, setWebsite] = useState(""); // Honeypot spam field
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "unconfigured" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function validateClient() {
    const parsed = contactSchema.safeParse({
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

    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    setErrors(fieldErrors);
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
          data.message || "Your project inquiry has been delivered successfully."
        );
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else if (data.configured === false) {
        setStatus("unconfigured");
        setFeedback(data.message);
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
    `Name: ${fullName}\nEmail: ${email}\nPhone/WhatsApp: ${phone}\nService: ${service}\nBudget: ${budget}\nTimeline: ${timeline}\n\n${message}`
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
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168BFF]/25"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.fullName}</p>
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
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168BFF]/25"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.email}</p>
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
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 315 4909015"
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168BFF]/25"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.phone}</p>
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
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168BFF]/25"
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
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168BFF]/25"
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
            Desired Timeline *
          </label>
          <select
            id="contact-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168BFF]/25"
          >
            {TIMELINE_OPTIONS.map((opt) => (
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
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project goals, features needed, and any existing website or store URL..."
          className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#168BFF]/25"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-700 font-medium">{errors.message}</p>
        )}
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-2xl border p-4 text-sm flex items-start gap-3 ${
            status === "sent"
              ? "border-emerald-300 bg-emerald-50 text-emerald-950"
              : "border-[#168BFF]/35 bg-[#E6F7FF] text-[#06162D]"
          }`}
        >
          {status === "sent" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
          ) : (
            <Info className="h-5 w-5 shrink-0 text-[#0B5FC7] mt-0.5" />
          )}
          <div className="space-y-2.5">
            <p className="font-medium">{feedback}</p>
            {(status === "unconfigured" || status === "error") && (
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={mailtoFallback}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FC7] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send via email app
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FC7] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Message on WhatsApp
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
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#168BFF] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#06162D] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
      >
        {status === "loading" ? "Sending Inquiry..." : "Send Project Inquiry"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
