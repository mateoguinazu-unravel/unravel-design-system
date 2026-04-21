# Unravel Design System

White-label travel platform design system used across 9 enterprise partner brands — Emirates NBD, Tawuniya, American Express, UOB, EIB, DIB, ENBDX, ING, and Unravel core.

Built to feed Claude Code (and other coding agents) with everything needed to build screens, components, and flows that match the live Unravel product exactly.

---

## Start Here

Before building anything, read these files in order:

| File | What it tells you |
|------|------------------|
| `project/APP_ARCHITECTURE.md` | Every page in the product — layout, components, content, user flows |
| `project/component-patterns.html` | Every core component rendered with exact CSS specs — open in a browser |
| `project/SYSTEM_GOVERNANCE.md` | Non-negotiable rules: tokens, dark mode, RTL, accessibility, interactions |
| `project/DESIGN_TOKENS.md` | All 313 design tokens, alias chains, and Figma mappings |
| `CLAUDE.md` | Full reference for Claude Code — brand presets, component catalog, layout rules |

---

## What's Inside

```
project/
├── APP_ARCHITECTURE.md       — Product map: every page, layout, flows, data types
├── component-patterns.html   — Live visual reference for every core component
├── SYSTEM_GOVERNANCE.md      — Master rules (tokens, dark mode, RTL, a11y)
├── DESIGN_TOKENS.md          — 313 token definitions + alias chains
├── colors_and_type.css       — CSS token implementation (import in every artifact)
├── assets/
│   ├── icons/library/        — 1,177 SVG icons (Untitled UI set)
│   ├── logos/                — Brand logos for all 9 partners
│   └── illustrations/
├── fonts/                    — Local woff2/ttf for all partner typefaces
├── playground_data/          — 19 hotel content CSVs with real images and video URLs
├── preview/                  — 13 standalone HTML design system reference cards
├── lucent-ui/                — Integrated component library (28 atoms, 25+ molecules)
│   ├── token-bridge.css      — Maps all --lucent-* vars to Unravel tokens
│   ├── unravel-presets.ts    — 9 brand preset objects for LucentProvider
│   └── src/                  — Full component source
└── ui_kits/unravel/
    └── index.html            — Canonical React mobile UI kit (matches Figma)
```

---

## Activating a Brand

Set `data-brand` on the root element. All token overrides cascade automatically.

```html
<html data-brand="emiratesnbd" data-theme="light">
```

| Brand | `data-brand` | Primary Color | Font |
|-------|-------------|---------------|------|
| Unravel | `unravel` | `#5239ed` purple | Albert Sans |
| Emirates NBD | `enbdx` | `#072447` navy | Plus Jakarta Sans |
| Tawuniya | `tawuniya` | `#6b47f5` purple | Tawuniya — **RTL** |
| Amex | `amex` | `#006fcf` blue | BentonSans |
| UOB | `uob` | `#005eb8` blue | Roboto |
| EIB | `eib` | `#461e57` deep purple | Open Sans |
| DIB | `dib` | `#153e35` teal | Neo Sans Std |
| ING | `ing` | `#ff6200` orange | ING Me |
| Etihad | `etihad` | `#c9a84c` gold | Etihad Altis — **Dark theme** |

---

## Always Import

```html
<link rel="stylesheet" href="project/colors_and_type.css">
```

For Lucent UI components, also add:

```html
<link rel="stylesheet" href="project/lucent-ui/token-bridge.css">
```

---

## Key Rules (Never Violate)

- **Tokens only** — zero hardcoded hex values in component CSS; use `--color-*` semantic tokens
- **Search results are horizontal cards** — never a grid of vertical cards on mobile
- **All card images have a play button overlay** — the platform uses video content throughout
- **No login system** — users arrive from partner apps; never add sign in / sign up UI
- **Dark mode** — never use dark drop shadows; use inset top-edge highlights (see `SYSTEM_GOVERNANCE.md`)
- **RTL** — always use CSS logical properties; Tawuniya requires `dir="rtl"` + `lang="ar"`

---

## Platform at a Glance

Unravel is a white-labeled hotel booking platform embedded in bank and credit card partner apps. Users arrive pre-authenticated from their bank's app and get a fully branded travel experience. There are no user accounts or passwords — bookings are retrieved by email verification code.

**Pages:** Home · Inspiration (video feed) · Aide (AI assistant) · Search · Search Listing (list + map) · Destination · Attraction · Hotel Detail · Hotel Rooms · Booking Review · Payment · Bookings · Support

**No:** login, user profiles, flights, cars, currency selector, wishlist persistence, review submission.
