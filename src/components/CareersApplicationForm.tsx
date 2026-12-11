"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Info, Mail } from "lucide-react";
import { PLACEHOLDER_OPENINGS } from "@/data/careers";
import { SITE_CONFIG } from "@/data/site";

export function CareersApplicationForm({ defaultRole = "" }: { defaultRole?: string }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(defaultRole || PLACEHOLDER_OPENINGS[0].title);
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "unconfigured" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "career-application",
          fullName: fullName.trim(),
          email: email.trim(),
          phone: "Not provided",
          service: `Careers — ${role}`,
          budget: "Career Application",
          message: `Portfolio/LinkedIn: ${portfolioUrl.trim() || "Not provided"}\n\n${note.trim()}`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.delivered) {
        setStatus("sent");
        setFeedback("Your application has been delivered to our team.");
        setFullName("");
        setEmail("");
        setPortfolioUrl("");
        setNote("");
      } else if (data.configured === false) {
        setStatus("unconfigured");
        setFeedback(
          data.message ||
            "Live email delivery is not configured in this environment yet. Set CONTACT_WEBHOOK_URL in .env.local to activate submissions."
        );
      } else {
        setStatus("error");
        setFeedback(data.message || "Please review the required fields and try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Unable to connect to the application endpoint.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="career-name" className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2">
            Full Name *
          </label>
          <input
            id="career-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/70 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="career-email" className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2">
            Email Address *
          </label>
          <input
            id="career-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/70 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="career-role" className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2">
            Role of Interest *
          </label>
          <select
            id="career-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/70 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
          >
            {PLACEHOLDER_OPENINGS.map((opening) => (
              <option key={opening.id} value={opening.title}>
                {opening.title}
              </option>
            ))}
            <option value="General Expression of Interest">General Expression of Interest</option>
          </select>
        </div>
        <div>
          <label htmlFor="career-portfolio" className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2">
            Portfolio / GitHub / LinkedIn URL
          </label>
          <input
            id="career-portfolio"
            type="url"
            value={portfolioUrl}
            onChange={(e) => setPortfolioUrl(e.target.value)}
            placeholder="https://"
            className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/70 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="career-note" className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/75 mb-2">
          Cover Note &amp; Experience *
        </label>
        <textarea
          id="career-note"
          rows={4}
          required
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Tell us about your craft, relevant projects, and how you like to work..."
          className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/70 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
        />
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-2xl border border-[#168BFF]/30 bg-[#E6F7FF] p-4 text-sm text-[#06162D] flex items-start gap-3"
        >
          {status === "sent" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#168BFF] mt-0.5" />
          ) : (
            <Info className="h-5 w-5 shrink-0 text-[#168BFF] mt-0.5" />
          )}
          <div className="space-y-2">
            <p>{feedback}</p>
            {status === "unconfigured" && (
              <a
                href={`mailto:${SITE_CONFIG.contact.emailPlaceholder}?subject=${encodeURIComponent(`Career Application: ${role}`)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#168BFF] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                Send directly via email client
              </a>
            )}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#168BFF] to-[#00D9FF] px-7 py-3.5 text-sm font-semibold text-[#06162D] shadow-[0_12px_28px_-8px_rgba(22,139,255,0.55)] transition hover:brightness-105 disabled:opacity-60"
      >
        {status === "loading" ? "Submitting..." : "Submit Application"}
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
