"use client";

import Script from "next/script";
import Link from "next/link";
import { useAnalyticsConsent, useIsClient } from "@/lib/useClientPreferences";

export function CookieAnalyticsNotice() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  const isClient = useIsClient();
  const [consent, setConsent] = useAnalyticsConsent();

  if (!gaId) {
    return null;
  }

  return (
    <>
      {consent === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="hyvion-ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {isClient && consent === "unknown" && (
        <aside
          aria-label="Cookie consent notice"
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 rounded-xl border border-[#8EDBFF]/25 bg-[#06162D]/95 p-4 text-white shadow-2xl backdrop-blur-xl"
        >
          <p className="text-xs leading-relaxed text-[#E6F7FF]/90">
            We use analytics cookies to measure site performance and improve your experience. See our{" "}
            <Link href="/privacy-policy" className="underline text-[#00D9FF] hover:text-white">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setConsent("accepted")}
              className="rounded-lg bg-[#168BFF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#00D9FF] hover:text-[#06162D] transition-colors"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => setConsent("declined")}
              className="rounded-lg border border-[#8EDBFF]/30 px-3.5 py-1.5 text-xs font-semibold text-[#8EDBFF] hover:text-white hover:border-[#8EDBFF] transition-colors"
            >
              Decline
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
