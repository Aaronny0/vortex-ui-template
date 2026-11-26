import { ArrowUpRight, Package, ShoppingCart, TrendingUp, Users } from "lucide-react";
import Link from "@/lib/link";
import { PageHeader } from "@/components/layout/page-header";
import { SummaryItem, SummaryStrip } from "@/components/data-display/summary-strip";
import { StatusBadge } from "@/components/data-display/status-badge";
import { Money } from "@/components/data-display/money";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { useState } from "react";
import { orders, topProducts, weekly } from "@/app/data";

export function DashboardPage() {
  const [period, setPeriod] = useState<"day" | "week" | "month">("week");
  const max = Math.max(...weekly.map((d) => d.value));
  return (
    <div className="space-y-6">
      <PageHeader
        title="Bonjour, Alex"
        description="Vue d’ensemble de l’activité"
        primaryAction={<Button variant="brand" asChild><Link href="/orders"><ShoppingCart /> Nouvelle commande</Link></Button>}
      />
      <SegmentedControl aria-label="Période" value={period} onValueChange={setPeriod} options={[{ value: "day", label: "Aujourd’hui" }, { value: "week", label: "7 jours" }, { value: "month", label: "30 jours" }]} />
      <SummaryStrip aria-label="Synthèse">
        <SummaryItem label="Chiffre d’affaires" icon={TrendingUp} money={1021400} meta="+12 % vs période précédente" />
        <SummaryItem label="Commandes" icon={ShoppingCart} value="148" meta="dont 6 à crédit" />
        <SummaryItem label="Nouveaux clients" icon={Users} value="23" />
        <SummaryItem label="Alertes de stock" icon={Package} value="3" tone="warning" meta="sous le seuil" />
      </SummaryStrip>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Ventes de la semaine</CardTitle>
            <CardDescription>En milliers de FCFA</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-56 items-end gap-3" role="img" aria-label="Histogramme des ventes de la semaine">
              {weekly.map((day) => (
                <div key={day.label} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-semibold tabular-nums text-muted-foreground">{day.value}</span>
                  <div className="w-full rounded-t-md bg-[image:var(--brand-gradient)]" style={{ height: `${(day.value / max) * 170}px`, opacity: 0.35 + (day.value / max) * 0.65 }} />
                  <span className="text-xs text-muted-foreground">{day.label}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Meilleures ventes</CardTitle>
            <CardDescription>Unités vendues sur la période</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topProducts.map((product) => (
              <div key={product.name} className="space-y-1.5">
                <div className="flex justify-between text-sm"><span className="font-medium">{product.name}</span><span className="tabular-nums text-muted-foreground">{product.sold}</span></div>
                <div className="h-2 rounded-full bg-muted"><div className="h-2 rounded-full bg-primary" style={{ width: `${product.share}%` }} /></div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Dernières commandes</CardTitle>
          <Button variant="ghost" size="sm" asChild><Link href="/orders">Tout voir <ArrowUpRight /></Link></Button>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {orders.slice(0, 4).map((order) => (
            <div key={order.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate font-semibold">{order.customer}</p>
                <p className="text-xs text-muted-foreground">{order.id} · {order.items} article(s)</p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge value={order.status} />
                <Money value={order.total} className="font-semibold" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
