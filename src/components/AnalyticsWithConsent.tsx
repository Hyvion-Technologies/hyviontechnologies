"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";

const CONSENT_KEY = "hyvion_cookie_consent";
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

export function AnalyticsWithConsent() {
  const [consent, setConsent] = useState<"unknown" | "accepted" | "declined">(
    "unknown"
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!GA_ID) return;
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved === "accepted" || saved === "declined") {
        setConsent(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleChoice = (choice: "accepted" | "declined") => {
    setConsent(choice);
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors
    }
  };

  if (!GA_ID) return null;

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {mounted && consent === "unknown" && (
        <aside
          aria-label="Cookie preference notice"
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-5 sm:left-5 sm:max-w-md z-50 rounded-xl border border-[#8EDBFF]/25 bg-[#06162D]/95 p-4 text-xs text-[#8EDBFF] shadow-xl backdrop-blur-md"
        >
          <p className="leading-relaxed">
            We use optional Google Analytics cookies to understand site traffic. See our{" "}
            <Link
              href="/privacy-policy"
              className="text-white underline hover:text-[#00D9FF]"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice("accepted")}
              className="rounded-lg bg-[#0F6FE0] px-3.5 py-1.5 font-semibold text-white hover:bg-[#00D9FF] hover:text-[#06162D] transition-colors"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice("declined")}
              className="rounded-lg border border-[#8EDBFF]/30 px-3.5 py-1.5 font-medium text-[#8EDBFF] hover:text-white transition-colors"
            >
              Decline
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
