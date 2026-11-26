import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { navigate } from "@/lib/navigation";

// Lien interne (interface proche de next/link) : navigation sans rechargement, comportement natif conservé
// pour les clics modifiés, les nouveaux onglets, les ancres et les liens externes.
type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; replace?: boolean };

const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, replace, onClick, target, ...props }, ref) {
  function handle(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if ((target && target !== "_self") || props.download !== undefined) return;
    const url = new URL(href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;
    event.preventDefault();
    navigate(url.pathname + url.search + url.hash, replace);
  }
  return <a ref={ref} href={href} target={target} onClick={handle} {...props} />;
});

export default Link;
