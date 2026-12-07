# Guide express — modifier le site le jour de la soutenance

## 1. Les 3 idées à retenir

| Langage | Rôle | Analogie |
|---|---|---|
| **HTML** | Le **contenu** et la structure (textes, images, liens, blocs). | Les murs et les meubles. |
| **CSS** | L'**apparence** (couleurs, tailles, espacements, animations douces). | La peinture et la déco. |
| **JavaScript** | Les **comportements** (menu mobile, filtres, fiches générées). Fait avec l'aide de l'IA, déclaré dans le cahier (partie 8). | L'électricité. |

👉 Pour une demande « simple » de l'enseignant, on touche presque toujours au **HTML** ou au **CSS**. On évite de modifier le JS en direct.

---

## 2. Ouvrir et tester

1. Double-clic sur `index.html` → le site s'ouvre dans le navigateur.
2. Modifier un fichier avec le Bloc-notes ou VS Code → **Ctrl+S** → retour navigateur → **Ctrl+F5** (actualisation complète, sinon le navigateur garde l'ancienne version).
3. **Ctrl+F** = chercher dans le fichier ouvert. **Ctrl+Shift+F** (VS Code) = chercher dans **tous** les fichiers du dossier. C'est l'outil le plus utile.

---

## 3. Anatomie d'une balise HTML

```html
<p class="lead">Du texte</p>
↑          ↑         ↑
balise   attribut   contenu
ouvrante           balise fermante
```

Quelques balises utiles :

| Balise | Sert à |
|---|---|
| `<h1>` … `<h6>` | Titres (h1 = le plus grand). |
| `<p>` | Paragraphe. |
| `<a href="conseils.html">Conseils</a>` | Lien vers une page. |
| `<img src="assets/img/alger.jfif" alt="Alger">` | Image. `alt` = texte si l'image ne s'affiche pas. |
| `<section>` / `<div>` | Bloc pour organiser la page. |
| `<ul><li>…</li></ul>` | Liste à puces. |
| `<strong>gras</strong>` / `<em>italique</em>` | Mise en forme du texte. |

Attributs importants :
- `class="..."` → nom utilisé par le CSS (plusieurs éléments peuvent l'avoir).
- `id="..."` → identifiant unique (un seul par page).
- `href="..."` → destination d'un lien.
- `src="..."` → chemin d'une image.

**Structure d'une page du site :**

```html
<body data-page="destinations">
  <div id="site-header"></div>   <!-- rempli automatiquement par le JS -->
  <main> ... le contenu de la page ... </main>
  <div id="site-footer"></div>   <!-- rempli automatiquement par le JS -->
  <script src="assets/js/main.js"></script>
</body>
```

⚠️ Ne pas supprimer `id="site-header"`, `id="site-footer"` ni les balises `<script>` en bas de page.

---

## 4. Les changements les plus probables (recettes)

### a) Changer un texte visible
1. **Ctrl+Shift+F**, coller le texte exact à remplacer.
2. Modifier le texte, **Ctrl+S**, **Ctrl+F5**.
3. Si le texte se trouve sur une **fiche destination** (Alger, Tipaza…), il est dans `assets/js/data.js` : chercher `name`, `tagline`, `intro`, `highlights`, `tip` → modifier la chaîne entre guillemets.

### b) Changer une photo
- **Cas le plus simple :** remplacer le fichier dans `assets/img/` en gardant **exactement le même nom** (ex. `alger.jfif`). Toutes les pages qui l'utilisent changent automatiquement.
- Sinon modifier le chemin dans le HTML : `src="assets/img/alger.jfif"` → `src="assets/img/oran.jfif"`.

### c) Changer une couleur
Ouvrir `assets/css/style.css`, lignes 5 à 16 :

```css
:root {
  --forest: #14432f;      /* vert principal : boutons, nav, titres */
  --forest-deep: #0a2e21; /* fond sombre, pied de page */
  --mint: #4cc38a;        /* accent vert clair */
  --mint-dark: #1b704c;   /* texte d'accent, survols */
  --sand: #e6b466;        /* accent sable */
  --paper: #f3f7f3;       /* fond clair */
}
```

Modifier une valeur (ex. `--mint: #ff0000;`) change toute la couleur d'accent du site. **Ne pas supprimer le `;` ni les `--`.**

### d) Changer la taille d'un titre ou du texte
Dans `assets/css/style.css` :
- `h1 { font-size: … }` → titres principaux.
- `h2 { font-size: … }` → titres de sections.
- `.hero-copy p.lead { font-size: … }` → texte d'introduction de l'accueil.
- `.section { padding: … }` → espacement vertical entre les sections.

### e) Ajouter une carte de destination
Dans `destinations.html`, copier un bloc `<a class="card" …> … </a>` puis changer :
- `href="destination.html?id=alger"` → le bon `id` (voir `assets/js/data.js`),
- `data-region`, `data-type`, `data-duration` → doivent rester cohérents avec les filtres,
- `src="assets/img/..."` → la photo,
- le nom, la description et la région affichés.

### f) Changer le libellé d'un menu
C'est dans `assets/js/main.js`, tout en haut, dans la liste `NAV` :
`{ label: "Conseils", href: "conseils.html", key: "conseils" }`
→ modifier seulement le texte entre guillemets après `label:`.

### g) Ajouter un lien
```html
<a href="contact.html">Nous contacter</a>
```
Vers un site externe :
```html
<a href="https://www.ont.dz/fr/" target="_blank" rel="noopener">ONT</a>
```

---

## 5. Mini-syntaxe CSS

```css
.selecteur {
  propriete: valeur;
}
```

- `.nom` = classe (ex. `.card`), `#nom` = id, `h1` = balise.
- Couleurs : `#14432f`, `rgb(20, 67, 47)`, ou `var(--mint)` (variable du site).
- Tailles : `px` (fixe), `rem` (relative), `%` (pourcentage).
- `padding` = espace **à l'intérieur** d'un bloc ; `margin` = espace **à l'extérieur**.
- `display: flex` / `grid` = placement des blocs côte à côte.
- Commentaire : `/* ceci ne s'affiche pas */`.

---

## 6. Pièges à éviter en direct

- Ne pas effacer les `<script>` en fin de page ni `id="site-header"` / `id="site-footer"`.
- Ne pas renommer un fichier sans mettre à jour les liens qui pointent vers lui.
- Garder les guillemets et le point-virgule (`;`).
- Après une erreur : **Ctrl+Z**, **Ctrl+S**, **Ctrl+F5**. En dernier recours : `git checkout -- nom-du-fichier` pour revenir à la version enregistrée.
- Si on vous demande une modification JS complexe : expliquer que le JS a été généré avec l'IA et vérifié par le trinôme (cahier, partie 8), et proposer de noter la demande pour l'ajouter après la soutenance.

---

## 7. Réponses courtes à préparer

- **Pourquoi pas WordPress ?** Le site est statique, sans base de données : HTML/CSS/JS suffisent et l'hébergement gratuit avec HTTPS suffit.
- **Comment marchent les filtres ?** Chaque carte a des attributs `data-region`, `data-type`, `data-duration` ; le JS lit ces valeurs et cache les cartes qui ne correspondent pas.
- **D'où vient la navbar ?** Elle est identique sur toutes les pages : le JS l'insère automatiquement dans `<div id="site-header"></div>`.
- **Les durées sont-elles garanties ?** Non : ce sont des estimations indicatives, à vérifier avant le départ, comme indiqué sur chaque fiche.
