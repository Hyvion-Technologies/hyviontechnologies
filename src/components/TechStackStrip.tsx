export function TechStackStrip() {
  return (
    <section
      aria-label="Trusted technology stack"
      className="bg-white border-b border-[#06162D]/10 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#06162D]/60 shrink-0">
            Trusted Tech Stack
          </p>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap items-center gap-x-8 gap-y-5 text-[#06162D]/70">
            {/* Next.js */}
            <li className="flex items-center gap-2.5">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M12 2a10 10 0 1 0 7.77 16.29L9.82 6.8H8.2v10.4h1.45V9.25l8.83 10.17A10 10 0 0 0 12 2Zm3.95 4.8h-1.45v6.42l1.45 1.68V6.8Z" />
              </svg>
              <span className="font-display text-sm font-semibold">Next.js</span>
            </li>

            {/* React */}
            <li className="flex items-center gap-2.5">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none" strokeWidth="1.5">
                <circle cx="12" cy="12" r="2" className="fill-current" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
              </svg>
              <span className="font-display text-sm font-semibold">React</span>
            </li>

            {/* Shopify */}
            <li className="flex items-center gap-2.5">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M18.6 6.2a.75.75 0 0 0-.68-.55l-1.95-.14c-.34-1.2-1.16-2.51-2.55-2.51-.12 0-.24.02-.36.05C12.64 2.38 12.06 2 11.4 2 9.48 2 8.48 4.2 8.15 5.45l-2.17.67c-.45.14-.77.54-.8 1.01L4 20.6c-.04.45.31.85.77.85h14.46c.45 0 .8-.39.77-.84L18.6 6.2ZM11.4 3.4c.31 0 .56.18.78.5-.92.28-1.92.59-2.54.78.31-1.08.92-1.28 1.76-1.28Zm1.74 1.05c.58.13 1.03.69 1.24 1.38l-3.07.94c.23-.84.82-2.08 1.83-2.32Z" />
              </svg>
              <span className="font-display text-sm font-semibold">Shopify</span>
            </li>

            {/* WordPress */}
            <li className="flex items-center gap-2.5">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-8.2 10c0-1.2.26-2.34.72-3.37l3.97 10.87A8.22 8.22 0 0 1 3.8 12Zm8.2 8.2c-.8 0-1.57-.12-2.3-.33l2.44-7.09 2.5 6.84c-.83.37-1.71.58-2.64.58Zm1.13-12.06c.49-.03.93-.08.93-.08.44-.05.39-.7-.05-.67 0 0-1.32.1-2.17.1-.8 0-2.14-.1-2.14-.1-.44-.03-.49.65-.05.67 0 0 .42.05.86.08l1.28 3.5-1.8 5.4-3-8.9c.49-.03.93-.08.93-.08.44-.05.39-.7-.05-.67 0 0-1.32.1-2.17.1-.15 0-.33 0-.52-.01A8.2 8.2 0 0 1 18.8 7.5c-.62.03-1.12.54-1.12 1.27 0 .59.34 1.09.7 1.68.27.47.59 1.08.59 1.96 0 .61-.23 1.32-.54 2.3l-.71 2.37-2.59-7.94Zm4.29 10.17 2.4-6.94c.45-1.12.6-2.02.6-2.82 0-.29-.02-.56-.05-.81a8.18 8.18 0 0 1-2.95 10.57Z" />
              </svg>
              <span className="font-display text-sm font-semibold">WordPress</span>
            </li>

            {/* Tailwind CSS */}
            <li className="flex items-center gap-2.5">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
              </svg>
              <span className="font-display text-sm font-semibold">Tailwind CSS</span>
            </li>

            {/* Google Analytics */}
            <li className="flex items-center gap-2.5">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <rect x="16.5" y="3.5" width="4" height="17" rx="2" />
                <rect x="10" y="9.5" width="4" height="11" rx="2" />
                <circle cx="5.5" cy="18.5" r="2.2" />
              </svg>
              <span className="font-display text-sm font-semibold">Google Analytics</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
