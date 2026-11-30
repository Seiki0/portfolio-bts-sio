# Design System — Editorial Dark Ops (Inspiré de Resflow)

Ce document définit la direction artistique, les tokens CSS, la hiérarchie typographique, la géométrie et les règles d'animation du portfolio. Il est conçu pour être interprété et appliqué directement par le skill **`impeccable`** (`/normalize`, `/typeset`, `/arrange`, `/polish`, `/animate`).

---

## 1. Philosophie & Direction Artistique

* **Ambiance :** *Editorial Dark Ops* — Minimalisme sombre haute précision, contraste architectural fort, typographie condensée monumentale associée à une interface ultra-lisible.
* **Principe directeur :** *"Most sites add noise. We prefer clarity."* Chaque surface, bordure ou animation doit structurer l'information et guider le regard sans décoration superflue.
* **Adaptation Cybersécurité & Infrastructure :** Utilisation de badges techniques en monospace, de séparateurs fins (`1px`), de cartes Bento modulaires et de diagrammes/icônes SVG monochromes précis (`stroke-width="1.5"`).

---

## 2. Palette de Couleurs & Surfaces

### Variables CSS obligatoires (`:root`)

```css
:root {
  /* Surfaces & Fonds (Hiérarchie sombre profonde) */
  --bg-canvas: #0a0a0a;           /* Fond principal global */
  --bg-deep: #050505;             /* Alternance de sections, footer, bandeaux */
  --bg-elevated: #070707;         /* Sections mises en avant (Projets, Process) */
  --surface-card: #0c0c0c;        /* Cartes Bento et conteneurs principaux */
  --surface-card-alpha: rgba(9, 9, 11, 0.75); /* Cartes translucides + backdrop-blur */
  --surface-hover: #18181b;       /* Survol de carte, badges actifs (zinc-900) */
  --surface-glass: rgba(255, 255, 255, 0.03); /* Halo subtil / glassmorphism */

  /* Textes */
  --text-primary: #f4f4f5;        /* Corps de texte courant (zinc-100) */
  --text-strong: #ffffff;         /* Titres de sections, libellés actifs */
  --text-secondary: #a1a1aa;      /* Sous-titres, descriptions (zinc-400) */
  --text-muted: #71717a;          /* Métadonnées, légendes, labels (zinc-500) */
  --text-subtle: #52525b;         /* Index numériques, séparateurs textuels (zinc-600) */

  /* Signature & Accents */
  --accent-cream: #f0ebe3;        /* Signature visuelle : Titre Hero & CTA primaires */
  --accent-cream-text: #09090b;   /* Texte noir profond sur bouton #f0ebe3 */
  --accent-cyan: #5eb3ff;         /* Accent technique / état actif / réseau */
  --accent-amber: #e8b84a;        /* Accent secondaire / alertes / points clés */
  --accent-emerald: #1db954;      /* Statut opérationnel / en ligne / validé */

  /* Bordures & Séparateurs */
  --border-subtle: rgba(39, 39, 42, 0.55); /* Séparateurs internes (zinc-800/55) */
  --border-default: #27272a;      /* Contours de cartes et pilules (zinc-800) */
  --border-hover: rgba(255, 255, 255, 0.25); /* Survol de carte / focus */
}
```

### Règles d'usage des couleurs
1. **Alternance des fonds :** Ne jamais empiler deux sections consécutives avec la même couleur de fond. Alterner `--bg-canvas` (`#0a0a0a`), `--bg-elevated` (`#070707`) et `--bg-deep` (`#050505`) séparés par une bordure `1px solid var(--border-subtle)`.
2. **Hiérarchie des boutons :**
   * **CTA Primaire :** Fond `--accent-cream` (`#f0ebe3`), texte `--accent-cream-text` (`#09090b`), forme pilule (`border-radius: 9999px`).
   * **CTA Secondaire :** Fond transparent, bordure `1px solid #52525b`, texte `#ffffff`, inversion en fond `#ffffff` / texte `#09090b` au survol.
3. **Thème clair optionnel (`triage.html` uniquement) :** Conserver la bascule vers le thème clair (*Notion Style* : fond `#ffffff` / `#f7f6f3`, texte `#37352f`, bordures `#e9e9e7`) tout en partageant la même typographie, la même géométrie et les mêmes accents.

---

## 3. Typographie & Échelle Fluide

### Familles de polices (Google Fonts)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

* **`--font-display` (`'Bebas Neue', sans-serif`) :** Exclusivement en **MAJUSCULES** (`text-transform: uppercase`), interlignage serré (`line-height: 0.9` à `1.0`), utilisé pour le titre Hero, les titres de sections (`H2`), les titres de cartes (`H3`) et les grands compteurs chiffrés (`01`, `02`, `50+`).
* **`--font-sans` (`'Inter', system-ui, sans-serif`) :** Interface utilisateur, navigation, paragraphes, boutons.
* **`--font-mono` (`'JetBrains Mono', ui-monospace, monospace`) :** Sur-titres techniques (`( SELECTED PROJECTS )`), tags de stack/compétences, dates, scores et métadonnées.

### Échelle typographique

| Rôle | Police | Taille (`clamp` / fixe) | Graisse | Interlignage & Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`H1`)** | `Bebas Neue` | `clamp(4rem, 9vw, 10rem)` | `400` | `line-height: 0.85`, couleur `#f0ebe3` |
| **Titre de Section (`H2`)** | `Bebas Neue` | `clamp(2.75rem, 5vw, 5.5rem)` | `400` | `line-height: 0.92`, couleur `#ffffff` |
| **Titre de Carte (`H3`)** | `Bebas Neue` | `clamp(1.75rem, 2.5vw, 2.5rem)` | `400` | `line-height: 1.0`, couleur `#ffffff` |
| **Index / Compteur déco** | `Bebas Neue` | `2.5rem` à `4rem` | `400` | `color: rgba(255, 255, 255, 0.12)` |
| **Sur-titre / Kicker** | `JetBrains Mono` | `0.6875rem` (`11px`) | `500` | `uppercase`, `letter-spacing: 0.35em`, `#71717a` |
| **Corps de texte** | `Inter` | `1rem` (`16px`) | `400` | `line-height: 1.65`, mesure max `65ch` |
| **Interface / Boutons** | `Inter` | `0.75rem` – `0.875rem` | `600` | `uppercase` sur CTA (`letter-spacing: 0.12em`) |
| **Badges / Tags** | `JetBrains Mono` | `0.6875rem` (`11px`) | `400` | `letter-spacing: 0.04em` |

* **Règle numérique :** Toujours appliquer `font-variant-numeric: tabular-nums;` sur les scores, dates, numéros d'index et compteurs.

---

## 4. Mise en Page, Grille & Géométrie

### Conteneur et espacements
* **Largeur maximale :** `max-width: 80rem` (`1280px`) centré avec marges latérales fluides (`padding-inline: clamp(1.5rem, 4vw, 2.5rem)`).
* **Rythme vertical des sections :** `padding-block: clamp(5rem, 10vw, 7.5rem)`.
* **Grille Bento (Services / Compétences) :** Grilles CSS séparées par des filets fins de `1px` (`gap: 1px; background: var(--border-default); border: 1px solid var(--border-default);`) où chaque cellule possède son propre fond `#09090b`.

### Rayons de bordure (`border-radius`)
* **Boutons, badges, pilules, navigation flottante :** `9999px` (`rounded-full`).
* **Grands conteneurs & carte projet mise en avant (Featured) :** `24px` (`1.5rem`).
* **Cartes standards (Projets, FAQ, Témoignages) :** `16px` (`1rem`).
* **Sous-blocs, aperçus internes & vignettes :** `12px` (`0.75rem`).
* **Icônes encadrées & petits boutons secondaires :** `8px` (`0.5rem`).

---

## 5. Composants & Iconographie

### Iconographie SVG
* **Style strict :** Icônes vectorielles monochromes fines (`fill="none"`, `stroke="currentColor"`, `stroke-width="1.5"`, `stroke-linecap="round"`, `stroke-linejoin="round"`).
* **Interdiction :** Aucun emoji dans l'interface utilisateur (remplacer systématiquement les emojis décoratifs par des icônes SVG minimalistes).

### Cartes Projets & Veille
* Bordure `1px solid var(--border-default)`, fond `var(--surface-card)`.
* Numéro d'ordre discret (`01`, `02`, `03`) en `Bebas Neue` dans le coin supérieur droit.
* Tags techniques en pilules (`background: #18181b`, `border: 1px solid #27272a`, `color: #a1a1aa`).
* Survol : élévation subtile de la bordure vers `rgba(255, 255, 255, 0.25)` et transition fluide `150ms cubic-bezier(0.22, 1, 0.36, 1)`.

### Navigation latérale par points / index (Desktop)
* Repère fixe discret sur le bord droit (`01 Home`, `02 Projets`, `03 Compétences`, `04 Contact`) avec trait horizontal qui s'allonge (`16px` $\rightarrow$ `32px`) sur la section active.

---

## 6. Motion & Animations (GSAP / CSS)

* **Bibliothèque recommandée :** `GSAP 3` + `ScrollTrigger` via CDN pour les animations complexes, combiné à des transitions CSS `150ms–300ms` pour les micro-interactions.
* **Signatures de mouvement :**
  1. **Chargement Hero :** Apparition en cascade fluide (`stagger: 0.08s`, `ease: "power3.out"`) du kicker, du titre `H1` `#f0ebe3`, du sous-titre et des boutons.
  2. **Révélation au défilement :** Les sections et cartes apparaissent depuis `translateY(28px)` + `opacity: 0` vers `translateY(0)` + `opacity: 1` dès l'entrée dans le viewport (`start: "top 85%"`).
  3. **Barre de progression de lecture :** Ligne fixe de `2px` en haut de l'écran (`scaleX` piloté par le scroll, dégradé discret `#71717a` $\rightarrow$ `#ffffff`).
  4. **Bandeau typographique (Marquee) :** Défilement horizontal continu à vitesse lente séparant les grandes sections (`Design · Cybersécurité · Infrastructure · Automatisation`).
  5. **Effet Spotlight au survol :** Halo radial discret (`rgba(255, 255, 255, 0.04)`) suivant le curseur sur les cartes principales.
* **Accessibilité :** Toujours encapsuler les animations dans `@media (prefers-reduced-motion: no-preference)` (ou `gsap.matchMedia()`) afin que tout le contenu reste immédiatement visible si l'utilisateur désactive les animations.

---

## 7. Directives d'adaptation pour `impeccable`

Lors de l'exécution de `/normalize`, `/typeset`, `/arrange`, `/polish` ou `/animate` :
1. **Conserver le contenu :** Ne jamais altérer les textes, liens, projets ou données métier existants.
2. **Protéger le JavaScript applicatif :** Sur `triage.html` (ou toute page dynamique), laisser strictement intacts `SUPABASE_CONFIG`, les appels Supabase Auth/Database et les gestionnaires d'événements existants.
3. **Cohérence globale :** Chaque nouvelle page ou composant ajouté au dépôt doit importer les variables `:root` et les polices définies dans les sections 2 et 3 de ce document.
```

---

### Comment l'utiliser immédiatement dans VS Code (avant le reset de 1h00)

1. **Enregistre le fichier :** Crée un fichier nommé **`DESIGN.md`** à la racine de ton dépôt dans VS Code et colle-y le contenu ci-dessus (ou clique sur le bouton d'export/copie du bloc).
2. **Applique la DA et les animations sur le portfolio (mode `Autopilot`, `Permissions : Manual`) :**
   Ouvre un nouveau chat Copilot (`+`), attache `#file:DESIGN.md`, `#file:index.html` et ton CSS, puis lance :
   ```text
   Utilise le skill impeccable (/bolder /typeset /arrange /animate /polish) pour refondre entièrement mon portfolio en appliquant strictement #file:DESIGN.md.
   Intègre les polices Bebas Neue, Inter et JetBrains Mono, l'alternance de fonds sombres (#0a0a0a / #070707 / #050505), les titres et CTA crème (#f0ebe3), les grilles Bento à filets de 1px, des illustrations/icônes SVG monochromes fines (stroke-width="1.5") et les animations GSAP + ScrollTrigger décrites dans la section 6.
   Conserve strictement mes textes, projets et liens existants.
   ```
3. **Synchronise `triage.html` ensuite (mode `Interactive`) :**
   Ouvre un nouveau chat (`+`), attache `#file:triage.html` et `#file:DESIGN.md`, puis lance :
   ```text
   Utilise le skill impeccable (/normalize /polish) pour aligner le design de #file:triage.html sur #file:DESIGN.md (polices Bebas Neue / Inter / JetBrains Mono, rayons de bordure, contrastes, mesure 65ch sur le Markdown et icônes SVG fines) tout en conservant la bascule thème sombre / thème clair.
   INTERDICTION ABSOLUE de modifier la balise <script>, SUPABASE_CONFIG et les fonctions JavaScript.