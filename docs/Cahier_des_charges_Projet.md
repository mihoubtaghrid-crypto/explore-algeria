# Cahier des charges — **Explore Algeria**

**Projet :** création d'un site web de découverte touristique de l'Algérie  
**Matière :** conception et développement web  
**Trinôme :** MIHOUB Taghrid · AROUA Ibtihadj · SAIDI Maissa  
**Date de rédaction :** 07/12/2026  
**Date limite de rendu et de soutenance :** mardi 08/12/2026  

> « De la Méditerranée au Sahara, découvrir l'Algérie autrement. »

---

## 1. L'objectif du projet

Ce projet a une double finalité :

- **Pédagogique :** apprendre concrètement à concevoir, développer et mettre en ligne un site web en travaillant en trinôme, de l'idée initiale jusqu'à la livraison d'un site fonctionnel accompagné de son cahier des charges.
- **Produit :** livrer un site de guide touristique qui aide un visiteur à découvrir des destinations algériennes, à comparer des expériences et à préparer une première ébauche d'itinéraire.

**Livrables attendus :** le site (pages HTML, feuille de style, scripts, images) et le présent cahier des charges, rendus avant le mardi 08/12/2026.

**Périmètre de la première version :** site vitrine informatif. Aucune vente de billets, aucune réservation, aucun paiement en ligne et aucun compte utilisateur. Le site oriente vers des sources officielles lorsque c'est utile.

---

## 2. Identité et hébergement du site

| Élément | Choix retenu | Précisions |
|---|---|---|
| **Titre du site** | **Explore Algeria** | Nom court, mémorisable, compréhensible d'un public local et international. |
| **Signature** | « De la Méditerranée au Sahara, découvrir l'Algérie autrement. » | Affichée dans la page « À propos » et dans le pied de page. |
| **Nom de domaine choisi** | **explorealgeria.com** | À vérifier auprès d'un registraire avant achat. Alternatives : `explore-algeria.com`, `explorealgeria.dz`. Aucun domaine n'est actuellement acheté. |
| **Hébergeur choisi** | **Vercel** | Plateforme d'hébergement statique avec HTTPS gratuit, déploiement simple depuis un dépôt Git et réseau CDN intégré, adaptée à un site en HTML/CSS/JS pur. Alternative possible : Netlify (service équivalent). |

**Note sur le choix technique :** WordPress avait été envisagé au départ, mais le prototype livré est entièrement statique. Le trinôme a donc retenu **Vercel**, une plateforme d'hébergement statique plus simple et sans coût pour ce projet, plutôt qu'un CMS qui ajouterait une base de données et des plugins inutiles pour cette version. Le nom de domaine et l'hébergement devront être validés avant une mise en ligne effective.

---

## 3. Objectifs du site

**Objectif principal : informer, éduquer et sensibiliser** en centralisant des informations structurées et accessibles sur la diversité des destinations algériennes.

**Objectifs secondaires :**

| Objectif | Traduction dans le site |
|---|---|
| Faire connaître des destinations moins visibles | 9 fiches couvrant le Centre, l'Ouest, l'Est et le Sud. |
| Faciliter la recherche d'information | Filtres par région, type d'expérience et durée indicative ; recherche rapide depuis l'accueil. |
| Aider à la planification | 4 itinéraires thématiques avec étapes et durées indicatives. |
| Valoriser le patrimoine et la nature | Contenus éditoriaux courts, respectueux des communautés locales. |
| Générer des contacts (leads) | Formulaire de contact de démonstration (sujet, message, consentement). |
| Renforcer la confiance | Date de vérification, mentions « informations indicatives » et liens vers les organismes officiels. |

**Indicateurs de suivi envisagés (objectifs, pas résultats) :** visites et visiteurs uniques, pages vues par session, clics sur les fiches et itinéraires, soumissions du formulaire si celui-ci est activé en production.

---

## 4. Étude comparative (Benchmarking)

### Méthodologie

- **Captures d'écran :** réalisées le **07/12/2026** avec Microsoft Edge en mode headless, format 1366 × 900 px. Elles sont conservées dans `docs/benchmark/captures/` et datées dans leur nom de fichier.
- **Donnée chiffrée :** temps de réponse HTTP du document HTML d'accueil, mesuré le **07/12/2026** depuis le poste du trinôme avec `Invoke-WebRequest` (PowerShell). Il s'agit d'une mesure de réponse serveur, **pas** d'un score PageSpeed Insights complet : l'API publique PageSpeed était saturée (code 429) au moment de la mesure. Les scores PageSpeed mobile/ordinateur pourront être ajoutés ultérieurement si l'outil redevient accessible.

### Tableau comparatif

| Site analysé | URL | Temps de réponse mesuré (07/12/2026) | Points forts | Points faibles |
|---|---|---|---|---|
| **Office National du Tourisme (ONT)** | https://www.ont.dz/fr/ | **0,82 s** (HTTP 200, 55 758 octets) | Portail institutionnel complet, grande photo d'accueil, navigation Destinations / Actualités / Bibliothèque, carte interactive, multilingue. | Navigation très dense, tons institutionnels, peu de parcours thématiques courts pour un visiteur débutant. |
| **Visit Algeria** | https://visitalgeria.dz/ | **1,37 s** (HTTP 200, 69 524 octets) | Identité visuelle forte, hero immersif, exploration par carte, organisation par expériences, appels à l'action clairs, multilingue. | Interface anglaise par défaut, menu assez fourni, forte dépendance aux images lourdes. |
| **Office National Algérien du Tourisme (ONAT)** | https://www.onat.dz/ | **1,14 s** (HTTP 200, 74 172 octets) | Offre de séjours et circuits bien structurée, fonctionnement clair (Catalogues, Offres, Agences), espace client. | Logique commerciale plus qu'éditoriale, peu d'inspiration « découverte », pas de filtres par région ou durée. |

### Analyse détaillée

#### a) Office National du Tourisme — ONT

![Capture de la page d'accueil de l'ONT au 07/12/2026](benchmark/captures/ont-2026-12-07.png)

*Capture datée du 07/12/2026 — page d'accueil, https://www.ont.dz/fr/*

- **Points forts :** référence institutionnelle, contenu riche (destinations, actualités, bibliothèque), carte, sélecteur de langues, appel à l'action « Explorer la carte ».
- **Points faibles :** la quantité d'informations peut décourager un visiteur qui cherche une idée rapide ; le ton reste très administratif.
- **Ce que nous retenons :** la structure par destinations, la présence d'une carte et le renvoi vers des sources officielles. Nous simplifierons en revanche la navigation et proposerons des parcours courts.

#### b) Visit Algeria

![Capture de la page d'accueil de Visit Algeria au 07/12/2026](benchmark/captures/visitalgeria-ua-2026-12-07.png)

*Capture datée du 07/12/2026 — page d'accueil, https://visitalgeria.dz/*

- **Points forts :** identité marquée, grande photographie de désert, titre « Algeria, from the Mediterranean to the Sahara », boutons « Start Exploring » et « View Practical Guide », exploration par carte, rubriques culture et gastronomie.
- **Points faibles :** menu relativement dense, langue anglaise par défaut, images lourdes qui ralentissent l'affichage sur certaines connexions.
- **Ce que nous retenons :** le hero éditorial, les appels à l'action visibles, l'organisation par expériences et la mise en avant de la carte. Nous garderons un menu court et des images optimisées.

#### c) Office National Algérien du Tourisme — ONAT

![Capture de la page d'accueil de l'ONAT au 07/12/2026](benchmark/captures/onat-2026-12-07.png)

*Capture datée du 07/12/2026 — page d'accueil, https://www.onat.dz/*

- **Points forts :** offre commerciale lisible (catalogues, offres, agences), présence d'un espace client, Navigation claire avec langues et panier.
- **Points faibles :** logique de tour-opérateur plutôt que de guide d'inspiration ; absence de filtres par région, type de tourisme ou durée ; contenu peu éditorial.
- **Ce que nous retenons :** la clarté de l'offre et la présence de repères concrets. Nous choisissons volontairement de rester **informatifs et non transactionnels** : le site n'enregistre aucune réservation et oriente l'utilisateur vers les prestataires compétents.

### Synthèse

Aucun des sites analysés ne propose exactement le parcours « comprendre une région → choisir une expérience → lire une fiche courte → suivre un itinéraire court ». C'est la place que prend Explore Algeria : un guide simple, visuel et pédagogique, complémentaire des portails officiels et des opérateurs.

---

## 5. Public cible

Public prioritaire : **personnes francophones souhaitant découvrir l'Algérie ou organiser une sortie**, qui ont besoin d'un point d'entrée simple pour comparer des destinations.

| Segment | Besoins | Contenus utiles |
|---|---|---|
| Jeunes adultes et étudiants (18–30 ans) | Idées de sorties, budgets indicatifs, lieux photogéniques, week-ends entre amis. | Itinéraires courts, listes de lieux, conseils pratiques. |
| Familles et voyageurs locaux | Informations faciles à lire, activités adaptées, organisation d'une excursion. | Fiches de destination, durée suggérée, conseils avant le départ. |
| Diaspora algérienne et visiteurs internationaux | Découvrir les régions, le patrimoine, la cuisine et les usages locaux. | Guides culturels, présentation des régions, liens officiels. |
| Amateurs de nature et de patrimoine | Paysages, sites historiques, expériences culturelles. | Articles thématiques, règles de visite, informations de conservation. |

**Personas représentatifs :**

- **Lina, 22 ans**, étudiante, petit budget : veut organiser une excursion avec des amis sans passer des heures à chercher. Attend des pages mobiles, des circuits courts et des durées indicatives.
- **Samir, 34 ans**, diaspora : rend visite à sa famille et souhaite découvrir d'autres régions. Attend une présentation claire des régions, du patrimoine et des ressources officielles.
- **Claire, 29 ans**, visiteuse internationale : veut comprendre les expériences possibles avant de choisir. Attend du contenu structuré et des sources fiables.

---

## 6. Maquette et architecture (Sitemap)

### 6.1 Maquette graphique

La structure visuelle de la page d'accueil et d'une fiche destination a été dessinée sous forme de maquettes filaires annotées.

![Maquette filaire de la page d'accueil](maquette/maquette-accueil.svg)

*Maquette 1 — page d'accueil : barre de navigation, hero, recherche rapide, destinations à la une, régions, itinéraires, conseils, pied de page.*

![Maquette filaire d'une fiche destination](maquette/maquette-fiche.svg)

*Maquette 2 — fiche destination : hero photographique, contenu éditorial, colonne « En bref », sources officielles et destinations liées.*

### 6.2 Charte graphique

**Palette de couleurs**

| Rôle | Couleur | Code hexadécimal |
|---|---|---|
| Couleur principale (vert profond) | Vert forêt | `#14432F` |
| Fond sombre / pied de page | Vert forêt profond | `#0A2E21` |
| Dégradé secondaire | Vert forêt clair | `#1C5B40` |
| Couleur d'accent | Vert menthe | `#4CC38A` |
| Accent foncé (texte et survols) | Vert menthe foncé | `#1B704C` |
| Accent chaud (sahara) | Sable | `#E6B466` |
| Fond clair | Blanc cassé teinté vert | `#F3F7F3` |
| Fond alternatif | Blanc chaud | `#FAF7F1` |
| Texte courant | Vert-gris foncé | `#14291F` |

Le vert évoque la nature et la fraîcheur ; le sable rappelle les paysages sahariens. Les ombres flottantes sont construites à partir du vert forêt avec une faible opacité.

**Typographies**

- **Titres :** Montserrat (gras 700–800), hiérarchie visuelle claire et ton contemporain.
- **Texte courant :** Lato (400–700), confort de lecture à l'écran.
- Chargement via Google Fonts, avec polices système en repli.

**Images et éléments visuels**

- Photographies originales du projet, stockées dans `assets/img/` : `hero-section.png`, `alger.jfif`, `tipaza.jpg`, `oran.jfif`, `tlemcen.jfif`, `costantine.jfif`, `kabylie.jfif`, `ghardaia.jfif`, `timimoun.jfif`, `tamanrasset-hoggar.jfif`. Textes alternatifs renseignés sur chaque image informative.
- Cartes vitrées (translucidité + flou), ombres flottantes douces, transformations 3D légères au survol, animations échelonnées à l'arrivée dans la fenêtre.
- Le contraste du texte est renforcé sur les zones photographiques : la barre de navigation inverse ses couleurs tant que le hero est visible, puis repasse en clair sur fond de verre.

### 6.3 Sitemap

![Plan du site Explore Algeria](maquette/sitemap.svg)

*Plan du site : page d'accueil → Destinations / Régions / Itinéraires / Conseils / À propos / Contact, avec les fiches générées depuis la liste des destinations et les liens vers les sources externes.*

---

## 7. Technologies utilisées

Seules les technologies réellement employées dans le site livré sont listées.

| Technologie | Rôle concret dans le projet |
|---|---|
| **HTML5** | Structuration des 8 pages, sémantique des titres, listes, formulaires et liens. |
| **CSS3** | Mise en page responsive (mobile, tablette, ordinateur), charte graphique, glassmorphism, ombres flottantes, transformations 3D, transitions et règle `prefers-reduced-motion`. |
| **JavaScript (DOM, `fetch`-free)** | Injection du header/footer partagés, menu mobile, barre de progression, inversion de la navbar au scroll, filtres des destinations, recherche rapide avec paramètres d'URL, remplissage des fiches détaillées et validation du formulaire. |
| **GSAP + ScrollTrigger** (via CDN) | Animations d'entrée échelonnées des cartes, parallaxe des images de hero, flottement des éléments d'ambiance. |
| **Google Fonts** (via CDN) | Chargement de Montserrat et Lato, avec repli système si le CDN est indisponible. |

**Non utilisés :** CMS, base de données, backend, compte utilisateur, paiement, réservation. Le formulaire de contact est une démonstration front-end : aucun message n'est transmis à un serveur.

---

## 8. Encadrement de l'intelligence artificielle

**Outil utilisé :** **Claude**, assistant IA d'Anthropic.

**Parties du projet concernées :**

- **JavaScript et fonctionnalités :** génération des scripts `assets/js/data.js` et `assets/js/main.js` (menu mobile, filtres des destinations, recherche rapide, fiches détaillées, formulaire de contact et animations au défilement).
- **CSS :** aide déterminante pour la feuille `assets/css/style.css` : palette de couleurs, mise en page responsive, cartes vitrées, ombres flottantes, transformations 3D et transitions.
- **HTML :** quelques suggestions ponctuelles concernant uniquement la structuration des pages ; l'essentiel du balisage a été écrit par le trinôme.

**Nature de l'aide obtenue :** génération du code JavaScript et des fonctionnalités du site, accompagnement important pour le CSS (couleurs, espacements, contrastes, adaptation mobile) et simples recommandations de structure pour le HTML. Les temps de chargement indiqués dans le benchmarking ont été **mesurés** par le trinôme, non estimés par l'IA. Les photographies ont été fournies par le groupe et n'ont pas été générées par l'IA.

**Confirmation du trinôme :** nous, membres du trinôme, confirmons avoir relu, vérifié et compris l'ensemble du code et des contenus générés avec l'aide de l'outil mentionné, et nous en assumons la responsabilité pour le rendu et la soutenance.

| Membre | Vérification du code et des contenus | Signature | Date |
|---|---|---|---|
| MIHOUB Taghrid | ☐ | | /12/2026 |
| AROUA Ibtihadj | ☐ | | /12/2026 |
| SAIDI Maissa | ☐ | | /12/2026 |

*À signer par les trois membres avant le rendu du dossier.*

---

## Annexes — fichiers du dossier

| Fichier | Contenu |
|---|---|
| `README.md` | Notice de lancement et description de l'architecture du site. |
| `docs/projet.md` | Sujet du projet fourni par l'enseignant. |
| `docs/Cahier_des_charges_Explore_Algeria (1).md` | Première version du cahier des charges (travail préparatoire). |
| `docs/maquette/maquette-accueil.svg` | Maquette filaire de la page d'accueil. |
| `docs/maquette/maquette-fiche.svg` | Maquette filaire d'une fiche destination. |
| `docs/maquette/sitemap.svg` | Plan du site. |
| `docs/benchmark/captures/*.png` | Captures datées des trois sites analysés. |
