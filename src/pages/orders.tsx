import { useMemo, useState } from "react";
import { Download, Plus } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { ListCard, ListTabs } from "@/components/data-display/list-card";
import { StatusBadge } from "@/components/data-display/status-badge";
import { Money } from "@/components/data-display/money";
import { EmptyState } from "@/components/data-display/empty-state";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { FilterChip, ClearFiltersButton } from "@/components/ui/filter-chip";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatListDate } from "@/lib/format";
import { orders } from "@/app/data";

export function OrdersPage() {
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [creditOnly, setCreditOnly] = useState(false);
  const rows = useMemo(
    () =>
      orders.filter(
        (order) =>
          (tab === "all" || (tab === "paid" ? order.status === "paid" : order.status !== "paid")) &&
          (!creditOnly || order.status === "credit") &&
          `${order.id} ${order.customer}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [tab, query, creditOnly],
  );
  const filtered = Boolean(query) || creditOnly;
  return (
    <div className="space-y-6">
      <PageHeader
        title="Commandes"
        primaryAction={<Button variant="brand" onClick={() => toast.success("Commande créée (démo)")}><Plus /> Nouvelle commande</Button>}
        secondaryActions={[{ label: "Exporter", icon: Download, onSelect: () => toast("Export lancé (démo)") }]}
      />
      <ListCard
        tabs={
          <ListTabs
            aria-label="Statut"
            value={tab}
            onValueChange={setTab}
            items={[
              { value: "all", label: "Toutes", count: orders.length },
              { value: "paid", label: "Payées", count: orders.filter((o) => o.status === "paid").length },
              { value: "other", label: "À suivre", count: orders.filter((o) => o.status !== "paid").length, tone: "warning" },
            ]}
          />
        }
      >
        <div className="flex flex-wrap items-center gap-2 p-4">
          <SearchInput className="max-w-xs" placeholder="Référence ou client…" aria-label="Rechercher" value={query} onChange={(event) => setQuery(event.target.value)} />
          <FilterChip pressed={creditOnly} onPressedChange={setCreditOnly}>À crédit</FilterChip>
          {filtered && <ClearFiltersButton onClick={() => { setQuery(""); setCreditOnly(false); }} />}
        </div>
        {rows.length ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Référence</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-semibold">{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell className="text-muted-foreground">{formatListDate(order.date)}</TableCell>
                  <TableCell><StatusBadge value={order.status} /></TableCell>
                  <TableCell className="text-right"><Money value={order.total} className="font-semibold" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <EmptyState kind="no-results" title="Aucune commande ne correspond" description="Modifiez la recherche ou les filtres." onClearFilters={() => { setQuery(""); setCreditOnly(false); }} />
        )}
      </ListCard>
    </div>
  );
}
