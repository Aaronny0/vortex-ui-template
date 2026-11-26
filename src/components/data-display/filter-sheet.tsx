"use client";

import * as React from "react";
import { ArrowDownAZ, ArrowUpAZ, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import styles from "./filter-sheet.module.css";

interface FilterSheetProps {
  /** Nombre de filtres actifs, affiché en pastille sur le bouton. */
  activeCount: number;
  /** Remet les filtres à zéro ; le bouton « Réinitialiser » n'apparaît que si au moins un filtre est actif. */
  onReset?: () => void;
  /** Nombre de résultats avec les réglages actuels, annoncé dans l'en-tête et le bouton de validation. */
  resultCount?: number;
  title?: string;
  className?: string;
  /** Contenu de la feuille ; la forme fonction reçoit `close` pour fermer avant une action (export…). */
  children: React.ReactNode | ((api: { close: () => void }) => React.ReactNode);
}

/**
 * Motif mobile « Filtrer » : un seul bouton (sous 768 px) regroupe filtres, tri et export dans une feuille basse.
 * Le bouton porte le nombre de filtres actifs. Sur ordinateur, la page garde ses filtres en ligne : ce composant
 * se masque à partir de 768 px. Radix Dialog : Échap ferme, le focus est piégé puis rendu au bouton.
 */
function FilterSheet({ activeCount, onReset, resultCount, title = "Filtrer", className, children }: FilterSheetProps) {
  const [open, setOpen] = React.useState(false);
  const close = React.useCallback(() => setOpen(false), []);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className={cn(styles.trigger, "md:hidden", className)}
          aria-label={activeCount ? `${title}, ${activeCount} filtre${activeCount > 1 ? "s" : ""} actif${activeCount > 1 ? "s" : ""}` : title}
          data-filter-sheet-trigger=""
        >
          <SlidersHorizontal aria-hidden="true" />
          {title}
          {activeCount ? <span className={styles.badge} aria-hidden="true">{activeCount}</span> : null}
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className={cn(styles.content, "p-0 overflow-hidden")} data-filter-sheet="">
        <div className={styles.handle} aria-hidden="true" />
        <div className={styles.header}>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription aria-live="polite">
            {resultCount === undefined ? "Affinez la liste." : `${resultCount} résultat${resultCount > 1 ? "s" : ""}`}
          </SheetDescription>
        </div>
        <div className={styles.body}>{typeof children === "function" ? children({ close }) : children}</div>
        <div className={styles.footer}>
          {onReset && activeCount ? (
            <Button type="button" variant="outline" className={styles.reset} onClick={onReset}>Réinitialiser</Button>
          ) : null}
          <SheetClose asChild>
            <Button type="button" className={styles.apply}>
              {resultCount === undefined ? "Terminé" : `Voir ${resultCount} résultat${resultCount > 1 ? "s" : ""}`}
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}

/** Groupe titré à l'intérieur de la feuille (« Statut », « Période », « Trier par »…). */
function FilterSection({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  const id = React.useId();
  return (
    <div role="group" aria-labelledby={id} className={cn(styles.section, className)}>
      <p id={id} className={styles.sectionLabel}>{label}</p>
      {children}
    </div>
  );
}

/** Rangée de puces (FilterChip, SegmentedControl…) qui passe à la ligne au lieu de déborder. */
function FilterChoices({ children }: { children: React.ReactNode }) {
  return <div className={styles.choices}>{children}</div>;
}

interface SortValue { id: string; desc: boolean }

/** Tri mobile : critère + sens. Les libellés d'accessibilité reprennent ceux du tri historique de DataTable. */
function FilterSort({ name, options, value, onChange }: { name: string; options: { id: string; label: string }[]; value: SortValue; onChange: (next: SortValue) => void }) {
  const Icon = value.desc ? ArrowDownAZ : ArrowUpAZ;
  return (
    <div className={styles.sort}>
      <Select value={value.id || "none"} onValueChange={(next) => onChange({ id: next === "none" ? "" : next, desc: next === value.id ? value.desc : false })}>
        <SelectTrigger aria-label={`Trier ${name}`} className="min-h-11 flex-1"><SelectValue placeholder="Trier" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="none">Ordre par défaut</SelectItem>
          {options.map((option) => <SelectItem key={option.id} value={option.id}>{option.label}</SelectItem>)}
        </SelectContent>
      </Select>
      <Button type="button" variant="outline" disabled={!value.id} aria-label={`Inverser le tri ${name}`} onClick={() => onChange({ ...value, desc: !value.desc })}>
        <Icon aria-hidden="true" /> {value.desc ? "Décroissant" : "Croissant"}
      </Button>
    </div>
  );
}

/** Compare deux valeurs de tri : nombres numériquement, texte selon la langue française. */
const collator = new Intl.Collator("fr", { sensitivity: "base", numeric: true });
function compareSortValues(a: string | number, b: string | number) {
  return typeof a === "number" && typeof b === "number" ? a - b : collator.compare(String(a), String(b));
}

/** Trie une copie de `rows` selon `sort` ; sans critère, l'ordre d'origine est conservé. */
function sortRows<T>(rows: T[], sort: SortValue, getValue: (row: T, id: string) => string | number) {
  if (!sort.id) return rows;
  return [...rows].sort((a, b) => (sort.desc ? -1 : 1) * compareSortValues(getValue(a, sort.id), getValue(b, sort.id)));
}

export { FilterSheet, FilterSection, FilterChoices, FilterSort, compareSortValues, sortRows };
export type { SortValue, FilterSheetProps };
