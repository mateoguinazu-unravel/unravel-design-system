# Unravel Design System — Claude Code Reference

> White-label B2B travel OS. 8 enterprise partner brands (Amex, Etihad, Tawuniya, UOB, EIB, DIB, ENBDX, ING).
> Built on Microsoft Fluent 2. Two-tier token architecture. RTL support. Dark mode (LucentUI protocol).
>
> **Before building any component, read:**
> - `project/APP_ARCHITECTURE.md` — **full product map**: every page, its layout, components, content, and user flows
> - `project/component-patterns.html` — **visual reference for every core component** (open in browser first)
> - `project/ui_kits/unravel/index.html` — canonical mobile UI kit (React); matches Figma exactly
> - `project/SYSTEM_GOVERNANCE.md` — master rules (interaction, dark mode, RTL, a11y, decision tree)
> - `project/DESIGN_TOKENS.md` — all 313 token definitions, alias chains, and Figma mappings
> - `project/colors_and_type.css` — the CSS implementation (import this in every artifact)

---

## File Map

```
project/
├── CLAUDE.md                  ← you are here
├── SYSTEM_GOVERNANCE.md       ← master rules; read before every build
├── DESIGN_TOKENS.md           ← token reference; 313 tokens + alias chains
├── README.md                  ← system overview, partner profiles
├── colors_and_type.css        ← CSS token implementation; always import
├── assets/
│   ├── icons/
│   │   ├── library/           ← 1,177 SVG icons (full Untitled UI library)
│   │   ├── icons-index.json   ← icon manifest: name → category → keywords
│   │   ├── general/           ← ~50 curated UI icons
│   │   └── maps-travel/       ← ~30 curated travel icons
│   ├── logos/                 ← 10 brand logos (Unravel, Amex, Etihad, Tawuniya, UOB, DIB, EIB, Smiles, ENBDX, ING)
│   └── illustrations/
├── fonts/                     ← local woff2/ttf for all partner typefaces
├── playground_data/           ← 19 hotel content CSVs; see PLAYGROUND_DATA.md
│   └── PLAYGROUND_DATA.md     ← schema reference for all 19 CSVs
├── APP_ARCHITECTURE.md        ← ★ PRODUCT MAP — every page, layout, components, flows, data types
├── component-patterns.html    ← ★ CORE COMPONENT VISUAL REFERENCE — every pattern with exact specs
├── preview/                   ← 13 standalone HTML design system cards
└── ui_kits/unravel/
    └── index.html             ← React mobile UI kit reference mockup (canonical Figma match)
```

---

## Activating a Brand

Set `data-brand` on `<html>` or the root element. All token overrides cascade automatically from `colors_and_type.css`.

```html
<html data-brand="tawuniya" dir="rtl" lang="ar" data-theme="light">
```

**Attributes:**
- `data-brand` — one of: `unravel` · `amex` · `etihad` · `tawuniya` · `uob` · `eib` · `dib` · `enbdx` · `ing`
- `data-theme` — `light` (default) or `dark`
- `dir` + `lang` — `rtl` + `ar` for Tawuniya; required when `data-brand="tawuniya"`

---

## Brand Presets

| Brand    | data-brand | Button Radius    | Card Radius | Primary Color      | Font               | Theme | RTL |
|----------|------------|-----------------|-------------|--------------------|--------------------|-------|-----|
| Unravel  | `unravel`  | pill (9999px)   | 12px        | `#5239ed` purple   | Albert Sans        | Light | No  |
| UOB      | `uob`      | 8px             | 12px        | `#005eb8` blue     | Roboto             | Light | No  |
| EIB      | `eib`      | 12px            | 12px        | `#461e57` purple   | Open Sans          | Light | No  |
| DIB      | `dib`      | 32px            | 32px        | `#153e35` teal     | Neo Sans Std       | Light | No  |
| Tawuniya | `tawuniya` | pill (9999px)   | 24–32px     | `#6b47f5` purple   | Tawuniya           | Light | **YES** |
| Amex     | `amex`     | 0–4px (square)  | 4px         | `#006fcf` blue     | BentonSans         | Light | No  |
| ENBDX    | `enbdx`    | 8px             | 12px        | `#072447` navy     | Plus Jakarta Sans  | Light | No  |
| Etihad   | `etihad`   | 8px             | 8px         | `#c9a84c` gold     | Etihad Altis       | **Dark** | No  |
| ING      | `ing`      | 8px             | 12px        | varies             | ING Me / Display   | Light | No  |

---

## Non-Negotiable Rules

These rules are from `SYSTEM_GOVERNANCE.md`. Never violate them.

**Tokens**
- Components must only reference semantic tokens. Never use primitives (`--primitive-*`) or raw hex values in component code.
- Semantic token names use the `--color-surface-*`, `--color-text-*`, `--color-border-*` pattern (see DESIGN_TOKENS.md).
- CSS in `colors_and_type.css` also exposes aliases without the `--color-` prefix (`--surface-default`, `--text-primary`, etc.) — both forms resolve to the same value.

**Accessibility**
- Minimum touch target: `min-width: 44px; min-height: 44px` on all interactive elements.
- Contrast: ≥4.5:1 for body text, ≥3:1 for UI components.
- Focus: always `:focus-visible` with `box-shadow: 0 0 0 2px var(--surface-default), 0 0 0 4px var(--border-focus)`. Never `outline: none` without this replacement.
- Motion: `@media (prefers-reduced-motion: reduce)` must be handled on all animated components.

**Dark Mode (LucentUI Protocol)**
- Never use dark drop shadows (`box-shadow: rgba(0,0,0,*)`) — they are invisible on dark backgrounds.
- Use `--elevation-raised` and `--elevation-overlay` tokens; in dark mode they resolve to inset top highlights + border glow automatically.
- In `[data-theme="dark"]` or `[data-brand="etihad"]`, surface colors stack lighter, not shadowed.

**RTL (Tawuniya + Arabic contexts)**
- Always use CSS logical properties: `margin-inline-start` not `margin-left`, `padding-inline-end` not `padding-right`, `text-align: start` not `text-align: left`.
- Never use physical properties (`left`, `right`) in any component that may render RTL.
- Directional icons (chevrons, arrows): apply `transform: scaleX(-1)` in `[dir="rtl"]`.

**States**
All interactive components must implement all 5 states: default → hover → active/pressed → focused → disabled.
- Hover: background shift (darker token), `transition: 150ms`
- Active: one step darker + `transform: scale(0.98)`, `80ms`
- Focus: `:focus-visible` ring (see above), never on mouse
- Disabled: `opacity: 0.4`, `pointer-events: none`, `cursor: not-allowed`

---

## Token Quick Reference (CSS variable names)

Use these in all component CSS. Both naming forms are valid — they alias to each other.

| Intent | CSS Variable (short) | CSS Variable (full) |
|--------|---------------------|---------------------|
| Brand primary | `--color-brand-primary` | — |
| Surface default | `--surface-default` | `--color-surface-default` |
| Surface subtle | `--surface-subtle` | `--color-surface-subtle` |
| Surface raised (cards) | `--surface-raised` | `--color-surface-raised` |
| Surface overlay (modals) | `--surface-overlay` | `--color-surface-overlay` |
| Text primary | `--text-primary` | `--color-text-primary` |
| Text secondary | `--text-secondary` | `--color-text-secondary` |
| Text on brand bg | `--color-brand-on-primary` | — |
| Border default | `--border-default` | `--color-border-default` |
| Border subtle | `--border-subtle` | `--color-border-subtle` |
| Focus ring | `--border-focus` | `--color-border-focus` |
| Card shadow | `--elevation-raised` | `--elevation-2` |
| Modal shadow | `--elevation-overlay` | `--elevation-5` |
| Button radius | `--radius-button-lg` | — |
| Card radius | `--radius-card` | — |
| Input radius | `--radius-input` | — |
| Spacing (padding) | `--space-inset-md` | `--space-md` |
| Spacing (gap) | `--space-gap-md` | `--space-md` |
| Success | `--color-success` | — |
| Error | `--color-error` | — |
| Warning | `--color-warning` | — |

---

## Governance Decision Tree

Execute this sequence for every component you build:

1. **Read brand** — check `data-brand` on root; apply the preset row from the table above.
2. **Read theme** — check `data-theme`; if `dark` or `data-brand="etihad"`, apply dark mode rules.
3. **Read direction** — check `dir` and `lang`; if RTL, use logical properties only, flip directional icons.
4. **Identify component type** — button / card / input / modal / overlay → select the correct `--radius-*` and `--elevation-*` tokens.
5. **Implement all 5 states** — default, hover, active, focused, disabled. No exceptions.
6. **Verify token usage** — zero hardcoded hex values; zero `--primitive-*` in component CSS; zero physical margin/padding properties in RTL contexts.
7. **Verify accessibility** — 44×44px hit targets, contrast ratios, ARIA roles, reduced-motion.

---

## Icons

**Full library:** `project/assets/icons/library/` — 1,177 SVG icons (Untitled UI set).
**Curated sets:** `project/assets/icons/general/` (UI), `project/assets/icons/maps-travel/` (travel).
**Index:** `project/assets/icons/icons-index.json` — maps icon name → category → keywords.

Usage rules:
- Decorative icons (visual accent only): `aria-hidden="true"`
- Informational icons (convey meaning without adjacent text): `aria-label="[description]"`
- Standard sizes: `16px` (inline/badge), `20px` (button/input), `24px` (standalone/nav)
- Always use `currentColor` fill so icons inherit text color and respect dark mode automatically.

```html
<!-- Decorative -->
<img src="assets/icons/library/star-01.svg" aria-hidden="true" width="20" height="20" />

<!-- Informational -->
<img src="assets/icons/library/alert-circle.svg" aria-label="Warning" width="20" height="20" />
```

---

## Playground Data

Live hotel content for realistic prototypes. 19 CSV files in `project/playground_data/`.
See `project/playground_data/PLAYGROUND_DATA.md` for full schema reference.

**Most useful files:**
| File | What it gives you |
|------|------------------|
| `hotels_demo.csv` | Hotel names, cities, star ratings, guest scores, review counts |
| `hotel_images.csv` | Real image URLs at 70px / 350px / 1000px for any property |
| `videos_unravel.csv` | Hotel video URLs (low/med/mini) + thumbnail images |
| `demo_cities.csv` | 9 destination cities with hero images |
| `hotel_amenities.csv` | Per-property amenity list with categories |
| `page_sections.csv` | Page layout config: section types, card styles, background styles |

Real image example from `hotel_images.csv`:
```
https://i.travelapi.com/lodging/116000000/115700000/115695900/115695865/425570ee_z.jpg
```

---

## Spacing Grid

Always use multiples of 4px. Never place arbitrary pixel values.

| Token | Value | Use |
|-------|-------|-----|
| `--space-xs` / `--space-inset-xs` | 4px | Icon padding, micro gaps |
| `--space-sm` / `--space-inset-sm` | 8px | Tight internal padding |
| `--space-md` / `--space-inset-md` | 12px | Default padding |
| `--space-lg` / `--space-inset-lg` | 16px | Standard padding |
| `--space-xl` / `--space-inset-xl` | 20px | Comfortable padding |
| `--space-2xl` / `--space-inset-2xl` | 24px | Spacious padding |
| `--space-3xl` | 32px | Section gaps |
| `--space-4xl` | 40px | Large section gaps |

---

## Typography

Always pair size with its matching line-height token. Do not mix sizes and line heights arbitrarily.

| Role | Size var | Line-height var | Weight |
|------|----------|----------------|--------|
| Display XL | `--text-display-xl-size` (52px) | `--text-display-xl-line` (64px) | 600 |
| H1 | `--text-h1-size` (36px) | `--text-h1-line` (56px) | 600 |
| H2 | `--text-h2-size` (32px) | `--text-h2-line` (36px) | 600 |
| H3 | `--text-h3-size` (24px) | `--text-h3-line` (32px) | 700 |
| H4 | `--text-h4-size` (20px) | `--text-h4-line` (28px) | 700 |
| Body 1 | `--text-body1-size` (16px) | `--text-body1-line` (24px) | 400 |
| Body 3 | `--text-body3-size` (14px) | `--text-body3-line` (20px) | 400 |
| Label SM | `--text-label-sm-size` (12px) | `--text-label-sm-line` (16px) | 500 |

Or use utility classes: `.text-display-xl`, `.text-h1`–`.text-h5`, `.text-body1`, `.text-body3`, `.text-label`

---

## Core Component Specs

> **Open `project/component-patterns.html` in a browser to see all of these rendered.** The specs below are the exact values to reproduce each component. Never deviate — consistency across the product is what makes it feel like "Unravel".

### Score Badge
```css
background: #005eb8;  color: #fff;
border-radius: 6px 6px 6px 0;   /* bottom-left corner is square */
font-size: 12px;  font-weight: 700;  padding: 3px 6px;
```

### Stars
```css
color: #e09804;  /* gold — never yellow, never orange */
font-size: 11px (cards) / 13px (detail page);
empty star: color #d1d5db;
```

### Tag / Ribbon (top-left of card images)
Arrow-shaped, not a flat badge. Always navy `#001325`.
```html
<div style="position:absolute;top:0;left:0;display:flex;height:24px">
  <div style="background:#001325;color:#fff;font-size:11px;font-weight:500;padding:0 8px;display:flex;align-items:center">Most Booked</div>
  <svg width="12" height="24" viewBox="0 0 12 24"><path d="M0 0h8C10 0 12 2 10 4L1 23C0.5 24 0 24 0 24V0z" fill="#001325"/></svg>
</div>
```
Smaller variant (search cards): `height:20px`, `font-size:9px`, arrow `width:10 height:20`, path `"M0 0h7C8.5 0 10 2 8 4L1 19..."`.

### Filter Chips
```css
height: 32px;  padding: 0 14px;  border-radius: 99px;  /* pill shape */
/* Default */ border: 1px solid #d1d5db;  background: #fff;  color: #374151;
/* Active  */ background: #5239ed;  border: none;  color: #fff;
font-size: 13px;  font-weight: 500;
```
Always in a horizontally scrolling row with no visible scrollbar.

### Buttons
```css
border-radius: 12px;  /* ALL button variants */
font-family: 'Albert Sans', sans-serif;

/* Primary */  background: #5239ed;  color: #fff;
/* Hover   */  background: #3611a3;
/* Active  */  background: #200b41;
/* Secondary */ border: 1px solid #005eb8;  color: #005eb8;  background: transparent;
/* Ghost   */  color: #005eb8;  background: transparent;  hover: bg #ccdff1;
/* On-dark */  background: rgba(255,255,255,.15);  border: 1px solid rgba(255,255,255,.4);  color: #fff;
/* Danger  */  background: #d80027;  color: #fff;
/* Disabled */ background: #e5e7eb;  color: #9ca3af;  cursor: not-allowed;

/* Large */ height: 48px;  font-size: 16px;  padding: 12px 20px;
/* Small */ height: 32px;  font-size: 14px;  padding: 4px 12px;
```

### Text Inputs
```css
height: 44px;  border-radius: 12px;
border: 1px solid #d1d5db;  /* default */
border: 2px solid #9895ff;  box-shadow: 0 0 0 3px rgba(82,57,237,.10);  /* focused */
border: 1.5px solid #d80027;  /* error */
background: #f3f4f6;  color: #9ca3af;  /* disabled */
font-size: 15px;  font-family: 'Albert Sans', sans-serif;
```
Search input: always `border: 2px solid #9895ff` (unfocused too), icon at `left: 12px`, `padding-left: 38px`.

### Counter / Stepper
```css
/* Wrapper */ border: 1px solid #d1d5db;  border-radius: 12px;  height: 44px;  overflow: hidden;
/* Buttons */ width: 44px;  height: 44px;  background: #f9fafb;  font-size: 18px;
/* Buttons:hover */ background: #e5e7eb;
/* Value   */ min-width: 44px;  font-size: 16px;  font-weight: 500;  text-align: center;
```

### Tabs
```css
/* Bar */ border-bottom: 1px solid #e5e7eb;
/* Item */ height: 40px;  font-size: 13px;  border-bottom: 2px solid transparent;
/* Active */ border-bottom-color: #5239ed;  color: #5239ed;  font-weight: 700;
/* Inactive */ color: #6b7280;  font-weight: 500;
```

### Location Line
Purple dot before text (not a pin SVG on cards):
```html
<div style="display:flex;align-items:center;gap:4px;font-size:12px;color:#6b7280">
  <div style="width:8px;height:8px;background:#5239ed;border-radius:50%;flex-shrink:0"></div>
  Dubai, UAE
</div>
```
Use the pin SVG only on detail pages and search result cards.

### Amenity Chips (inside cards)
```css
/* On discovery cards */  background: #f3f4f6;  color: #374151;  border-radius: 99px;  font-size: 10px;  padding: 3px 8px;
/* On search cards */     background: #f3f4f6;  color: #374151;  border-radius: 4px;   font-size: 9px;   padding: 2px 5px;
/* On detail page */      background: #f3f4f6;  color: #374151;  border-radius: 99px;  font-size: 11px;  padding: 4px 10px;
```

### Section Header
```html
<div style="display:flex;justify-content:space-between;align-items:center;padding:0 16px;margin-bottom:12px">
  <span style="font-size:16px;font-weight:700;color:#111827">Top destinations</span>
  <span style="font-size:13px;color:#005eb8;font-weight:500;cursor:pointer">See all →</span>
</div>
```
"See all →" is always `#005eb8` (blue), not purple.

### Play Button Overlay (on all card images)
All card images imply video. Always include a play button:
```html
<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center">
  <div style="width:36px;height:36px;border-radius:99px;background:rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center">
    <svg width="12" height="14" viewBox="0 0 12 14" fill="#fff"><path d="M2 1l10 6-10 6V1z"/></svg>
  </div>
</div>
```
Smaller variant for search cards: `width:28 height:28`, icon `width:10 height:12`.

### Heart / Save Button (card images)
```html
<button style="position:absolute;top:8px;right:8px;width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.85);border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;color:#6b7280">♡</button>
```

### Elevation
```
Flat (borders, no shadow):  border: 1px solid #e5e7eb
Raised (cards, default):    box-shadow: 0px 6px 24px 0px rgba(11,12,21,0.10)
Overlay (modals, drawers):  box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.15)
Dark mode (Etihad):         box-shadow: inset 0 1px 0 rgba(255,255,255,.08), 0 4px 20px rgba(82,57,237,.12)
```

---

## Card Anatomy Rules

**Discovery Card (vertical — carousels, featured sections)**
- Container: `width: 176px`, no box border-radius on wrapper — only on image
- Image: `height: 220px`, `border-radius: 8px`, gradient bg, play button overlay, heart button, optional ribbon tag
- Body: naked below image (no card bg), `padding-top: 8px` only
- Price: right-aligned, `18px font-weight 500`, use "from $X" phrasing
- Stars + score inline (blue star icon + number), not the score badge atom

**Search Result Card (horizontal — search results lists)**
- ALWAYS horizontal: `display: flex`, image on left (`width: 110px`), details right
- Container: `border-radius: 8px`, `border: 1px solid #e5e7eb`, `box-shadow: 0 2px 8px rgba(0,0,0,.06)`
- First/selected result gets `border-color: #5239ed` (purple border highlight)
- Score badge atom in footer (bottom-left cut corner)
- Amenity chips: `border-radius: 4px` (rectangular, not pill)
- Price: right-aligned, `16px font-weight 700`

**Deal Card (deals feed)**
- Full container width, `border-radius: 12px`, `box-shadow: 0 2px 12px rgba(0,0,0,.07)`
- Hero image: `height: 150px`, play button `44×44px`, discount badge top-left (red), deal tag top-right (dark blur)
- Countdown timer bottom-left of image (clock icon + text, white)
- CTA button: `#5239ed`, `border-radius: 10px`, right-aligned in footer

**⚠ Critical Rules:**
- Search results are HORIZONTAL cards, NEVER a CSS grid of vertical cards on mobile
- ALL card images must have a play button overlay (they imply video content)
- Discovery cards have NO elevation shadow — they're naked below the image
- Search and deal cards use the raised shadow (`0px 6px 24px rgba(11,12,21,0.10)`)

---

## Page Layout Patterns

### Mobile Screen Structure (always follow this order)
```
StatusBar (44px, matches page/hero bg)
Hero / Page Header (purple gradient on home; white bg on content screens)
  └── Bridging Search Bar (home only — floats between hero and content)
Content area (scrollable; bg #f9fafb for listing screens, #fff for detail)
BottomNav (sticky, 80px)
```

### Hero Section (Home screen)
- Background: `linear-gradient(160deg, #5239ed 0%, #200b41 100%)`
- Logo: `width: 36px`, `border-radius: 8px`, above headline
- Headline: `28px / 700 / white`, line-height 1.25
- Perks: `✓` in gold `#e09804`, text `rgba(255,255,255,.88)`, `13px / 500`
- CTA: `background: rgba(255,255,255,.15)`, `border: 1px solid rgba(255,255,255,.5)`, `border-radius: 12px`

### Bridging Search Bar (home screen only)
```css
position: absolute;  left: 14px;  right: 14px;
height: 44px;  border-radius: 12px;
border: 2px solid #9895ff;       /* purple focus ring color, always on */
background: #fff;
box-shadow: 0 4px 12px rgba(82,57,237,.2);
/* Container margin-bottom: -22px to overlap into content section below */
```
Contains typewriter text: "Find deals for [City]" with purple cursor. Clicking navigates to Explore/Search.

### Bottom Navigation (Mobile)
```css
height: 80px;  background: #fff;
border-top: 1px solid #eeede1;
box-shadow: 0 0 2px rgba(0,0,0,.16);
/* 5 items: Home | Aide | [FAB Explore] | Deals | More */
```
- Active state: `40×28px` pill indicator, `border-radius: 12px`, `background: #e5e7eb`
- Active icon/label color: `#005eb8` (blue — NOT purple)
- Inactive: `color: #6b7280`
- Labels: `font-size: 10px`
- Center FAB: `48×48px`, `border-radius: 99px`, `background: #36118e`, `margin-top: -12px`, `border: 2px solid #fff`

### Desktop / Web Layout
```
Fixed header (height: 64px)
  - Transparent + white logo text over hero
  - White + backdrop-blur on scroll (background: rgba(255,255,255,.88))
  - Logo text transitions: white → accent color
Full-viewport hero (min-height: 100dvh)
Content sections (max-width: 1280px, centered, padding: 0 20px)
No bottom nav — use top nav links
```
Desktop search results: `grid-template-columns: repeat(3, 1fr)` with horizontal cards stretched full-width, OR a 3-column grid of vertical cards (both acceptable on desktop — use horizontal on mobile always).

---

## Always Import

```html
<link rel="stylesheet" href="../../colors_and_type.css">
```

or from project root:

```html
<link rel="stylesheet" href="project/colors_and_type.css">
```

---

## Lucent UI Component Library

Lucent UI is integrated at `project/lucent-ui/`. It provides 28 atoms, 25+ molecules, 4 chart components, and 15 UI patterns — all wired to the Unravel token system via the token bridge.

### Integration files

| File | Purpose |
|------|---------|
| `project/lucent-ui/token-bridge.css` | Maps all `--lucent-*` CSS vars → Unravel semantic tokens. Import after `colors_and_type.css` in every HTML artifact. |
| `project/lucent-ui/unravel-presets.ts` | 9 brand preset objects for `<LucentProvider>` in React builds. |
| `project/lucent-ui/token-bridge-test.html` | Visual smoke test — all 9 brands rendered side by side. |

### Using Lucent components in HTML prototypes

Import both CSS files. That's it — all Lucent components are already branded.

```html
<link rel="stylesheet" href="project/colors_and_type.css">
<link rel="stylesheet" href="project/lucent-ui/token-bridge.css">
```

Brand and theme cascade from `data-brand` / `data-theme` on the root element exactly as before.

### Using Lucent components in React builds

```tsx
import 'project/colors_and_type.css';                          // fonts + Unravel tokens
import { LucentProvider } from 'lucent-ui';
import { unravelPresets } from 'project/lucent-ui/unravel-presets';

// Pick the partner brand (e.g. from env or runtime config):
<LucentProvider {...unravelPresets.etihad}>
  <App />
</LucentProvider>
```

Available preset keys: `unravel` · `uob` · `eib` · `dib` · `tawuniya` · `amex` · `enbdx` · `etihad` · `ing`

For dynamic brand selection at runtime:
```tsx
import { getPreset, type BrandName } from 'project/lucent-ui/unravel-presets';
const brand = process.env.PARTNER_BRAND as BrandName;
<LucentProvider {...getPreset(brand)}>
```

---

### Component Catalog

**When to reach for a Lucent component vs. building custom:**
- Use Lucent atoms/molecules for standard UI primitives (buttons, inputs, cards, modals, tables, forms).
- Build custom only for travel-domain-specific components (hotel cards, destination strips, price badges, map overlays) — these don't exist in Lucent and should use Unravel tokens directly.

#### Atoms (28)

| Component | When to use |
|-----------|-------------|
| `Button` | All CTA, form submit, action triggers. Variants: `primary` `secondary` `outline` `ghost` `danger`. Sizes: `2xs` `xs` `sm` `md` `lg`. |
| `Input` | Text, email, search, password fields. Supports `label`, `errorText`, `helperText`, `leftElement`, `rightElement`, prefix/suffix addons. |
| `Textarea` | Multi-line text input. Same label/error API as Input. |
| `Select` | Dropdown select. Use for ≤12 options; use Combobox for searchable/longer lists. |
| `Combobox` | Searchable dropdown. Use for destinations, hotels, airports (long lists). |
| `Checkbox` | Boolean toggle within a form. |
| `Radio` | Mutually exclusive choice within a group. |
| `Toggle` | On/off switch. Use for settings and preferences. Sizes: `sm` `md` `lg`. |
| `Slider` | Range input (price filter, distance, rating threshold). |
| `Badge` | Status labels (Available, Sold Out, New). Not interactive. |
| `Tag` | Removable labels (selected filters, amenity chips). |
| `Chip` | Selectable filter options (hotel category, theme, star rating). |
| `Avatar` | User/partner profile image with fallback initials. |
| `Spinner` | Loading indicator. Use inside buttons (`loading` prop) or as a page loader. |
| `Progress` | Booking step progress, upload progress. |
| `Tooltip` | Contextual hint on hover. Keep copy under 60 chars. |
| `Divider` | Visual separator between sections. |
| `Icon` | Wraps Lucent's icon set. For Unravel's Untitled UI icons, use `<img>` from `assets/icons/library/`. |
| `Text` | Semantic text block with built-in variant scale. |
| `Stack` | Vertical/horizontal layout primitive with gap control. |
| `Row` | Single horizontal row with alignment control. |
| `ButtonGroup` | Grouped buttons sharing a border radius. |
| `SplitButton` | Primary action + dropdown trigger combined. |
| `SegmentedControl` | Tab-like toggle between 2–5 mutually exclusive views (Traditional / AI mode). |
| `NavLink` | Navigation item with active state. |
| `ColorPicker` | Brand/theme colour selector (admin/config UIs). |
| `ColorSwatch` | Displays a colour sample. |
| `CodeBlock` | Syntax-highlighted code display (developer-facing UIs). |
| `Table` | Sortable data table with sticky header. |

#### Molecules (25+)

| Component | When to use |
|-----------|-------------|
| `Card` | General-purpose content container. Use for hotel cards, info panels, stat blocks. |
| `Alert` | Inline status messages (success, warning, error, info). |
| `FormField` | Label + Input + error/helper text wired together. Prefer over raw Input in forms. |
| `SearchInput` | Search bar with clear button and loading state. Use for destination/hotel search. |
| `Tabs` | Content switching (hotel details: Overview / Rooms / Reviews / Map). |
| `Menu` | Dropdown action menu. Use for `…` overflow actions. |
| `MultiSelect` | Multi-choice dropdown (amenity filter, theme filter). |
| `Breadcrumb` | Navigation trail (Home › Paris › Hotel). |
| `Stepper` | Step-by-step progress (booking flow: Search → Select → Review → Pay). |
| `Toast` | Ephemeral notification (booking confirmed, error saving). |
| `PageHeader` | Page title + subtitle + action button row. |
| `PageLayout` | Full-page scaffold with sidebar, header, content area. |
| `NavMenu` | Sidebar navigation tree. |
| `DataTable` | Full-featured table with sorting, filtering, pagination. Use for admin/reporting. |
| `EmptyState` | Zero-result placeholder with icon, title, CTA. |
| `Skeleton` | Loading placeholder. Always use instead of spinners for content areas. |
| `Collapsible` | Expandable section (FAQ, policy details, filter group). |
| `DatePicker` | Single-date input with calendar popover. Use for check-in/check-out. |
| `DateRangePicker` | Date range input. Use for trip date selection. |
| `FileUpload` | Drag-and-drop file upload. |
| `Timeline` | Chronological event list (booking history, itinerary). |
| `CommandPalette` | Keyboard-driven search/action launcher. |
| `FilterSearch` | Filter panel search input. |
| `FilterSelect` | Single-select filter chip group. |
| `FilterMultiSelect` | Multi-select filter chip group. Use for amenity/theme filters. |

#### Charts (4)

| Component | When to use |
|-----------|-------------|
| `AreaChart` | Price trends over time, booking volume. |
| `BarChart` | Comparison across hotels, categories, periods. |
| `DonutChart` | Composition breakdown (booking source, room type split). |
| `SparkLine` | Inline mini-chart (price trend in a card). |

#### UI Patterns (15)

Pre-composed multi-component layouts. Use as starting points, not rigid templates.

| Pattern | What it builds |
|---------|---------------|
| `DashboardHeader` | Page header with title, subtitle, date range, and action buttons. |
| `MetricsDashboard` | KPI cards row + chart area. |
| `StatsRow` | Horizontal row of stat cards (total bookings, revenue, occupancy). |
| `ActivityFeed` | Scrollable event feed (recent bookings, notifications). |
| `NotificationFeed` | Notification list with read/unread states. |
| `SearchFilterBar` | Horizontal search + filter chip row. Good for hotel results header. |
| `SearchFilterPanel` | Vertical filter sidebar (price range, stars, amenities, themes). |
| `ProfileCard` | User/partner profile with avatar, name, stats, actions. |
| `PricingTable` | Plan comparison table (membership tiers). |
| `OnboardingFlow` | Multi-step wizard for new user/partner setup. |
| `MultiStepWizard` | Generic step-by-step flow. Use for booking confirmation flow. |
| `FormLayout` | Labeled form with sections, validation, and submit. |
| `SettingsPanel` | Grouped settings rows with toggles and inputs. |
| `TabPage` | Full page with sticky tab bar and scrollable content areas. |
| `CollapsibleCard` | Card with expandable detail section (hotel policies, room details). |

---

### Lucent Component Rules

1. **Never override `--lucent-*` variables directly in component CSS.** They are controlled by the token bridge. If a component needs a different color, use Unravel semantic tokens and let the bridge translate.
2. **Lucent components handle all 5 interaction states internally** — do not add extra hover/active/focus CSS on top of them.
3. **For travel-domain components** (hotel cards, price badges, destination carousels), build with Unravel tokens directly. Do not force-fit a Lucent Card when the layout is structurally different.
4. **Manifest files** (`*.manifest.ts` in `src/components/`) contain prop documentation, usage examples, and accessibility notes. Read the manifest before using a component in production code.
5. **Lucent's `LucentProvider` injects tokens via `<style>` in `<head>` using `useLayoutEffect`** — this fires after the CSS file loads, so LucentProvider token values take precedence over the CSS bridge in React builds. The CSS bridge is authoritative for HTML prototypes only.
