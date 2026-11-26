import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function SettingsPage() {
  const [name, setName] = useState("Mon entreprise");
  const [error, setError] = useState("");
  return (
    <div className="space-y-6">
      <PageHeader title="Paramètres" />
      <Tabs defaultValue="company">
        <TabsList>
          <TabsTrigger value="company">Entreprise</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        <TabsContent value="company">
          <Card className="max-w-2xl">
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                if (!name.trim()) return setError("Le nom est obligatoire.");
                setError("");
                toast.success("Paramètres enregistrés");
              }}
            >
              <CardHeader>
                <CardTitle>Informations de l’entreprise</CardTitle>
                <CardDescription>Elles apparaissent sur les factures et les reçus.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="name">Nom</Label>
                  <Input id="name" value={name} onChange={(event) => setName(event.target.value)} aria-invalid={!!error} aria-describedby={error ? "name-error" : undefined} />
                  {error && <p id="name-error" className="text-sm text-destructive">{error}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" type="tel" placeholder="+225 07 00 00 00 00" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Devise</Label>
                  <Select defaultValue="XOF">
                    <SelectTrigger id="currency"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="XOF">Franc CFA (XOF)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      <SelectItem value="USD">Dollar (USD)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="footer">Mention de bas de facture</Label>
                  <Textarea id="footer" placeholder="Merci pour votre confiance." />
                </div>
              </CardContent>
              <CardFooter className="justify-end gap-2">
                <Button type="button" variant="outline">Annuler</Button>
                <Button type="submit">Enregistrer</Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>
        <TabsContent value="notifications">
          <Card className="max-w-2xl">
            <CardContent className="space-y-5 p-6">
              {["Alertes de stock", "Résumé quotidien", "Paiements reçus"].map((label, index) => (
                <div key={label} className="flex items-center justify-between gap-4">
                  <Label htmlFor={`n${index}`}>{label}</Label>
                  <Switch id={`n${index}`} defaultChecked={index !== 1} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
