# Unravel Design System

## Overview

**Unravel** is an enterprise-grade travel operating system. **Unravel DS** is a highly scalable, white-label design system that enables global B2B partners — banks, airlines, and super-apps (Amex, Etihad, Smiles, Tawuniya) — to embed a wanderlust-driven travel inspiration and booking platform into their own digital products.

The design system is structured as a two-tier token architecture and is built to serve multiple brand skins simultaneously via CSS custom properties.

**Figma source:** `[DS] Unravel (White Label).fig` — 59 pages, 382 frames.  
> If you have access to the Figma file, look for the mounted `.fig` virtual filesystem for exact component pseudocode.

---

## File Index

| Path | Description |
|------|-------------|
| `README.md` | This file — system overview, foundations, guidelines |
| `colors_and_type.css` | Full CSS variable token system: primitives, semantics, spacing, typography, radius |
| `assets/` | Logos, icons (SVG), illustrations |
| `assets/icons/maps-travel/` | Travel-specific icon set (SVG) |
| `assets/icons/general/` | General UI icons (SVG) |
| `preview/` | Visual design system cards (register in Design System tab) |
| `ui_kits/unravel/` | High-fidelity mobile UI kit — Unravel white-label travel app |
| `SKILL.md` | Agent skill entrypoint |

---

## Products

### 1. Unravel White-Label Mobile App
The primary product is a mobile-first travel booking and inspiration app. Partners receive a fully skinned version. Core screens:
- **Hero / Home** — inspirational banner with deals headline, search bar, destination cards
- **Search** — destination search with animated typewriter placeholder
- **Explore** — discovery grid of hotel cards with imagery
- **Deals** — promotional cards with imagery and CTA
- **Bottom Navigation** — Home, Aide, Explore (center FAB), Deals, More

### 2. Partner Brand Skins
Each partner applies a `[data-brand="X"]` attribute to override tokens:

| Brand | Radius | Primary Color | Notes |
|-------|--------|---------------|-------|
| Unravel (default) | 12px | `#5239ed` (purple) | Light mode default |
| Amex | 0–4px | Partner blue | Sharp geometry |
| Tawuniya | 24–32px / pill | Partner color | Fully rounded |
| Etihad | 12px | `#c9a84c` (gold) | Native dark theme |
| Smiles | Partner | Partner | — |

---

## CONTENT FUNDAMENTALS

### Voice & Tone
- **Wanderlust-forward** — copy evokes aspiration, discovery, and excitement
- **Clear & direct** — travel is transactional; clarity wins over cleverness
- **Second person** — addresses the user directly ("Save Big", "Find deals for…", "Members Save Big, up to 50% Off on stays!")
- **Action-oriented** — CTAs are short verbs: "See deals", "All deals →", "Explore"
- **Benefit-led** — leads with the value ("Members Save Big", "Up to 50% Luxury European Stays")
- **No emoji** in product UI — emoji are not used in the interface
- **Title case** for headings; sentence case for body copy
- **Numbers** are used assertively: "50%", "24/7 support", "Instant Confirmation"
- **Trust signals** inline: "24/7 support", "Instant Confirmation", "Best Price Guarantee"

### Copy Patterns
- Hero: bold claim → supporting detail → CTA
- Cards: location → property name → rating → price
- Section labels: short noun phrases ("Today's best deals", "Popular Trips")
- Search placeholder: "Find deals for [animated destination]"

---

## VISUAL FOUNDATIONS

### Color System
Two-tier: **Primitive** (raw hex values) → **Semantic** (functional roles). Components always reference semantic tokens.

**Key Palette:**
- **Brand Purple:** `#5239ed` — primary actions, hero backgrounds, nav active state
- **Brand Deep:** `#200b41` — deep dark surfaces, text on light
- **Action Blue:** `#005eb8` — secondary actions, outlined buttons, links
- **Neutral Gray:** `#111827` (text), `#6b7280` (secondary), `#d1d5db` (borders)
- **Gold:** `#e09804` — premium signals, star ratings
- **Error Red:** `#d80027`
- **Success Green:** `#10b981`
- **Light Blue Tint:** `#ccdff1` — subtle backgrounds, info

### Typography
- **Primary font:** Albert Sans (Google Fonts) — used for all display, headings, body
  - Display XL: 52px/64px SemiBold — hero headlines, page titles
  - H1: 36px/56px SemiBold
  - H2: 32px/36px SemiBold
  - H3: 24px/32px Bold/Medium/Regular
  - H4: 20px/28px Bold/Medium
  - H5–H7: 16→14px Bold/Medium — component labels
  - Body 1: 16px/24px Regular — long-form reading
  - Body 3: 14px/20px Regular — descriptions
- **Secondary/UI font:** Roboto — button labels, table cells, data
- **Partner fonts:** Each B2B partner may inject their own (Etihad Altis, BentonSans, Tawuniya, ING Me, SF Pro, etc.)

> ⚠️ **Font substitution:** Albert Sans sourced from Google Fonts. For offline/production use, request `.woff2` files from the Unravel team. Roboto is similarly CDN-loaded.

### Spacing
Named scale: `none(0) → 2xs(2) → xs(4) → sm(8) → md(12) → lg(16) → xl(20) → 2xl(24) → 3xl(32) → 4xl(40) → 5xl(48) → 6xl(64) → 7xl(80) → 8xl(96) → 9xl(128)`

### Backgrounds & Surfaces
- Hero sections use **full-bleed brand purple** (`#5239ed`) with white text
- Cards use **white surfaces** with subtle shadow (elevation-raised)
- Promotional banners use **light purple tint** (`#dde6ff` / `rgb(221,226,255)`)
- Destination cards are **image-based** — full-bleed photography with bottom overlay
- No repeating patterns or textures; clean flat surfaces
- Imagery: warm-toned travel photography (destinations, hotels, beaches)

### Border & Radius
- Default component radius: **12px** (`--radius-lg`) — buttons, cards, inputs, modals
- Brand partners override via `[data-brand]` attribute
- Input focus: **2px solid `rgb(152,167,255)`** (light purple focus ring)
- Standard border: **1px solid `#d1d5db`**
- Section dividers: **1px solid `#e5e7eb`**

### Elevation / Shadow
- **Default:** no shadow — flat surface
- **Raised:** `0px 6px 24px rgba(11,12,21,0.10)` — cards, dropdowns
- **Overlay:** `0px 0px 10px rgba(0,0,0,0.15)` — modals, tooltips
- **Dark mode (LucentUI):** Use `inset 0 1px 0 rgba(255,255,255,0.08)` top-edge glow — NEVER `box-shadow: #000`

### Hover & Interaction States
- **Primary button hover:** darken purple (`#3611a3`)
- **Secondary button hover:** darken blue (`#004b93`)
- **Tertiary/ghost hover:** light blue tint background (`#ccdff1`)
- **Cards:** subtle lift via elevation-raised
- **Focus rings:** custom offset ring in brand blue `#005eb8` — never browser default

### Animation
- No heavy animations in the design system documentation
- Subtle: opacity transitions, slight transforms for hover states
- Loading states use spinner (circular, brand-colored stroke)
- Animated typewriter/marquee on search placeholder text

### Cards
- **Hotel cards:** rounded 12px, full-bleed image top, white content area below
  - Image → star rating → property name → location → price
  - Width: 192px (mobile discovery), wider on web
  - Tags: rounded pill badges (e.g., "Free Cancellation", "Breakfast Included")
- **Destination cards:** square image with pill label overlay
- **Deal/promo cards:** light purple bg, bold headline, primary CTA button

### Icons
See ICONOGRAPHY section below.

### RTL / i18n
- All layouts use **CSS logical properties** (`margin-inline-start`, `padding-block`, etc.)
- Arabic (RTL) flips automatically without stylesheet overrides
- No hard-coded `left`/`right` in component CSS

---

## ICONOGRAPHY

### Icon Library
The Figma file contains a large custom icon library organized into categories:
- `General/` — 180+ icons (search, close, filter, heart, share, star, etc.)
- `Maps-travel/` — 45 travel-specific (location pin, plane, luggage, hotel, beach, compass, bed, etc.)
- `Arrows/` — directional icons
- `Communication/`, `Finance-eCommerce/`, `Time/`, `Users/`, `Weather/`, `Security/`, etc.

All icons are **outlined SVGs** with a consistent stroke weight (approximately 1.5–2px at 24×24px). They are rendered as inline SVGs or `<img>` tags.

### Icon Copies in this Design System
Copied to `assets/icons/`:
- `maps-travel/` — location-pin, map, plane, luggage, compass, hotel, beach, star, bed
- `general/` — search, arrow, close, filter, heart, share, calendar, user, star-filled
- `finance/` — price-tag

### Usage Rules
- **Size:** 24×24px standard; 16×16px compact (small buttons)
- **Color:** Inherit from text color via `currentColor` or explicit semantic token
- **Do not** redraw icons — always copy the SVG files from `assets/icons/`
- **No emoji substitutes** for icons in product UI

### Partner / Third-party Logos
Copied to `assets/`:
- `logo-unravel-favicon.png` — Unravel logomark (favicon)
- `logo-unravel-white.png` — White logomark for dark hero backgrounds
- `logo-etihad.png` — Etihad partner logo

---

## Architecture Notes

### Two-Tier Token System
```
Primitive: --primitive-purple-600: #5239ed
    ↓
Semantic:  --color-brand-primary: var(--primitive-purple-600)
    ↓
Component: background-color: var(--color-brand-primary)
```
Never skip the semantic layer in components.

### White-Label Application
```html
<body data-brand="tawuniya">
  <!-- All components automatically adopt Tawuniya radius/colors -->
</body>
```

### WCAG & Accessibility
- Minimum contrast ratio: AA (4.5:1 for text, 3:1 for large text)
- Hit targets: minimum 44×44px
- Focus states: custom `outline: 2px solid var(--border-focus)` with `outline-offset: 2px`
- Never remove `outline` without replacement

### Fluent 2 Baseline
UX patterns follow Microsoft Fluent 2 principles: consistent density, predictable interactions, accessible defaults.
