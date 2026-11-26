// Thème clair ou sombre de l'espace de travail : préférence mémorisée sur l'appareil (localStorage), classe `dark` sur <html>.
// Le thème sombre ne s'applique qu'à l'application (`html.dark:has(.claude-workspace)`) : connexion et site public restent clairs
// (design system, D14). Sans préférence enregistrée : thème clair.
import { useCallback, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";
export const THEME_STORAGE_KEY = "vortex-ui-theme";
const listeners = new Set<() => void>();

/** Préférence lue telle quelle ; toute autre valeur (absente, corrompue, stockage bloqué) donne le thème clair. */
export function readTheme(storage: Pick<Storage, "getItem"> | undefined = globalThis.localStorage): Theme {
  try {
    return storage?.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(theme: Theme, root: { classList: DOMTokenList } | undefined = globalThis.document?.documentElement) {
  root?.classList.toggle("dark", theme === "dark");
}

export function setTheme(theme: Theme) {
  try {
    globalThis.localStorage?.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Stockage bloqué (navigation privée) : le thème s'applique pour la session en cours seulement.
  }
  applyTheme(theme);
  current = theme;
  for (const listener of listeners) listener();
}

let current: Theme = readTheme();

export function useTheme() {
  const theme = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => current,
    () => "light" as Theme,
  );
  const toggle = useCallback(() => setTheme(current === "dark" ? "light" : "dark"), []);
  return { theme, toggle };
}
