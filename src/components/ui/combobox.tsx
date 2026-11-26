"use client";

import { useId, useState } from "react";
import { Command } from "cmdk";
import { Check, ChevronsUpDown, Plus, Search } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { searchKey, searchScore } from "@/lib/text-search";
import { cn } from "@/lib/utils";

interface ComboboxProps {
  id?: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  /** Autorise une valeur hors liste (« Utiliser « … » »). */
  allowCustom?: boolean;
  required?: boolean;
  /** Libellé affiché pour la valeur vide (ex. « Aucun »). */
  emptyLabel?: string;
  /** Libellé affiché pour une valeur (identifiant → nom) ; la recherche porte sur ce libellé. */
  labelOf?: (value: string) => string;
  /** Pertinence supplémentaire d'un libellé pour la saisie (0 = ne correspond pas) : variations et abréviations propres au champ. */
  rank?: (query: string, label: string) => number;
  /** Image affichée devant une option (adresse relative), si elle en a une. */
  iconOf?: (value: string) => string | undefined;
}

/** Liste filtrable au clavier : on tape pour filtrer, Entrée ou clic pour choisir ; saisie libre si `allowCustom`. */
export function Combobox({ id, value, options, onChange, placeholder = "Sélectionner…", searchPlaceholder = "Rechercher…", allowCustom, required, emptyLabel, labelOf, rank, iconOf }: ComboboxProps) {
  const [open, setOpen] = useState(false);
  // Liste rattachée au champ (aria-controls) : même identifiant pour le déclencheur et le contenu.
  const listId = useId();
  const [search, setSearch] = useState("");
  const typed = search.trim();
  // Une saisie qui ne diffère d'une valeur que par la casse, les accents ou les espaces n'est pas proposée en saisie libre.
  const exists = !!typed && options.some((option) => searchKey(option) === searchKey(typed) || (labelOf ? searchKey(labelOf(option)) === searchKey(typed) : false));
  const choose = (next: string) => {
    onChange(next);
    setSearch("");
    setOpen(false);
  };
  const label = (option: string) => (option === "" ? emptyLabel ?? "Aucun" : labelOf ? labelOf(option) : option);

  return (
    // modal : la liste devient la couche active, sinon le piège de focus d'une fenêtre modale la refermerait.
    <Popover modal open={open} onOpenChange={(next) => { setOpen(next); if (!next) setSearch(""); }}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-required={required}
          className="flex h-11 w-full items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-left text-sm outline-none transition-colors hover:border-ring/60 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className={cn("truncate", !value && !emptyLabel && "text-muted-foreground")}>{value ? label(value) : emptyLabel ?? placeholder}</span>
          <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </PopoverTrigger>
      <PopoverContent id={listId} align="start" className="z-[60] w-(--radix-popover-trigger-width) min-w-56 p-0">
        <Command
          loop
          className="overflow-hidden rounded-md"
          // Recherche tolérante (accents, casse, espaces, par morceaux) sur le libellé affiché. Les valeurs de la liste passent
          // avant la saisie libre : Entrée choisit « Samsung » quand on tape « sa ».
          filter={(item, query, keywords) => (item.startsWith("__custom__") ? 0.01 : Math.max(searchScore(query, keywords?.join(" ") ?? item), rank?.(query, keywords?.join(" ") ?? item) ?? 0))}
        >
          <div className="flex items-center gap-2 border-b border-border px-3">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <Command.Input
              value={search}
              onValueChange={setSearch}
              placeholder={searchPlaceholder}
              className="h-10 min-h-0 w-full border-0 bg-transparent p-0 text-sm shadow-none outline-none ring-0 placeholder:text-muted-foreground focus:border-0 focus:shadow-none focus:ring-0"
            />
          </div>
          <Command.List className="max-h-64 overflow-y-auto p-1">
            <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">Aucun résultat.</Command.Empty>
            {options.map((option) => (
              <Command.Item
                key={option || "__empty__"}
                value={`option:${option}`}
                keywords={[label(option)]}
                onSelect={() => choose(option)}
                className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-2 text-sm outline-none data-[selected=true]:bg-muted data-[selected=true]:text-foreground"
              >
                <Check className={cn("size-4", value === option ? "opacity-100 text-primary" : "opacity-0")} />
                {iconOf?.(option) ? <img src={iconOf(option)} alt="" loading="lazy" className="size-8 shrink-0 rounded-sm object-cover" /> : null}
                {label(option)}
              </Command.Item>
            ))}
            {allowCustom && typed && !exists ? (
              <Command.Item
                value={`__custom__ ${typed}`}
                onSelect={() => choose(typed)}
                forceMount
                className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-2 text-sm text-primary outline-none data-[selected=true]:bg-muted"
              >
                <Plus className="size-4" /> Utiliser « {typed} »
              </Command.Item>
            ) : null}
          </Command.List>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
