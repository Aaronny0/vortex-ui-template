import { useRef, useState } from "react";
import { ChevronsUpDown, PanelLeftClose, PanelLeftOpen, Plus, Search } from "lucide-react";
import Link from "@/lib/link";
import { AppLogo } from "@/components/layout/app-logo";
import { Dialog, DialogBody, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { allItems, isActive, navigation } from "./navigation";
import styles from "@/components/layout/sidebar.module.css";

interface SidebarNavigationProps {
  path: string;
  compact?: boolean;
  onNavigate?: () => void;
  onCollapsedChange?: (collapsed: boolean) => void;
}

export function SidebarNavigation({ path, compact = false, onNavigate, onCollapsedChange }: SidebarNavigationProps) {
  const current = Math.max(0, navigation.findIndex((section) => section.items.some((item) => isActive(path, item.path))));
  const [selection, setSelection] = useState<{ path: string; index: number } | null>(null);
  const active = selection?.path === path ? selection.index : current;
  const section = navigation[active];
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  const results = allItems.filter((item) => item.label.toLocaleLowerCase("fr").includes(query.trim().toLocaleLowerCase("fr")));

  return (
    <div className={styles.navigation} data-compact={compact}>
      <div className={styles.rail}>
        <AppLogo href="/" compact className={styles.logo} />
        <Link className={styles.quickSale} href="/orders" onClick={onNavigate} aria-label="Nouvelle commande">
          <Plus size={20} />
        </Link>
        {navigation.map(({ icon: Icon, title, short }, index) => (
          <button
            key={title}
            type="button"
            className={styles.section}
            data-active={active === index}
            aria-label={title}
            aria-pressed={active === index}
            onClick={() => {
              setSelection({ path, index });
              onCollapsedChange?.(false);
            }}
          >
            <Icon size={20} />
            <span>{short}</span>
          </button>
        ))}
        <div className={styles.railBottom}>
          {onCollapsedChange && (
            <button type="button" onClick={() => onCollapsedChange(!compact)} aria-label={compact ? "Déployer la barre latérale" : "Réduire la barre latérale"}>
              {compact ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
            </button>
          )}
          <span className={styles.avatar} title="Alex Martin">AM</span>
        </div>
      </div>
      {!compact && (
        <div className={styles.panel}>
          <div className={styles.panelTop}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button type="button" className={styles.organization} aria-label="Changer d’espace">
                  <img src="/brand-icon.svg" alt="" width={28} height={28} className="shrink-0 rounded-md" />
                  <span>
                    <strong>Mon entreprise</strong>
                    <small><i />Boutique principale</small>
                  </span>
                  <ChevronsUpDown size={16} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Espaces</DropdownMenuLabel>
                <DropdownMenuItem>Mon entreprise ✓</DropdownMenuItem>
                <DropdownMenuItem>Deuxième société</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Créer un espace</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <button ref={trigger} type="button" className={styles.search} onClick={() => setSearchOpen(true)}>
              <Search size={15} />
              <span>Aller à…</span>
            </button>
          </div>
          <div className={styles.sectionHeading}>
            <h2>{section.title}</h2>
            <span>{section.items.length} écrans</span>
          </div>
          <nav aria-label="Navigation principale" className={styles.links}>
            {section.items.map(({ path: itemPath, label, icon: Icon, badge }) => (
              <Link key={itemPath} href={itemPath} onClick={onNavigate} aria-current={isActive(path, itemPath) ? "page" : undefined}>
                <Icon size={17} />
                <span>{label}</span>
                {badge ? <b>{badge}</b> : null}
              </Link>
            ))}
          </nav>
          <div className={styles.user}>
            <span>
              <strong>Alex Martin</strong>
              <small>Propriétaire</small>
            </span>
          </div>
        </div>
      )}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent
          className={styles.searchDialog}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
        >
          <DialogHeader>
            <DialogTitle>Aller à…</DialogTitle>
          </DialogHeader>
          <DialogBody className="space-y-4">
            <label className="sr-only" htmlFor="workspace-search">Écran</label>
            <input id="workspace-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nom de l’écran…" />
            <div className={styles.results}>
              {results.map((item) => (
                <Link key={item.path} href={item.path} onClick={() => { setSearchOpen(false); onNavigate?.(); }}>
                  {item.label}
                </Link>
              ))}
              {!results.length && <p>Aucun résultat.</p>}
            </div>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function AppSidebar({ collapsed, onCollapsedChange, path }: { collapsed: boolean; onCollapsedChange: (value: boolean) => void; path: string }) {
  return (
    <aside className={styles.sidebar} data-collapsed={collapsed}>
      <SidebarNavigation path={path} compact={collapsed} onCollapsedChange={onCollapsedChange} />
    </aside>
  );
}
