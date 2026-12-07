# Explore Algeria — Front-end uniquement

Prototype de site touristique « Explore Algeria » réalisé à partir du cahier de charge fourni dans `docs/`.

## Lancer le site

Aucune installation n'est nécessaire. Ouvrez `index.html` dans un navigateur, ou lancez un serveur local statique :

```bash
npx serve .
```

Les animations utilisent GSAP via CDN. Sans connexion, le site reste parfaitement lisible : seules les animations ne se déclenchent pas.

## Pages

| Fichier | Rôle |
| --- | --- |
| `index.html` | Accueil : hero, recherche rapide, destinations, régions, itinéraires, conseils |
| `destinations.html` | 9 fiches filtrables par région / expérience / durée |
| `destination.html?id=…` | Fiche détaillée (ex. `?id=ghardaia`), sources et destinations liées |
| `regions.html` | Centre, Ouest, Est, Sud |
| `itineraire.html` | 4 parcours thématiques avec timelines |
| `conseils.html` | Préparation, respect des lieux, sources officielles |
| `a-propos.html` | Positionnement, groupe, indicateurs |
| `contact.html` | Formulaire de démonstration (aucun envoi réel) |

## Structure des ressources

- `assets/css/style.css` — système de design (glassmorphism, ombres flottantes, transformations 3D, responsive, `prefers-reduced-motion`).
- `assets/js/data.js` — contenu éditorial des destinations et sources officielles.
- `assets/js/main.js` — header/footer partagés, navigation mobile, barre de progression, animations GSAP/ScrollTrigger, filtres, recherche rapide, remplissage des fiches, formulaire.
- `assets/img/*` — photographies fournies pour le projet (alger, tipaza, oran, tlemcen, constantine, kabylie, ghardaïa, timimoun, hoggar et hero-section).

## Documentation

- [Cahier des charges du projet](docs/Cahier_des_charges_Projet.md) — objectifs, benchmarking, public cible, maquettes, sitemap, technologies et déclaration IA.
- [Version PDF du cahier des charges — version à jour](docs/Cahier_des_charges_Projet_UPDATED.pdf) — 11 pages, prête à imprimer ou à rendre. L'ancien `Cahier_des_charges_Projet.pdf` est remplacé par celui-ci (déclaration IA mise à jour).
- [Guide express de soutenance](docs/Guide_express_soutenance.md) et [sa version PDF](docs/Guide_express_soutenance.pdf) — 3 pages, astuces pour modifier le site en direct.
- [Sujet du projet](docs/projet.md) et [première version du cahier](docs/Cahier_des_charges_Explore_Algeria%20%281%29.md).

## Notes

- Aucun paiement, réservation ou compte utilisateur : le site reste un guide d'inspiration.
- Les durées sont indicatives ; les conditions d'accès, horaires et formalités doivent être vérifiés auprès des sources officielles.
- Identité visuelle : vert profond, vert mint, sable, fond blanc cassé, typographies Montserrat / Lato.
# explore-algeria
