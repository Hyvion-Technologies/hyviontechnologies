"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Info, Mail } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";

const BUDGET_OPTIONS = [
  "Under $3,000",
  "$3,000 – $7,500",
  "$7,500 – $15,000",
  "$15,000 – $30,000",
  "$30,000+",
  "Flexible / Needs Discovery",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService || SERVICES[0].title);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot spam field
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "unconfigured" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const trimmedPhone = phone.trim();
    if (trimmedPhone) {
      const digitsOnly = trimmedPhone.replace(/\D/g, "");
      if (!/^[+\d()\s.-]{7,25}$/.test(trimmedPhone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
        nextErrors.phone = "Please enter a valid phone number (digits, spaces, +, -, or parentheses).";
      }
    }
    if (message.trim().length < 15) {
      nextErrors.message = "Please share at least a brief overview (15+ characters) of your project.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "project-inquiry",
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          budget,
          message: message.trim(),
          website,
        }),
      });
      const data = await res.json();

      if (res.ok && data.delivered) {
        setStatus("sent");
        setFeedback(data.message || "Your project inquiry has been delivered successfully.");
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else if (data.configured === false) {
        setStatus("unconfigured");
        setFeedback(
          data.message ||
            "Your inquiry was validated, but live email delivery is not configured yet in this environment. Set CONTACT_WEBHOOK_URL in .env.local to enable automated delivery."
        );
      } else {
        setStatus("error");
        setFeedback(data.message || "Something went wrong while sending your inquiry.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while reaching the contact endpoint. Please try again.");
    }
  }

  const mailtoFallback = `mailto:${SITE_CONFIG.contact.emailPlaceholder}?subject=${encodeURIComponent(
    `Project Inquiry: ${service}`
  )}&body=${encodeURIComponent(
    `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\nBudget: ${budget}\n\n${message}`
  )}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-full-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2"
          >
            Full Name *
          </label>
          <input
            id="contact-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#168BFF] font-medium">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#168BFF] font-medium">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2"
          >
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#168BFF] font-medium">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2"
          >
            Service Required *
          </label>
          <select
            id="contact-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Multiple Services / Full Digital Strategy">
              Multiple Services / Full Digital Strategy
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-budget"
          className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2"
        >
          Project Budget *
        </label>
        <select
          id="contact-budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
        >
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your project goals, timeline, and any existing website or storefront URL..."
          className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#168BFF] font-medium">{errors.message}</p>
        )}
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-2xl border border-[#168BFF]/35 bg-[#E6F7FF] p-4 text-sm text-[#06162D] flex items-start gap-3"
        >
          {status === "sent" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#168BFF] mt-0.5" />
          ) : (
            <Info className="h-5 w-5 shrink-0 text-[#168BFF] mt-0.5" />
          )}
          <div className="space-y-2">
            <p className="font-medium">{feedback}</p>
            {status === "unconfigured" && (
              <a
                href={mailtoFallback}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#168BFF] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                Open pre-filled inquiry in your email app
              </a>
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
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#168BFF] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#06162D] disabled:opacity-60"
      >
        {status === "loading" ? "Sending Inquiry..." : "Send Project Inquiry"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
