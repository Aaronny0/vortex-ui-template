import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/data-display/empty-state";
import { Button } from "@/components/ui/button";

/** Écran vide « première utilisation » : modèle pour toute nouvelle liste. */
export function EmptyPage({ title }: { title: string }) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} />
      <EmptyState
        title={`Aucun élément dans « ${title} »`}
        description="Commencez par créer un premier élément ; il apparaîtra ici."
        actions={<Button variant="brand"><Plus /> Créer</Button>}
        steps={[
          { title: "Créez", description: "Ajoutez un premier élément depuis ce bouton." },
          { title: "Organisez", description: "Filtrez et triez la liste." },
          { title: "Analysez", description: "Retrouvez les chiffres dans le tableau de bord." },
        ]}
      />
    </div>
  );
}
