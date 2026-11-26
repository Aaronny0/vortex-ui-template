import { useEffect, useState, type ReactNode } from "react";
import { Bell, Menu } from "lucide-react";
import Link from "@/lib/link";
import { cn } from "@/lib/utils";
import { AppLogo } from "@/components/layout/app-logo";
import { PageContainer } from "@/components/layout/page-container";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { AppSidebar, SidebarNavigation } from "./sidebar";
import { allItems, isActive, navigation } from "./navigation";

export function Shell({ path, children }: { path: string; children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => setMobileOpen(false), [path]);
  const page = allItems.find((item) => isActive(path, item.path));

  return (
    <div className="claude-workspace min-h-screen bg-background text-foreground">
      <a className="skip-link" href="#main">Aller au contenu</a>
      <AppSidebar path={path} collapsed={collapsed} onCollapsedChange={setCollapsed} />

      <div className={cn("claude-frame min-h-screen pb-[calc(72px+env(safe-area-inset-bottom))] transition-[padding] duration-200 lg:pb-0", collapsed ? "lg:pl-[68px]" : "lg:pl-[312px]")}>
        <header className="vortex-topbar sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border/80 bg-card px-3 sm:px-5 lg:h-16 xl:px-7">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <AppLogo href="/" compact className="lg:hidden" />
            <nav aria-label="Fil d’Ariane" className="min-w-0 truncate text-sm text-muted-foreground">
              Mon entreprise <span aria-hidden="true">/</span> <strong className="font-semibold text-foreground">{page?.label ?? "Page"}</strong>
            </nav>
          </div>
          <ThemeToggle />
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell />
          </Button>
        </header>

        <main id="main" data-qa="workspace-main" className="min-h-[calc(100vh-120px)]">
          <PageContainer>{children}</PageContainer>
        </main>
      </div>

      {/* Barre du bas (< 1024 px) : sections principales + menu complet dans un panneau. */}
      <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] lg:hidden">
        {navigation.slice(0, 4).map((section) => {
          const target = section.items[0];
          const current = section.items.some((item) => isActive(path, item.path));
          return (
            <Link key={section.title} href={target.path} aria-current={current ? "page" : undefined} className={cn("flex min-h-[60px] flex-col items-center justify-center gap-1 text-[11px] font-semibold", current ? "text-primary" : "text-muted-foreground")}>
              <section.icon size={20} />
              {section.short}
            </Link>
          );
        })}
        <button type="button" onClick={() => setMobileOpen(true)} className="flex min-h-[60px] flex-col items-center justify-center gap-1 text-[11px] font-semibold text-muted-foreground">
          <Menu size={20} />
          Menu
        </button>
      </nav>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-[312px] max-w-[90vw] p-0">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SidebarNavigation path={path} onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
      <Toaster />
    </div>
  );
}
