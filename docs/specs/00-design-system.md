# Spécifications du Design System (00-design-system)

Ce document formalise les jetons de design (design tokens) de l'identité visuelle de **GIC BTP**. Toutes les modifications esthétiques futures doivent s'inscrire dans le respect de ces spécifications.

---

## 🎨 Palette de Couleurs & Rôles

Toutes les couleurs de l'application sont définies de manière centralisée dans le fichier `src/app/globals.css`. Aucune valeur hexadécimale en dur ne doit figurer dans le code de l'application.

| Token CSS | Hex Source | Nom de la couleur | Rôle sémantique / Usage |
| :--- | :--- | :--- | :--- |
| `var(--brand-ink)` | `#16181A` | **Ink (Anthracite)** | Texte principal, structure de Header & Footer. |
| `var(--brand-slate)` | `#3F4145` | **Slate (Gris foncé)** | Titres sur fond clair, texte secondaire. |
| `var(--brand-concrete)`| `#8A8D91` | **Concrete (Béton)** | Légendes, métadonnées, icônes inactives, texte tertiaire. |
| `var(--brand-line)` | `#E4E1DC` | **Line (Béton clair)** | Bordures, séparateurs horizontaux, contours d'éléments UI. |
| `var(--brand-paper)` | `#F6F4F1` | **Paper (Blanc chaud)** | **FOND DE PAGE** général (pas de blanc pur `#FFF` en arrière-plan). |
| `var(--brand-surface)` | `#FFFFFF` | **Surface (Blanc)** | Arrière-plan des cartes (`Card`), surfaces flottantes et popovers. |
| `var(--brand-terre)` | `#C0491F` | **Terre Cuite** | **Accentuation primaire** : CTA, chiffres clés, états actifs. |
| `var(--brand-terre-dark)`| `#9E3B18` | **Terre Cuite Foncé** | État de survol (hover) des boutons d'accent primaire. |
| `var(--brand-petrol)` | `#0F4C5C` | **Bleu Pétrole** | **Accentuation secondaire** : Liens textuels, badges, confiance. |
| `var(--brand-petrol-soft)`| `#E6EEF0` | **Bleu Pétrole Doux**| Arrière-plan de badges, fonds de sections alternées légères. |

---

## ⚠️ Règles d'Usage & Accessibilité

### 1. Règle des 10 % (Couleur d'Accent)
Le token `terre` (`#C0491F`) représente le pôle d'action de la marque. Il doit être utilisé avec parcimonie pour ne pas saturer l'utilisateur :
- **Autorisé pour** : Boutons de devis (CTA), chiffres clés, surbrillances et icônes d'action.
- **Interdit pour** : Grands aplats de fond de section, barres de navigation globales, ou textes de paragraphe. Il ne doit pas représenter plus de 10 % de la surface colorielle d'un écran.

### 2. Contraste WCAG AA
Pour respecter les normes d'accessibilité numérique :
- **Texte blanc sur fond `terre`** (`#C0491F`) : Valide WCAG AA avec un ratio de contraste d'environ **4.56:1**.
- **Texte blanc sur fond `petrol`** (`#0F4C5C`) : Valide WCAG AAA avec un ratio de contraste d'environ **8.42:1**.
- **Taille de texte** : Le token `terre` est réservé aux grands titres et aux boutons. Les paragraphes de texte courant (taille de police inférieure à 18px) doivent toujours utiliser `ink` sur fond `paper`.

### 3. Source unique de modification
L'unique point de configuration de la couleur d'accent de la marque se trouve dans `globals.css` :
```css
/* ACCENT DE MARQUE — modifiable ici */
--brand-terre: hsl(16 72% 44%);     /* #C0491F */
--brand-terre-dark: hsl(16 74% 36%);/* #9E3B18 */
```

---

## ✍️ Typographie

Les polices d'écriture sont chargées via Next.js (`next/font/google`). Les fichiers de polices sont téléchargés à la compilation et servis en local, assurant la conformité RGPD (aucune requête client vers Google Fonts en cours d'exécution).

- **Titres (h1–h3, display)** : `Archivo` (s'affiche via la classe `font-heading`)
- **Corps, UI, formulaires** : `Inter` (s'affiche via la classe `font-sans`)

### Échelle typographique (Classes d'utilitaires Tailwind v4)

Pour garantir la cohérence esthétique, appliquez les classes de taille typographique suivantes au lieu de définir des graisses ou tailles ad-hoc :

| Classe Tailwind | Propriétés CSS appliquées | Usage recommandé |
| :--- | :--- | :--- |
| `text-display` | `font-size: clamp(2.75rem, 6vw, 4rem); font-weight: 700; font-family: Archivo;` | Grands titres d'accueil (Hero banner). |
| `text-h1` | `font-size: 2.5rem; font-weight: 700; font-family: Archivo;` | Titre principal de page standard. |
| `text-h2` | `font-size: 1.875rem; font-weight: 600; font-family: Archivo;` | Titres de section. |
| `text-h3` | `font-size: 1.375rem; font-weight: 600; font-family: Archivo;` | Titres de sous-section ou d'éléments de grille. |
| `text-body` | `font-size: 1.0625rem; font-weight: 400; font-family: Inter; line-height: 1.6;` | Paragraphe de lecture de base. |
| `text-caption` | `font-size: 0.875rem; font-weight: 400; font-family: Inter;` | Légendes, tags, métadonnées secondaires. |
