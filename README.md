<div align="center">

<img src="public/brand-mark.svg" width="72" alt="" />

# Vortex UI

**Un template SaaS / dashboard prêt à l'emploi : React 19 · Tailwind CSS v4 · Radix UI · Vite.**
Le design system complet de Vortex (application de gestion commerciale), extrait et rendu réutilisable pour vos propres sites.

Thème clair et sombre · Responsive (mobile → 4K) · Accessible (clavier, focus, cibles 44 px, `prefers-reduced-motion`) · 100 % français

<img src="docs/dashboard.png" alt="Tableau de bord Vortex UI" width="100%" />

</div>

## ✨ Ce qui est inclus

- **Shell d'application** : sidebar à deux niveaux (rail de sections 68 px + panneau de liens 244 px, repliable), barre supérieure, recherche « Aller à… », barre de navigation mobile + menu en panneau.
- **Pages modèles** : tableau de bord (KPI, histogramme, classement), liste filtrable (onglets, recherche, filtres, statuts), formulaire de paramètres (onglets, validation), état vide « première utilisation », connexion, galerie de composants.
- **30+ composants** (`src/components/ui`) : Button (dont la variante `brand` en dégradé), Card, Badge, Dialog, AlertDialog, Sheet, Drawer, DropdownMenu, Select, Combobox (recherche tolérante aux accents), NumberInput (séparateurs de milliers), Switch, Checkbox, Tabs, Table, Tooltip, HelpTip, Pagination, SegmentedControl, FilterChip, SearchInput, Skeleton, Toaster…
- **Affichage de données** (`src/components/data-display`) : SummaryStrip (bande de KPI), ListCard + ListTabs, StatusBadge (ton inféré), EmptyState (3 variantes), FilterSheet, Money (formatage `Intl`, FCFA par défaut).
- **Tokens de design** (`src/styles/tokens.css`) : couleurs sémantiques, dégradé de marque violet `#9b4dff` → bleu `#2f8bff`, rayons, ombres, échelle typographique, durées d'animation — exposés à Tailwind via `@theme`.
- **Zéro backend** : un mini-routeur sans dépendance (`src/lib/navigation.ts`) que vous pouvez remplacer par TanStack Router, React Router ou Next.js.

## 🚀 Démarrer

```bash
git clone https://github.com/Aaronny0/vortex-ui-template.git
cd vortex-ui-template
pnpm install   # ou npm install / yarn
pnpm dev
```

Puis ouvrez http://localhost:5173. `pnpm build` produit un site statique dans `dist/`.

## 🖼️ Aperçus

| Sombre | Liste |
| --- | --- |
| <img src="docs/dashboard-dark.png" alt="Tableau de bord, thème sombre" /> | <img src="docs/orders.png" alt="Liste des commandes" /> |
| **Composants** | **Connexion** |
| <img src="docs/components-dark.png" alt="Galerie de composants" /> | <img src="docs/login.png" alt="Page de connexion" /> |

<p align="center"><img src="docs/mobile.png" alt="Version mobile" width="280" /></p>

## 🎨 Personnaliser

| Je veux… | Fichier |
| --- | --- |
| Changer les couleurs / la marque | `src/styles/tokens.css` (+ variantes sombres dans `src/styles/claude-product.css`) |
| Modifier le menu | `src/app/navigation.ts` |
| Ajouter une page | créer `src/pages/ma-page.tsx` puis l'enregistrer dans `src/App.tsx` |
| Remplacer le logo | `public/brand-icon.svg`, `public/brand-mark.svg`, `src/components/layout/app-logo.tsx` |
| Brancher un vrai routeur | `src/lib/link.tsx` et `src/lib/navigation.ts` (interface proche de `next/link`) |

Règles d'usage du design system :
- **une seule** action `brand` (dégradé) par écran, les autres en `default` / `outline` ;
- les couleurs passent toujours par les tokens (`bg-primary`, `text-muted-foreground`, `var(--success)`…), jamais en dur ;
- chaque liste a un état vide propre (`EmptyState`) et un état « aucun résultat » ;
- cibles tactiles de 44 px minimum, focus visible, libellés sur tous les champs.

## 📁 Structure

```
src/
├── app/            shell, sidebar, navigation, données de démo
├── pages/          pages modèles
├── components/
│   ├── ui/            primitives (Radix + cva)
│   ├── data-display/  KPI, listes, statuts, états vides
│   └── layout/        en-tête de page, logo, conteneur, bascule de thème
├── lib/            utilitaires (cn, thème, format, recherche, routeur)
└── styles/         tokens et feuilles du design system
```

## 🤝 Contribuer

Les issues et pull requests sont les bienvenues. Si ce template vous fait gagner du temps, **une ⭐ aide beaucoup** !

## 📄 Licence

[MIT](LICENSE). Polices sous SIL Open Font License 1.1 (`public/fonts`).
