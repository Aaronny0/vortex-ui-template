import { usePathname } from "@/lib/navigation";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Shell } from "@/app/shell";
import { DashboardPage } from "@/pages/dashboard";
import { OrdersPage } from "@/pages/orders";
import { SettingsPage } from "@/pages/settings";
import { ComponentsPage } from "@/pages/components";
import { EmptyPage } from "@/pages/empty";
import { LoginPage } from "@/pages/login";
import { allItems } from "@/app/navigation";

const pages: Record<string, () => React.ReactNode> = {
  "/": DashboardPage,
  "/orders": OrdersPage,
  "/settings": SettingsPage,
  "/components": ComponentsPage,
};

export function App() {
  const path = usePathname();
  if (path === "/login") return <LoginPage />;
  const Page = pages[path];
  const label = allItems.find((item) => item.path === path)?.label ?? "Page introuvable";
  return (
    <TooltipProvider>
      <Shell path={path}>{Page ? <Page /> : <EmptyPage title={label} />}</Shell>
    </TooltipProvider>
  );
}
