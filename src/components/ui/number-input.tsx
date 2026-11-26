"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const GROUP = " "; // espace insécable : « 354 456 » ne se coupe jamais en fin de ligne

/** Valeur brute (« 354456 », « 1250.5 ») : chiffres et, si permis, un séparateur décimal unique (point). */
export function rawNumber(text: string, decimals: boolean): string {
  let seen = false;
  let out = "";
  for (const char of text) {
    if (char >= "0" && char <= "9") out += char;
    else if (decimals && (char === "," || char === ".") && !seen) {
      seen = true;
      out += ".";
    }
  }
  return out;
}

/** Affichage groupé par trois (« 354 456 », « 1 250,5 ») d'une valeur brute. */
export function groupNumber(raw: string | number): string {
  const text = String(raw ?? "");
  if (!text) return "";
  const [integer, fraction] = text.split(".");
  const grouped = integer.replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, GROUP);
  return fraction === undefined ? grouped : `${grouped || "0"},${fraction}`;
}

type NumberInputProps = Omit<React.ComponentProps<"input">, "value" | "onChange" | "type"> & {
  value: string | number;
  /** Reçoit la valeur brute, sans espaces (« 354456 »). */
  onValueChange: (raw: string) => void;
  /** Autorise une partie décimale (montants d'une devise à centimes). */
  decimals?: boolean;
  /** `plain` : sans le style du design system (formulaires historiques stylés par `.field`). */
  variant?: "ui" | "plain";
};

/**
 * Champ numérique affiché en groupes de trois chiffres. Le reste de l'application ne voit que la valeur brute ;
 * le curseur reste après le même chiffre quand les espaces se déplacent.
 */
export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  ({ value, onValueChange, decimals = false, variant = "ui", className, max, ...props }, forwarded) => {
    const inner = React.useRef<HTMLInputElement | null>(null);
    const caret = React.useRef<number | null>(null);
    const display = groupNumber(value);

    React.useLayoutEffect(() => {
      const input = inner.current;
      if (!input || caret.current === null || document.activeElement !== input) return;
      // Replace le curseur après le même nombre de caractères significatifs (chiffres, séparateur).
      let significant = caret.current;
      let position = 0;
      while (position < display.length && significant > 0) {
        if (display[position] !== GROUP) significant--;
        position++;
      }
      input.setSelectionRange(position, position);
      caret.current = null;
    }, [display]);

    return (
      <input
        {...props}
        ref={(node) => {
          inner.current = node;
          if (typeof forwarded === "function") forwarded(node);
          else if (forwarded) forwarded.current = node;
        }}
        type="text"
        inputMode={decimals ? "decimal" : "numeric"}
        autoComplete="off"
        value={display}
        onChange={(event) => {
          const text = event.target.value;
          const before = text.slice(0, event.target.selectionStart ?? text.length);
          caret.current = rawNumber(before, decimals).length;
          let raw = rawNumber(text, decimals);
          if (max !== undefined && raw && Number(raw) > Number(max)) raw = String(max);
          onValueChange(raw);
        }}
        className={cn(
          variant === "ui" &&
            "flex h-11 max-sm:min-h-[44px] max-sm:min-w-[44px] w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70",
          "[font-variant-numeric:tabular-nums]",
          className,
        )}
      />
    );
  },
);
NumberInput.displayName = "NumberInput";
