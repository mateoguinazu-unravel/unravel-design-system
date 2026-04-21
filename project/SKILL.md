---
name: unravel-design
description: Use this skill to generate well-branded interfaces and assets for Unravel — an enterprise white-label travel OS used by partners like Amex, Etihad, Tawuniya, and UOB. Contains design rules, tokens, fonts, assets, icons, and playground data for prototyping or production work.
user-invocable: true
---

**Start here:** Read `CLAUDE.md` in the project root — it is the single entry point for all design system rules, token references, brand presets, and file locations.

Then read the files it points to as needed:
- `SYSTEM_GOVERNANCE.md` — master rules for interaction states, dark mode, RTL, accessibility, and the governance decision tree
- `DESIGN_TOKENS.md` — all 313 token definitions with Figma mappings and alias chains
- `colors_and_type.css` — the CSS implementation to import into every artifact

**Building artifacts (visual mocks, throwaway prototypes):**
1. Read `CLAUDE.md` to get brand rules and the governance decision tree.
2. Choose a `data-brand` value from the brand presets table.
3. Import `colors_and_type.css` — all color, type, spacing, and radius tokens are in there.
4. Copy needed assets (icons from `assets/icons/library/`, logos from `assets/logos/`).
5. Use real hotel content from `playground_data/` — see `playground_data/PLAYGROUND_DATA.md` for CSV schemas and image/video URL examples.
6. Output a static HTML file the user can open directly.

**Building production code:**
1. Same steps above, but implement components as reusable React/TypeScript or framework components.
2. Only reference semantic tokens (e.g. `var(--surface-default)`, `var(--space-inset-md)`) — never hardcode hex or pixel values.
3. Always implement all 5 interaction states and accessibility requirements from `SYSTEM_GOVERNANCE.md`.

**If invoked without specific guidance:** Ask what the user wants to build, what brand/partner they're targeting, and whether they need a quick visual prototype or production-quality code. Then act as an expert product designer who understands the full white-label system.
