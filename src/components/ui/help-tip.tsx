"use client";

import { CircleHelp } from "lucide-react";
import { Popover as PopoverPrimitive } from "radix-ui";

/**
 * Petit bouton (?) à côté d'un libellé : ouvre une explication au clic ou au toucher (pas de survol requis sur mobile).
 * Placé dans un <label>, il reste la cible du clic : le champ ne prend pas le focus à sa place.
 */
export function HelpTip({ label, text }: { label: string; text: string }) {
  return (
    <PopoverPrimitive.Root>
      <PopoverPrimitive.Trigger asChild>
        <button
          type="button"
          aria-label={`Aide\u00a0: ${label}`}
          className="ml-1 inline-flex size-5 translate-y-[3px] items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
          onClick={(event) => event.stopPropagation()}
        >
          <CircleHelp className="size-3.5" aria-hidden="true" />
        </button>
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side="top"
          align="start"
          sideOffset={6}
          collisionPadding={12}
          className="z-[70] max-w-72 rounded-md border border-border bg-popover px-3 py-2.5 text-xs leading-5 text-popover-foreground shadow-md outline-none"
        >
          <strong className="mb-0.5 block text-[13px] font-semibold">{label}</strong>
          {text}
          <PopoverPrimitive.Arrow className="fill-popover" />
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
