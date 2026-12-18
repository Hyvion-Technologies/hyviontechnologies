"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { ServiceIconBadge } from "./ServiceVisual";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openMega = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    closeTimeoutRef.current = setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || megaOpen || mobileOpen
          ? "bg-[#06162D]/90 backdrop-blur-xl border-b border-[#8EDBFF]/15 shadow-[0_12px_40px_-12px_rgba(6,22,45,0.65)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] rounded-lg"
          aria-label="Hyvion Technologies Home"
        >
          <BrandLogo variant="dark" priority />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {SITE_CONFIG.navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            if ("hasMegaMenu" in item && item.hasMegaMenu) {
              return (
                <div
                  key={item.href}
                  className="relative flex items-center"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleCloseMega}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center rounded-l-full pl-4 pr-1.5 py-2 text-sm font-medium transition-colors",
                      isActive || megaOpen
                        ? "text-[#00D9FF] bg-[#168BFF]/15"
                        : "text-white/85 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Toggle services menu"
                    aria-expanded={megaOpen}
                    onClick={() => setMegaOpen((prev) => !prev)}
                    className={cn(
                      "inline-flex items-center rounded-r-full pl-1 pr-3 py-2 text-sm font-medium transition-colors",
                      isActive || megaOpen
                        ? "text-[#00D9FF] bg-[#168BFF]/15"
                        : "text-white/85 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        megaOpen && "rotate-180 text-[#00D9FF]"
                      )}
                    />
                  </button>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-[#00D9FF] bg-[#168BFF]/15"
                    : "text-white/85 hover:text-white hover:bg-white/5"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact#project-inquiry"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#168BFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00D9FF] hover:text-[#06162D]"
          >
            Get a Quote
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#8EDBFF]/25 bg-[#0B2242]/80 text-white lg:hidden hover:border-[#00D9FF]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Services Mega Menu */}
      <AnimatePresence>
        {megaOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseEnter={openMega}
            onMouseLeave={scheduleCloseMega}
            className="hidden lg:block border-t border-[#8EDBFF]/15 bg-[#06162D]/98 backdrop-blur-2xl shadow-[0_24px_60px_-15px_rgba(6,22,45,0.85)]"
          >
            <div className="mx-auto max-w-7xl px-8 py-8">
              <div className="grid grid-cols-12 gap-8">
                {/* Left overview column */}
                <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-[#8EDBFF]/15 bg-gradient-to-br from-[#0B2242] to-[#06162D] p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#00D9FF]">
                      Capabilities
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-white">
                      Digital Solutions That Move Businesses Forward
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#8EDBFF]/85">
                      From bespoke web engineering and Shopify storefronts to technical SEO and connected digital growth.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D9FF] hover:text-white transition-colors"
                    >
                      Explore All Services
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Right 6 services grid */}
                <div className="col-span-8 grid grid-cols-2 gap-3">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="group flex items-start gap-3.5 rounded-xl border border-transparent p-3.5 transition-all hover:border-[#00D9FF]/30 hover:bg-[#0B2242]/80"
                    >
                      <ServiceIconBadge
                        variant={service.visualVariant}
                        className="h-10 w-10 shrink-0 rounded-xl"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white group-hover:text-[#00D9FF] transition-colors">
                          {service.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#8EDBFF]/75 line-clamp-2">
                          {service.shortDescription}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#8EDBFF]/15 bg-[#06162D] lg:hidden"
          >
            <div className="max-h-[calc(100vh-5rem)] overflow-y-auto px-4 py-6 space-y-2">
              {SITE_CONFIG.navigation.map((item) => {
                if ("hasMegaMenu" in item && item.hasMegaMenu) {
                  return (
                    <div key={item.href} className="rounded-xl border border-[#8EDBFF]/15 bg-[#0B2242]/50">
                      <div className="flex items-center justify-between px-4 py-3">
                        <Link
                          href={item.href}
                          className="text-base font-medium text-white"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-label="Toggle services submenu"
                          onClick={() => setMobileServicesOpen((p) => !p)}
                          className="p-1 text-[#8EDBFF]"
                        >
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 transition-transform",
                              mobileServicesOpen && "rotate-180 text-[#00D9FF]"
                            )}
                          />
                        </button>
                      </div>
                      {mobileServicesOpen && (
                        <div className="border-t border-[#8EDBFF]/10 px-3 py-2 space-y-1">
                          {SERVICES.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className="block rounded-lg px-3 py-2 text-sm text-[#8EDBFF] hover:bg-[#168BFF]/15 hover:text-white"
                            >
                              {service.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-white/90 hover:bg-[#0B2242] hover:text-[#00D9FF]"
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-4">
                <Link
                  href="/contact#project-inquiry"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#168BFF] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#00D9FF] hover:text-[#06162D] transition-colors"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
