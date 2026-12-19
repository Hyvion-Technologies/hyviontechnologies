const STACK_ITEMS = [
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10c1.91 0 3.694-.536 5.21-1.467L9.48 9.95v6.55H8.06V7.5h1.52l8.53 11.49A9.96 9.96 0 0 0 22 12c0-5.523-4.477-10-10-10Zm3.94 11.67-1.42-1.91V7.5h1.42v6.17Z" />
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-5 w-5">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: "Shopify",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M18.6 6.2c-.05-.32-.32-.5-.56-.52-.24-.02-1.88-.14-1.88-.14s-1.25-1.24-1.39-1.38c-.14-.14-.41-.1-.52-.07-.02 0-.29.09-.74.23-.44-1.27-1.22-2.44-2.59-2.44h-.12C10.42 1.4 9.93 1.2 9.5 1.2c-2.67 0-3.95 3.34-4.35 5.04-1.04.32-1.78.55-1.87.58-.58.18-.6.2-.68.75C2.54 7.98 1 19.86 1 19.86L15.1 22.5l7.9-1.71S18.65 6.52 18.6 6.2ZM12.35 4.7c-.6.18-1.27.39-1.95.6.38-1.45 1.09-2.16 1.71-2.42.26.55.34 1.32.24 1.82Zm-1.27-2.25c-.75.38-1.56 1.34-1.95 3.24-.62.19-1.23.38-1.79.55.5-1.7 1.65-3.67 3.43-3.83.11.01.21.02.31.04Z" />
      </svg>
    ),
  },
  {
    name: "WordPress",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-8.5 10c0-1.31.3-2.55.83-3.66l4.57 12.52A8.51 8.51 0 0 1 3.5 12Zm8.5 8.5c-.84 0-1.65-.12-2.42-.35l2.57-7.47 2.63 7.21c.02.04.04.08.06.11a8.45 8.45 0 0 1-2.84.5Zm1.17-12.48c.52-.03.98-.08.98-.08.46-.05.41-.73-.05-.7 0 0-1.39.11-2.28.11-.84 0-2.25-.11-2.25-.11-.46-.03-.52.68-.05.7 0 0 .44.05.9.08l1.34 3.67-1.88 5.64-3.13-9.31c.52-.03.98-.08.98-.08.46-.05.41-.73-.05-.7 0 0-1.39.11-2.28.11-.16 0-.35 0-.55-.01A8.49 8.49 0 0 1 18.2 7.25c-.06 0-.11-.01-.17-.01-.84 0-1.43.73-1.43 1.52 0 .7.41 1.3.84 2 .33.57.71 1.3.71 2.36 0 .73-.28 1.58-.65 2.76l-.86 2.86-3.47-10.72Zm4.26 11.09 2.6-7.52c.49-1.22.65-2.19.65-3.06 0-.31-.02-.6-.06-.87A8.49 8.49 0 0 1 17.43 19.11Z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8Zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12Z" />
      </svg>
    ),
  },
  {
    name: "Google Analytics",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
        <rect x="16.5" y="3" width="4.2" height="18" rx="2.1" />
        <rect x="9.9" y="9" width="4.2" height="12" rx="2.1" />
        <circle cx="5.4" cy="18.9" r="2.2" />
      </svg>
    ),
  },
] as const;

export function TechStackStrip() {
  return (
    <section
      aria-label="Trusted technology stack"
      className="bg-[#F3FBFF] border-b border-[#06162D]/10 py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#06162D]/65 shrink-0">
            Trusted Tech Stack
          </p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center lg:gap-8">
            {STACK_ITEMS.map((item) => (
              <li
                key={item.name}
                className="flex items-center gap-2.5 text-[#06162D]/70 transition-colors hover:text-[#06162D]"
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="font-display text-sm font-semibold tracking-tight">
                  {item.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
