import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
}

/**
 * Displays the official Hyvion Technologies brand logo while strictly preserving
 * its original design, aspect ratio (898x496), and proportions.
 */
export function BrandLogo({
  variant = "dark",
  className,
  priority = false,
}: BrandLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center shrink-0 select-none transition-transform duration-200 hover:scale-[1.02]",
        variant === "dark" &&
          "rounded-xl bg-white px-3 py-1.5 shadow-[0_6px_24px_-6px_rgba(0,217,255,0.38)] ring-1 ring-[#8EDBFF]/45",
        className
      )}
    >
      <Image
        src="/brand/hyvion-logo.png"
        alt="Hyvion Technologies — Innovate. Connect. Grow."
        width={898}
        height={496}
        priority={priority}
        className="h-8 w-auto sm:h-9 object-contain"
      />
    </span>
  );
}
