# Site ODIA SERVICES PLUS

Next.js (App Router), TypeScript, Tailwind CSS. Node 20.9 ou plus récent.

## Lancer

    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

Vérifications : `npm run typecheck` et `npm run lint`.

## Modifier le contenu

| Quoi | Fichier |
|---|---|
| Coordonnées, WhatsApp, réseaux sociaux | `src/data/contact.ts` |
| Réalisations (ordre, titres, catégories) | `src/data/portfolio.ts` |
| Services / supports | `src/data/services.ts`, `src/data/products.ts` |
| Images / vidéos | `src/assets/realisations/`, `public/videos/` |
| Logo | `src/components/layout/Logo.tsx`, `src/app/icon.svg` |

Ajouter une réalisation : déposer l'image, l'importer dans `portfolio.ts`, ajouter une ligne au tableau `works`.

## À confirmer avec la cliente AVANT la mise en ligne

- [ ] Autorisation de montrer les visages, noms complets (tee-shirts de Noël, peut-être des enfants), prénoms, numéros de clients et marques visibles
- [ ] Accord pour le portrait et la légende « Odile GNANSOUNOU, responsable »
- [ ] Textes rédigés pour le site : présentation, vision, approche, engagement, description des services et des étapes
- [ ] Prestations d'imprimerie affichées (bâches, kakémonos, badges), déduites des médias
- [ ] Titres et catégories des réalisations (casquette, bics, gourde classés en sérigraphie)
- [ ] 01 60 06 02 87 bien actif sur WhatsApp
- [ ] Logo définitif et comptes de réseaux sociaux

## Médias non publiés

- Vidéo imprimerie 03 (cadres) : une bannière d'une autre enseigne semble visible, origine à confirmer.
- Vidéo sérigraphie 05 : effets chargés, mêmes tee-shirts que la 06.

## Déploiement

Importer le projet sur un hébergeur compatible Next.js (Vercel par exemple) et définir
`NEXT_PUBLIC_SITE_URL` avec l'adresse réelle (voir `.env.example`), puis relancer le build.
Sans cette variable, le sitemap et l'aperçu de partage pointent vers localhost.

## Formulaire

Aucun serveur de réception : le formulaire prépare un message WhatsApp ou e-mail que le visiteur envoie lui-même.
Un envoi direct depuis le site demanderait un service d'e-mail et une protection anti-abus.

## Animations

- Durées et courbe : variables `--ease`, `--t-fast`, `--t-reveal` et bloc « Motion » de `src/app/globals.css`.
- Révélations au défilement : attribut `data-reveal` (`title`, `wipe-right`, `wipe-left`).
- Filtres et visionneuse : View Transitions (`src/lib/transition.ts`). Sans prise en charge, le changement est instantané.
- Tout mouvement est désactivé si le système demande de réduire les animations.
- Aucune bibliothèque d'animation ajoutée.
