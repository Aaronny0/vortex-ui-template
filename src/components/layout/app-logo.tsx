import { useId } from "react";

import Link from "@/lib/link";

import { cn } from "@/lib/utils";

interface AppLogoProps {
  href: string;
  compact?: boolean;
  className?: string;
}

/** Symbole Vortex : le « o » en orbite (cercle ouvert en dégradé, satellite cyan). Même dessin que /brand-mark.svg. */
export function BrandMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="90" y2="90">
          <stop offset="0" stopColor="#9b4dff" />
          <stop offset="1" stopColor="#2f8bff" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="36" stroke={`url(#${id})`} strokeWidth="15" strokeLinecap="round" strokeDasharray="190 36" />
      <circle cx="50" cy="50" r="12" fill={`url(#${id})`} opacity=".45" />
      <circle cx="81.5" cy="32.5" r="8" fill="#00c2f0" />
    </svg>
  );
}

/** Mot-symbole « vortex » dont le o est le symbole. */
export function BrandWordmark({ className }: { className?: string }) {
  return (
    <span className={cn("vortex-wordmark", className)} aria-hidden="true">
      v<BrandMark className="vortex-wordmark-o" />rtex
    </span>
  );
}

export function AppLogo({ href, compact = false, className }: AppLogoProps) {
  return (
    <Link
      href={href}
      aria-label="Vortex — accueil"
      className={cn(
        "flex min-h-11 items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring",
        compact && "justify-center",
        className,
      )}
    >
      {compact ? (
        <span className="vortex-mark" aria-hidden="true"><BrandMark /></span>
      ) : (
        <span className="min-w-0 leading-none">
          <BrandWordmark className="text-[28px] text-foreground" />
          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Gestion du commerce
          </span>
        </span>
      )}
    </Link>
  );
}
