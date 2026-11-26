import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "@/lib/link";
import { navigate } from "@/lib/navigation";
import { BrandWordmark } from "@/components/layout/app-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** Page de connexion (démo) : branchez votre fournisseur d’authentification dans onSubmit. */
export function LoginPage() {
  const [error, setError] = useState("");
  return (
    <div className="grid min-h-screen place-items-center bg-[image:var(--brand-gradient-soft)] px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <BrandWordmark className="text-5xl text-foreground" />
          <p className="mt-2 text-muted-foreground">Votre activité, en toute clarté.</p>
        </div>
        <Card>
          <CardContent className="p-6 sm:p-8">
            <form
              noValidate
              className="space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                const data = new FormData(event.currentTarget);
                if (!data.get("email") || !data.get("password")) return setError("Renseignez l’adresse e-mail et le mot de passe.");
                navigate("/");
              }}
            >
              <h1 className="text-2xl font-bold tracking-tight">Connexion</h1>
              {error && <p role="alert" className="rounded-md bg-destructive-background px-3 py-2 text-sm text-destructive">{error}</p>}
              <div className="space-y-2">
                <Label htmlFor="email">Adresse e-mail</Label>
                <Input id="email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input id="password" name="password" type="password" autoComplete="current-password" />
              </div>
              <Button type="submit" variant="brand" className="w-full">Se connecter <ArrowRight /></Button>
              <p className="text-center text-sm text-muted-foreground">
                Pas encore de compte ? <Link href="/" className="font-semibold text-primary underline-offset-4 hover:underline">Voir la démo</Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
