// Mini-routeur sans dépendance (History API). Remplaçable par TanStack Router, React Router, etc.
import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());
if (typeof window !== "undefined") window.addEventListener("popstate", notify);

export function navigate(href: string, replace = false) {
  history[replace ? "replaceState" : "pushState"](null, "", href);
  window.scrollTo({ top: 0 });
  notify();
}

export function usePathname() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => location.pathname,
    () => "/",
  );
}

export function useRouter() {
  return { push: (href: string) => navigate(href), replace: (href: string) => navigate(href, true), back: () => history.back() };
}
