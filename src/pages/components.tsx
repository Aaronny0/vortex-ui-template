import { useState } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { StatusBadge } from "@/components/data-display/status-badge";
import { Money } from "@/components/data-display/money";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Combobox } from "@/components/ui/combobox";
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { HelpTip } from "@/components/ui/help-tip";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";

const colors = ["primary", "accent", "secondary", "muted", "success", "warning", "destructive", "info", "border"];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader><CardTitle>{title}</CardTitle></CardHeader>
      <CardContent className="flex flex-wrap items-center gap-3">{children}</CardContent>
    </Card>
  );
}

export function ComponentsPage() {
  const [city, setCity] = useState("");
  const [amount, setAmount] = useState("125000");
  return (
    <div className="space-y-6">
      <PageHeader title="Composants" />
      <Section title="Couleurs (tokens)">
        <div className="h-14 w-40 rounded-lg bg-[image:var(--brand-gradient)]" title="--brand-gradient" />
        {colors.map((color) => (
          <div key={color} className="space-y-1 text-center text-xs">
            <div className="size-14 rounded-lg border border-border" style={{ background: `var(--${color})` }} />
            <code>--{color}</code>
          </div>
        ))}
      </Section>
      <Section title="Boutons">
        <Button variant="brand">Brand</Button>
        <Button>Défaut</Button>
        <Button variant="secondary">Secondaire</Button>
        <Button variant="outline">Contour</Button>
        <Button variant="ghost">Discret</Button>
        <Button variant="destructive">Supprimer</Button>
        <Button variant="link">Lien</Button>
        <Button size="sm">Petit</Button>
        <Button disabled>Désactivé</Button>
      </Section>
      <Section title="Badges et statuts">
        {(["default", "secondary", "outline", "success", "warning", "destructive", "info"] as const).map((variant) => (
          <Badge key={variant} variant={variant}>{variant}</Badge>
        ))}
        {["paid", "credit", "draft", "refunded", "partially_refunded", "open"].map((value) => <StatusBadge key={value} value={value} />)}
      </Section>
      <Section title="Champs">
        <div className="grid w-full gap-4 sm:grid-cols-3">
          <div className="space-y-2"><Label htmlFor="c-input">Texte <HelpTip label="Texte" text="Une aide contextuelle au toucher ou au clic." /></Label><Input id="c-input" placeholder="Saisir…" /></div>
          <div className="space-y-2"><Label htmlFor="c-amount">Montant</Label><NumberInput id="c-amount" value={amount} onValueChange={setAmount} /></div>
          <div className="space-y-2"><Label htmlFor="c-city">Recherche tolérante</Label><Combobox id="c-city" value={city} onChange={setCity} options={["Abidjan", "Dakar", "Bamako", "Lomé", "Cotonou", "Ouagadougou"]} placeholder="Choisir une ville…" /></div>
        </div>
        <label className="flex items-center gap-2"><Checkbox defaultChecked /> Case à cocher</label>
        <label className="flex items-center gap-2"><Switch defaultChecked /> Interrupteur</label>
        <Money value={1250000} className="text-xl font-bold" />
      </Section>
      <Section title="Dialogues et notifications">
        <Dialog>
          <DialogTrigger asChild><Button variant="outline">Ouvrir un dialogue</Button></DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Titre du dialogue</DialogTitle><DialogDescription>Une description courte de l’action.</DialogDescription></DialogHeader>
            <DialogBody><Input aria-label="Exemple" placeholder="Champ d’exemple" /></DialogBody>
            <DialogFooter><Button>Valider</Button></DialogFooter>
          </DialogContent>
        </Dialog>
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="destructive"><Trash2 /> Confirmation</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader><AlertDialogTitle>Supprimer cet élément ?</AlertDialogTitle><AlertDialogDescription>Cette action est définitive.</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter><AlertDialogCancel>Annuler</AlertDialogCancel><AlertDialogAction>Supprimer</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button variant="outline" onClick={() => toast.success("Enregistré avec succès")}>Toast succès</Button>
        <Button variant="outline" onClick={() => toast.error("Une erreur est survenue")}>Toast erreur</Button>
      </Section>
      <Section title="Chargement">
        <div className="w-full space-y-2"><Skeleton className="h-6 w-1/3" /><Skeleton className="h-4 w-2/3" /><Skeleton className="h-4 w-1/2" /></div>
      </Section>
    </div>
  );
}
