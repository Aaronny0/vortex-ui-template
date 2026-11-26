import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** `shimmer` : reflet qui balaie le bloc (keyframes `shimmer` des styles globaux) au lieu de la pulsation ; immobile si l'utilisateur réduit les animations. */
function Skeleton({ className, shimmer, ...props }: HTMLAttributes<HTMLDivElement> & { shimmer?: boolean }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-muted",
        shimmer && "animate-[shimmer_1.8s_infinite] bg-[linear-gradient(90deg,var(--muted),var(--background),var(--muted))] bg-[length:200%_100%] motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
