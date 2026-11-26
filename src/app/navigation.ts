import { BarChart3, FileText, LayoutDashboard, Package, Palette, Settings, ShoppingCart, Users, WalletCards, type LucideIcon } from "lucide-react";

export interface NavItem { path: string; label: string; icon: LucideIcon; badge?: number }
export interface NavSection { title: string; short: string; icon: LucideIcon; items: NavItem[] }

/** Navigation à deux niveaux : rail de sections (68 px) + panneau de liens (244 px). Adaptez librement. */
export const navigation: NavSection[] = [
  {
    title: "Accueil",
    short: "Accueil",
    icon: LayoutDashboard,
    items: [
      { path: "/", label: "Tableau de bord", icon: LayoutDashboard },
      { path: "/analytics", label: "Analyses", icon: BarChart3 },
    ],
  },
  {
    title: "Opérations",
    short: "Ventes",
    icon: ShoppingCart,
    items: [
      { path: "/orders", label: "Commandes", icon: ShoppingCart },
      { path: "/products", label: "Produits", icon: Package, badge: 3 },
      { path: "/customers", label: "Clients", icon: Users },
    ],
  },
  {
    title: "Finance",
    short: "Finance",
    icon: WalletCards,
    items: [{ path: "/invoices", label: "Factures", icon: FileText }],
  },
  {
    title: "Administration",
    short: "Admin",
    icon: Settings,
    items: [
      { path: "/settings", label: "Paramètres", icon: Settings },
      { path: "/components", label: "Composants", icon: Palette },
    ],
  },
];

export const allItems = navigation.flatMap((section) => section.items);

export function isActive(path: string, itemPath: string) {
  return itemPath === "/" ? path === "/" : path === itemPath || path.startsWith(`${itemPath}/`);
}
