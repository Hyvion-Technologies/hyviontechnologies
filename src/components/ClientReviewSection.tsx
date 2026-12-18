"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Info, Mail, Star } from "lucide-react";
import { getPublishableProjects } from "@/data/portfolio";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { reviewSchema } from "@/lib/validation";
import { cn } from "@/lib/utils";

const PROJECT_OPTIONS = [
  ...getPublishableProjects()
    .filter((p) => !p.isDemo)
    .map((p) => p.title),
  ...SERVICES.map((s) => s.title),
  "Other Project",
];

export function ClientReviewSection() {
  const [clientName, setClientName] = useState("");
  const [roleCompany, setRoleCompany] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState(PROJECT_OPTIONS[0] || "Other Project");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "unconfigured" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function validate() {
    const parsed = reviewSchema.safeParse({
      clientName,
      roleCompany,
      email,
      project,
      rating,
      feedback,
      website,
    });
    if (parsed.success) {
      setErrors({});
      return true;
    }
    const next: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!next[key]) next[key] = issue.message;
    }
    setErrors(next);
    return false;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setStatusMessage("");

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: clientName.trim(),
          roleCompany: roleCompany.trim(),
          email: email.trim(),
          project,
          rating,
          feedback: feedback.trim(),
          website,
        }),
      });
      const data = await res.json();

      if (res.ok && data.delivered) {
        setStatus("sent");
        setStatusMessage(
          data.message || "Thank you! Your review has been submitted for verification."
        );
        setClientName("");
        setRoleCompany("");
        setEmail("");
        setFeedback("");
        setRating(5);
      } else if (data.configured === false) {
        setStatus("unconfigured");
        setStatusMessage(data.message);
      } else {
        setStatus("error");
        setStatusMessage(data.message || "Please check the form fields and try again.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Unable to reach the review submission endpoint right now.");
    }
  }

  const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Client Project Review: ${project} (${rating}/5)`
  )}&body=${encodeURIComponent(
    `Client Name: ${clientName}\nRole & Company: ${roleCompany}\nEmail: ${email}\nProject: ${project}\nRating: ${rating}/5\n\nReview:\n${feedback}`
  )}`;

  const activeStars = hoverRating || rating;

  return (
    <section
      id="client-review"
      className="scroll-mt-24 bg-[#F3FBFF] py-20 sm:py-28 border-t border-[#06162D]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#168BFF]">
              Client Reviews &amp; Feedback
            </p>
            <h2 className="text-3xl font-semibold text-[#06162D] sm:text-4xl leading-[1.15]">
              Worked With Hyvion? Share Your Project Review
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#06162D]/80">
              We publish only genuine feedback from real clients. If our team built your website, e-commerce store, or digital growth program, share your honest experience below.
            </p>

            <div className="border-t border-[#06162D]/12 pt-5 space-y-3 text-sm text-[#06162D]/78">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#168BFF]">
                How Reviews Are Published
              </p>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#168BFF]" />
                  <span>Every submission is verified against completed client projects before publishing.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#168BFF]" />
                  <span>Your email address is used strictly for verification and never shown publicly.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Interactive Review Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#06162D]/12 bg-white p-6 sm:p-8 space-y-5"
            >
              {/* Interactive Star Rating */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2">
                  Overall Rating *
                </span>
                <div
                  className="inline-flex items-center gap-1.5"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={rating === star}
                      onMouseEnter={() => setHoverRating(star)}
                      onClick={() => setRating(star)}
                      className="p-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] transition-transform hover:scale-110"
                    >
                      <Star
                        className={cn(
                          "h-6 w-6 transition-colors",
                          star <= activeStars
                            ? "fill-[#168BFF] text-[#168BFF]"
                            : "text-[#06162D]/25"
                        )}
                      />
                    </button>
                  ))}
                  <span className="ml-2 font-mono text-xs font-semibold text-[#06162D]/75">
                    {activeStars} / 5
                  </span>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Bilal Ahmed"
                    className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
                  />
                  {errors.clientName && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{errors.clientName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="review-role"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
                  >
                    Role &amp; Company *
                  </label>
                  <input
                    id="review-role"
                    type="text"
                    required
                    value={roleCompany}
                    onChange={(e) => setRoleCompany(e.target.value)}
                    placeholder="e.g. Operations Manager, Z COM Networks"
                    className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
                  />
                  {errors.roleCompany && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{errors.roleCompany}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="review-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
                  >
                    Business Email (Verification Only) *
                  </label>
                  <input
                    id="review-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="review-project"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
                  >
                    Project / Service *
                  </label>
                  <select
                    id="review-project"
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
                  >
                    {PROJECT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="review-feedback"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#06162D]/80 mb-2"
                >
                  Your Project Review &amp; Feedback *
                </label>
                <textarea
                  id="review-feedback"
                  rows={4}
                  required
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Share how the project went—communication, quality of work, speed, and results..."
                  className="w-full rounded-xl border border-[#168BFF]/25 bg-[#F3FBFF]/75 px-4 py-3 text-sm text-[#06162D] focus:border-[#168BFF] focus:bg-white focus:outline-none"
                />
                {errors.feedback && (
                  <p className="mt-1.5 text-xs font-medium text-red-700">{errors.feedback}</p>
                )}
              </div>

              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="review-website">Website</label>
                <input
                  id="review-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className="rounded-xl border border-[#168BFF]/30 bg-[#E6F7FF] p-4 text-sm text-[#06162D] flex items-start gap-3"
                >
                  {status === "sent" ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
                  ) : (
                    <Info className="h-5 w-5 shrink-0 text-[#0B5FC7] mt-0.5" />
                  )}
                  <div className="space-y-2">
                    <p>{statusMessage}</p>
                    {(status === "unconfigured" || status === "error") && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B5FC7] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Send review directly via email app
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#168BFF] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#06162D] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
              >
                {status === "loading" ? "Submitting Review..." : "Submit Project Review"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
