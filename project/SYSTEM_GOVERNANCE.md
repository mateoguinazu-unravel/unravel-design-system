# SYSTEM_GOVERNANCE.md
> **Master Logic Rulebook** — `[DS] Unravel (White Label)`
> **Authority:** Senior Design System Architect · March 2026
>
> This file is the single source of truth for all component-building decisions.
> It governs an AI coding agent operating on this design system.
>
> **Companion files** (must be read before building any component):
> - `DESIGN_TOKENS.md` — all token definitions, values, and alias chains
>
> **Reading convention:** Rules are written in imperative form.
> `Always` = required without exception.
> `Never` = hard prohibition; no override permitted.
> `Prefer` = default choice; override only with documented justification.
> `If … then` = conditional logic to execute automatically.

---

## TABLE OF CONTENTS

1. [Foundation & Fluent 2 Principles](#1-foundation--fluent-2-principles)
2. [Brand Presets — White-Label Rules](#2-brand-presets--white-label-rules)
3. [Interaction & State Machine](#3-interaction--state-machine)
4. [Dark Mode & Elevation Protocol — LucentUI Rule](#4-dark-mode--elevation-protocol--lucent-ui-rule)
5. [Internationalization & RTL](#5-internationalization--rtl)
6. [Token Usage Contract](#6-token-usage-contract)
7. [Component Anatomy Rules](#7-component-anatomy-rules)
8. [Governance Decision Tree](#8-governance-decision-tree)

---

## 1. Foundation & Fluent 2 Principles

### 1.1 Governing Design System

This system is built **on top of Microsoft Fluent 2** as its foundational framework for:

- Component anatomy and structural composition
- Focus management and keyboard navigation order
- Accessibility requirements and ARIA pattern decisions
- Motion and animation timing curves
- Density and spacing rhythm defaults

Always treat Fluent 2 as the default behavioral specification for any component not explicitly overridden by rules in this file. When a conflict exists between Fluent 2 and a White-Label business rule defined in Section 2, the White-Label rule wins — but only for the visual/brand layer. Fluent 2 accessibility and interaction rules are never overridden.

---

### 1.2 Hit Target Requirements

Always ensure every interactive element meets a minimum touch target of **44×44px**, as mandated by Fluent 2, WCAG 2.5.5, and Apple HIG.

- Apply `min-width: 44px; min-height: 44px` to all clickable and tappable elements.
- If the visual size of a component is smaller than 44×44px (e.g., a 16px icon button), wrap it in a hit-area container that is at least 44×44px and use `padding` to expand the clickable zone without affecting layout.
- Never reduce a hit target below 44×44px for any reason, including compact layout modes, dense tables, or inline contexts.

```css
/* Correct: icon button with small visual but adequate hit target */
.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  min-height: 44px;
  padding: var(--space-inset-xs);
}
```

---

### 1.3 Contrast Ratios

Always meet or exceed the following contrast minimums, per WCAG 2.1 AA (default) and AAA (preferred):

| Context | Minimum Ratio | Target Ratio |
|---|---|---|
| Normal body text (< 18px regular, < 14px bold) | 4.5 : 1 | 7 : 1 |
| Large text (≥ 18px regular or ≥ 14px bold) | 3 : 1 | 4.5 : 1 |
| UI component boundaries (buttons, inputs, focus rings) | 3 : 1 | 4.5 : 1 |
| Decorative elements (non-informational icons, dividers) | No requirement | — |
| Disabled text and controls | No requirement (exempt) | — |

Never use a color pairing that has not been checked against these ratios. When generating components that display text on colored surfaces (e.g., `--color-surface-brand`, feedback banners), always pair:

- Light backgrounds → `--color-text-primary` or `--color-text-secondary`
- Dark/brand backgrounds → `--color-text-on-brand` or `--color-text-on-primary`
- Error surfaces → `--color-text-error` or `--color-text-on-primary` depending on surface luminance

---

### 1.4 ARIA & Semantic HTML

Always use native HTML semantics first before adding ARIA attributes.

- Use `<button>` for actions, `<a>` for navigation, `<input>` for data entry. Never use `<div>` or `<span>` as interactive elements unless wrapping a custom ARIA role.
- Always pair `role` with the required ARIA properties it mandates (e.g., `role="combobox"` requires `aria-expanded` and `aria-controls`).
- Always include `aria-label` or `aria-labelledby` on any icon-only button, icon-only link, or control without visible text.
- Always include `aria-live="polite"` on regions that update asynchronously (toast containers, loading states, validation messages).
- Never remove `tabindex` from focusable elements without replacing focus management with an explicit `focus()` call or a Fluent 2-compliant focus trap.

---

### 1.5 Motion & Animation

Follow Fluent 2 motion principles:

- Prefer `transition` durations of `150ms` (micro), `200ms` (default), or `300ms` (expressive).
- Always use `prefers-reduced-motion` as a media query override. When `prefers-reduced-motion: reduce` is active, remove all transitions and animations, or reduce them to instant state changes.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

- Never animate properties that trigger layout recalculation (`width`, `height`, `top`, `left`, `margin`, `padding`). Animate only `transform` and `opacity`.

---

## 2. Brand Presets — White-Label Rules

### 2.0 Preset Activation

A brand preset is activated by setting the `data-brand` attribute on the root `<html>` or `<body>` element:

```html
<!-- Unravel: default white-label showcase — no data-brand needed, or set explicitly -->
<html data-brand="unravel" dir="ltr" lang="en">

<!-- UOB: United Overseas Bank, LTR -->
<html data-brand="uob" dir="ltr" lang="en">

<!-- EIB: Emirates Islamic Bank, LTR -->
<html data-brand="eib" dir="ltr" lang="en">

<!-- DIB: Dubai Islamic Bank, LTR -->
<html data-brand="dib" dir="ltr" lang="en">

<!-- Tawuniya: Arabic, always RTL — must set both dir and lang -->
<html data-brand="tawuniya" dir="rtl" lang="ar">

<!-- Amex: American Express, LTR -->
<html data-brand="amex" dir="ltr" lang="en">

<!-- ENBDX: Emirates NBD, LTR -->
<html data-brand="enbdx" dir="ltr" lang="en">

<!-- Etihad: always dark mode — set data-theme="dark" alongside data-brand -->
<html data-brand="etihad" data-theme="dark" dir="ltr" lang="en">
```

When a `data-brand` attribute is present, immediately apply all rules in the corresponding preset below. If no `data-brand` is set, default to the **Unravel** brand profile.

Always read the active `data-brand` before generating any component. Never hardcode color hex values — always use the semantic tokens that resolve through the active brand's primitive layer.

---

### 2.1 Preset: Unravel — Default (`data-brand="unravel"` or no `data-brand`)

**Brand identity:** The white-label showcase brand. Modern fintech, approachable, purple-forward. This is the baseline all other presets override from.

#### Radius Rules
- Apply `--radius-button: var(--radius-pill)` — **50px** (fully pill-shaped). Unravel CTAs are always pill buttons.
- Apply `--radius-card: 12px` (`--radius-card`) for all card and panel containers.
- Apply `--radius-input: var(--radius-pill)` — **50px** for all form inputs and search fields.
- Apply `--radius-control: 8px` (`--radius-control`) for checkboxes and selection controls.

#### Color Rules
- The primary brand color resolves to **electric purple** (`#5239ED` at 500-weight). Always flow this through `--color-brand` and `--color-action-primary`.
- The secondary brand color is **vibrant orange** (`#FF7139`). Use `--color-brand-secondary` for accent moments, highlights, and secondary CTAs.
- Use `--color-surface-brand-subtlest` (`#ECEFFF`) for hero and section backgrounds to create a light purple wash.

#### Typography Rules
- `--font-body` resolves to `Albert Sans`. Always use this for all UI text.

#### Elevation Rules
- Apply `--elevation-1` for cards at rest. Unravel's visual language is light and airy.

---

### 2.2 Preset: UOB (`data-brand="uob"`)

**Brand identity:** United Overseas Bank. Established Asian banking institution. Clean, trustworthy, precise.

#### Radius Rules
- Apply **moderate rounding** — professional but not clinical.
- Apply `--radius-button: 8px` (`--radius-control`) for all action buttons.
- Apply `--radius-card: 12px` (`--radius-card`) for cards and panels.
- Apply `--radius-input: 8px` for all form controls.
- Apply `--radius-control: 4px` (`--radius-control` / xs) for checkboxes and radio buttons.
- Never use `--radius-pill` on any UOB interactive element.

#### Color Rules
- The primary brand color resolves to **UOB corporate blue** (`#005EB8` at 500-weight).
- Always use `--color-text-on-brand` (white) on brand-blue surfaces.
- The secondary brand color for UOB is **deep red** (`#FF001B`). Use `--color-brand-secondary` for critical alerts and accent moments only — never for primary actions.
- Prefer `--color-surface-default` (white) with `--color-border-default` as the base canvas. UOB's aesthetic is clean and document-like.

#### Typography Rules
- `--font-body` resolves to `Roboto`. Always use for all UI text in the UOB context.

#### Elevation Rules
- Apply `--elevation-1` for cards at rest. Keep the visual hierarchy flat and professional.

---

### 2.3 Preset: EIB — Emirates Islamic Bank (`data-brand="eib"`)

**Brand identity:** Emirates Islamic Bank. Modern Islamic finance. Premium, deep purple with green accents.

#### Radius Rules
- Apply **moderate rounding** consistent with premium banking.
- Apply `--radius-button: 12px` (`--radius-card`) for action buttons — rounded but not pill.
- Apply `--radius-card: 12px` for cards and containers.
- Apply `--radius-input: 12px` for form controls.
- Apply `--radius-control: 8px` for selection controls.
- Never use `--radius-pill` or `--radius-none` on primary interactive elements.

#### Color Rules
- The primary brand color resolves to **deep aubergine purple** (`#461E57` at 500-weight). This is a rich, dark purple. Always verify contrast — always pair with white text (`--color-text-on-brand`).
- Use `--color-surface-brand-subtle` (`#DAD2DD` for EIB) sparingly for section backgrounds to create a soft purple-grey wash.
- Use `--color-surface-brand-subtlest` (`#ECE8EE` for EIB) for hero backgrounds.
- The secondary brand color is **EIB Orange** (`#F36C21`). Use for accent marks, highlights, and promotional elements only — never as a primary action color.

#### Typography Rules
- `--font-body` resolves to `Open Sans`. Always use for all UI text in the EIB context.

#### Elevation Rules
- Apply `--elevation-2` for cards at rest. EIB's design language is premium and has slightly more depth presence.

---

### 2.4 Preset: DIB — Dubai Islamic Bank (`data-brand="dib"`)

**Brand identity:** Dubai Islamic Bank. Banking, trustworthy, contemporary Islamic finance.

#### Radius Rules
- Always apply large, friendly rounding — expressive and welcoming.
- Apply `--radius-button: 32px`.
- Apply `--radius-card: 32px` for all container components.
- Apply `--radius-input: 32px` for all form inputs.
- Apply `--radius-control: 16px` for checkboxes and selection controls.
- Never use `--radius-none` on any primary surface or interactive element.

#### Color Rules
- The primary brand color resolves to **deep teal/dark green** (`#153E35` at 500-weight). This is a very dark, near-black teal. Always verify contrast against white text.
- Always use `--color-text-on-brand` (white) on `--color-surface-brand` for DIB — the dark teal background demands white text.
- Use `--color-surface-brand-subtle` (`#D0D8D7` for DIB) sparingly for section backgrounds.

#### Typography Rules
- `--font-body` resolves to `Neo Sans Std`. Always use for all UI text in the DIB context.

#### Elevation Rules
- Always use `--elevation-1` for cards at rest. DIB's visual language is grounded and not floaty.

---

### 2.5 Preset: Tawuniya (`data-brand="tawuniya"`)

**Brand identity:** Saudi insurance brand. Modern, warm, accessible. Islamic design sensibility.

#### Radius Rules
- Always use the highest radius tokens for all interactive and container elements.
- Apply `--radius-button: 32px` (override from base 50px pill to a large-but-defined curve).
- Apply `--radius-card: 24px` for all card and panel containers.
- Apply `--radius-input: 24px` for all form inputs and search fields.
- Apply `--radius-control: 12px` for checkboxes and selection controls.
- Never use `--radius-none` or `--radius-control` (8px) on any primary interactive element.

#### Color Rules
- The primary brand color resolves to **deep purple** (`#6B47F5` at 500-weight) through the primitive layer. Always let this flow through `--color-brand` and `--color-action-primary`.
- Never override `--color-brand` with hardcoded values. The token already resolves to the correct Tawuniya purple via the Primitives collection.
- Use `--color-surface-brand-subtlest` for section backgrounds to create a gentle purple wash.

#### Layout & Direction Rules
- Always activate RTL layout for Tawuniya (see Section 5 for full RTL rules).
- Apply `dir="rtl"` and `lang="ar"` on the root element.
- `--font-body` resolves to `Tawuniya` (the brand-specific Arabic typeface via the primitive `--primitive-font-sans` in the Tawuniya brand mode).

#### Elevation Rules
- Use `--elevation-2` on cards at rest (slightly more prominent than the Unravel default).

---

### 2.6 Preset: Amex (`data-brand="amex"`)

**Brand identity:** American Express. Premium, corporate, minimal, authoritative.

#### Radius Rules
- Strictly apply **square and near-square corners only**.
- Apply `--radius-button: var(--radius-none)` — **0px**. Amex buttons are fully square.
- Apply `--radius-card: var(--radius-control)` — **8px**. Cards have only the gentlest rounding.
- Apply `--radius-input: var(--radius-none)` — **0px**. Inputs are square.
- Apply `--radius-control: var(--radius-none)` — **0px**. Checkboxes and radio buttons are square.
- Never use `--radius-pill`, `--radius-button` (50px), or any radius value above **8px** in an Amex context.

#### Color Rules
- The primary brand color resolves to **corporate blue** (`#006FCF` at 500-weight) through the primitive layer.
- Always use `--color-text-on-brand` (white) on all brand-colored surfaces for maximum contrast.
- The secondary brand color for Amex is a dark navy (`#001629`). Never use the Unravel orange as a secondary accent in this context — Amex has no orange.
- Prefer `--color-surface-default` (white) with `--color-border-default` borders to create the premium, clean aesthetic. Avoid colorful surfaces.

#### Typography Rules
- `--font-body` resolves to `Albert Sans`. Use for all UI text in the Amex context.

#### Density Rules
- Prefer compact spacing: use `--space-inset-sm` (8px) inside components that default to `--space-inset-md`.
- Prefer `--font-size-label` and `--font-weight-medium` for UI text to maintain the precise, corporate tone.

---

### 2.7 Preset: ENBDX — Emirates NBD (`data-brand="enbdx"`)

**Brand identity:** Emirates NBD. Contemporary, digital-native banking. Confident but approachable.

#### Radius Rules
- Apply **subtle, contemporary curves** — not minimal (Amex) and not maximum (Tawuniya/DIB).
- Apply `--radius-button: 8px` (`--radius-control`).
- Apply `--radius-card: 12px` (`--radius-card`).
- Apply `--radius-input: 8px` (`--radius-control`).
- Apply `--radius-control: 8px` for selection controls.
- Never use `--radius-pill` or `--radius-button` (50px) in any ENBDX component.
- Never use `--radius-none` except for table cells, code blocks, or decorative dividers.

#### Color Rules
- The primary brand color resolves to **deep navy** (`#072447` at 500-weight).
- Always use `--color-text-on-brand` (white) on navy surfaces.
- Use `--color-surface-brand-subtlest` (`#F6FAFE` for ENBDX) for hero section backgrounds — a clean, light blue wash.

#### Typography Rules
- `--font-body` resolves to `Plus Jakarta Sans`. Always use for all UI text in the ENBDX context.

---

### 2.8 Preset: Etihad (`data-brand="etihad"`)

**Brand identity:** Etihad Airways. Luxury travel, prestige, gold-accented dark aesthetic.

#### Theme Rules
- Always activate **dark mode** for Etihad by default. Apply `data-theme="dark"` on the root element alongside `data-brand="etihad"`.
- Never render the Etihad brand in light mode unless explicitly overridden by the user's `prefers-color-scheme` query and an explicit brand option. Even then, flag this as a non-standard configuration.

#### Radius Rules
- Apply `--radius-button: 8px` for a premium, refined look.
- Apply `--radius-card: 8px` for cards.
- Apply `--radius-input: 4px` (`--radius-none` equivalent — near-square) for inputs.
- Never use `--radius-pill` in Etihad contexts.

#### Color Rules
- The primary brand color resolves to **warm gold** (`#B08747` at 500-weight). This is the **key brand identity color** and must appear on all primary interactive elements.
- Always use `--color-action-accent` (resolves to gold) for primary buttons, active states, and highlight moments.
- The background is always dark. Use `--color-surface-default` in dark mode (resolves to dark navy/brown in the Etihad dark mapping).
- Always use `--color-text-on-brand` (white) or `--color-text-primary` (white in dark mode) on dark surfaces.
- Never use the standard blue `--color-action-primary` for Etihad interactive elements — always use `--color-action-accent` (gold).

#### Typography Rules
- `--font-body` resolves to `SFProText`. Always use for all UI text in the Etihad context.

#### Elevation Rules
- Always use the LucentUI dark mode elevation rules (Section 4) — gold surfaces glowing against dark backgrounds, highlighted top edges only.

---

### 2.9 Preset Reference Table

> **Canonical order:** Unravel first (white-label default), then UOB, EIB, DIB, Tawuniya, Amex, ENBDX, Etihad.

| # | Brand | `data-brand` | Radius: Button | Radius: Card | Radius: Input | Primary Color | Font | Default Theme | RTL |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Unravel** *(default)* | `unravel` or absent | pill (50px) | 12px | pill (50px) | `#5239ED` Purple | Albert Sans | Light | No |
| 2 | **UOB** | `uob` | 8px | 12px | 8px | `#005EB8` Blue | Roboto | Light | No |
| 3 | **EIB** | `eib` | 12px | 12px | 12px | `#461E57` Purple | Open Sans | Light | No |
| 4 | **DIB** | `dib` | 32px | **32px** | 32px | `#153E35` Teal | Neo Sans Std | Light | No |
| 5 | **Tawuniya** | `tawuniya` | 32px | 24px | 24px | `#6B47F5` Purple | Tawuniya | Light | **Yes** |
| 6 | **Amex** | `amex` | **0px** | 8px | **0px** | `#006FCF` Blue | Albert Sans | Light | No |
| 7 | **ENBDX** | `enbdx` | 8px | 12px | 8px | `#072447` Navy | Plus Jakarta Sans | Light | No |
| 8 | **Etihad** | `etihad` | 8px | 8px | 4px | `#B08747` Gold | SFProText | **Dark** | No |

---

## 3. Interaction & State Machine

### 3.0 Universal State Rules

Every interactive component must implement all five states below. Never omit a state. Never combine states that are mutually exclusive (e.g., a component cannot be simultaneously `disabled` and `focused`).

```
States: default → hover → active/pressed → focused → disabled
```

The state machine is additive for visual styling: hover adds a background, focus adds a ring, pressed darkens. Disabled collapses all of them.

---

### 3.1 Default State

The baseline rendering of a component with no user interaction.

- Apply `--color-surface-default` or the component-specific surface token as the background.
- Apply `--color-border-default` as the border where a border is part of the component's anatomy.
- Apply `--color-text-primary` for label text.

---

### 3.2 Hover State

Triggered when `cursor: pointer` enters the component's bounds.

**For primary interactive elements (buttons, list items, menu items):**
- Shift the background one step darker on the token scale.
  - `--color-action-primary` → `--color-action-primary-hover`
  - `--color-action-neutral` → `--color-action-neutral-hover`
  - `--color-surface-subtle` → `--color-surface-raised` (for cards)
- Apply `transition: background-color 150ms ease, border-color 150ms ease`.
- Never animate color with `transition: all` — this causes unintended reflows.

**For bordered interactive elements (inputs, outlined buttons):**
- Shift the border color from `--color-border-default` to `--color-border-strong`.
- Do not change the background on hover for outlined-style inputs unless the component spec defines a fill-on-hover pattern.

**Cursor rule:** Always apply `cursor: pointer` to interactive elements. Never leave the cursor as the default `auto` on a clickable surface.

```css
.button:hover {
  background-color: var(--color-action-primary-hover);
  border-color: var(--color-border-brand-hover);
  transition: background-color 150ms ease, border-color 150ms ease;
  cursor: pointer;
}
```

---

### 3.3 Active / Pressed State

Triggered on `mousedown`, `touchstart`, or `keydown: Space/Enter` on the component.

- Shift the background one additional step darker from the hover state.
  - `--color-action-primary-hover` → `--color-action-primary-pressed`
  - `--color-action-neutral-hover` → `--color-action-neutral-pressed`
- Apply a subtle scale transform to communicate physical depression: `transform: scale(0.98)`.
- Apply `transition-duration: 80ms` for the pressed state — it must feel instant and snappy.
- Restore to the hover state on `mouseup` / `touchend`.

```css
.button:active {
  background-color: var(--color-action-primary-pressed);
  transform: scale(0.98);
  transition-duration: 80ms;
}
```

---

### 3.4 Focus State

**This is the most critical accessibility state. Follow every rule here without exception.**

Never rely on the browser's default `:focus` outline. The browser default (`outline: 2px solid Highlight`) is visually inconsistent across browsers and operating systems, and it does not use our design tokens.

Always implement focus rings using the following exact specification:

```css
/* Standard focus ring — applies to all interactive elements */
:focus-visible {
  outline: none;                          /* Remove browser default */
  box-shadow:
    0 0 0 2px var(--color-surface-default),   /* 2px offset gap */
    0 0 0 4px var(--color-border-focus);      /* 2px focus ring */
}
```

**Rules:**
- Always use `:focus-visible`, never `:focus`. This prevents the focus ring from appearing on mouse clicks while preserving it for keyboard navigation.
- The focus ring is always **2px** wide, using `--border-strong` (2px) mapped to `--color-border-focus`.
- The offset gap (inner shadow) is always **2px** and uses `--color-surface-default` to create visual separation between the ring and the component.
- Never use `outline: none` without immediately providing the `box-shadow` replacement in the same rule.
- In dark mode, the gap shadow must use the dark-mode value of `--color-surface-default`.
- For components on colored backgrounds (e.g., a button on `--color-surface-brand`), the gap layer must use that background color, not `--color-surface-default`.

```css
/* Focus ring on a brand-colored surface */
.button-on-brand:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px var(--color-surface-brand),
    0 0 0 4px var(--color-border-focus);
}
```

**Focus order (Fluent 2):** Always ensure tab order follows the visual reading order of the layout. Never use `tabindex` values greater than `0` except to manage focus traps in modals and dialogs. Use `tabindex="0"` to make custom elements focusable and `tabindex="-1"` to make elements programmatically focusable without being in the tab sequence.

---

### 3.5 Disabled State

Triggered when the `disabled` attribute is present on a native element, or `aria-disabled="true"` on a custom element.

Apply all of the following simultaneously:

```css
[disabled],
[aria-disabled="true"] {
  opacity: 0.4;
  pointer-events: none;
  cursor: not-allowed;       /* Visible even when pointer-events: none via parent */
  background-color: var(--color-action-disabled);
  color: var(--color-text-disabled);
  border-color: var(--color-border-subtle);
}
```

**Rules:**
- Always set `opacity: 0.4` on the component wrapper — this is the Fluent 2 standard for disabled visual treatment. Never set individual property values to grey manually (e.g., do not hardcode `color: #9CA3AF`; use the opacity approach to maintain consistent visual treatment across themes and brands).
- Always set `pointer-events: none` to prevent click events.
- Never remove a disabled component from the DOM — preserve it in the layout to avoid shift.
- Always preserve the `aria-disabled="true"` attribute on custom interactive elements. For native `<button>` and `<input>` elements, always use the native `disabled` attribute.
- Never allow a disabled element to receive keyboard focus. For native elements with `disabled`, this is automatic. For custom elements with `aria-disabled="true"`, set `tabindex="-1"`.

---

### 3.6 Loading State

When a component is in an asynchronous loading state (e.g., a button triggering a form submission):

- Replace the button label with a spinner or skeleton indicator.
- Set `aria-busy="true"` and `aria-disabled="true"` on the component.
- Set `pointer-events: none` to prevent double-submission.
- Never remove the button from the DOM during loading.
- Always return focus to the trigger element after the async operation completes.

---

### 3.7 Error State

For form inputs and field-level validation:

- Replace `--color-border-default` with `--color-border-error`.
- Add `--color-surface-error-light` as the input background.
- Always display an error message below the field using `--color-text-error` and `--font-size-caption`.
- Always associate the error message with the input using `aria-describedby`.

```html
<input
  id="email"
  aria-describedby="email-error"
  aria-invalid="true"
  class="input input--error"
/>
<p id="email-error" role="alert" class="field-error">
  Please enter a valid email address.
</p>
```

---

## 4. Dark Mode & Elevation Protocol — LucentUI Rule

### 4.0 The Hard Rule

**When building for dark mode, NEVER use dark drop shadows (`box-shadow` with `rgba(0,0,0,*)` values). This is a non-negotiable constraint.**

Dark drop shadows on dark backgrounds are invisible and contribute zero depth information to the user. They consume GPU compositing budget for no visual return.

Instead, always simulate light sources using the **LucentUI elevation protocol**:

```
Elevation in dark mode = top-edge white highlight + ambient border glow

Formula:
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, [highlight-alpha]),   /* top light catch */
    0 0 0 1px rgba(255, 255, 255, [border-alpha]);           /* ambient glow ring */
```

The alpha values are pre-defined per elevation level. Never invent new alpha values — always use the tokens.

---

### 4.1 Elevation Token Application Rules

Always apply elevation using the semantic `--elevation-N` tokens defined in `DESIGN_TOKENS.md`. The correct token for each component type is:

| Component | Light Token | Dark Token |
|---|---|---|
| Page background | `--elevation-0` | `--elevation-0-dark` |
| Card at rest | `--elevation-1` | `--elevation-1-dark` |
| Card on hover | `--elevation-2` | `--elevation-2-dark` |
| Dropdown / Popover | `--elevation-3` | `--elevation-3-dark` |
| Modal / Dialog | `--elevation-4` | `--elevation-4-dark` |
| Toast / Drawer / Overlay | `--elevation-5` | `--elevation-5-dark` |

Apply via CSS class toggling or CSS custom property override within the `[data-theme="dark"]` scope:

```css
.card {
  box-shadow: var(--elevation-1);
}

[data-theme="dark"] .card {
  box-shadow: var(--elevation-1-dark);
}

/* Or using prefers-color-scheme */
@media (prefers-color-scheme: dark) {
  .card {
    box-shadow: var(--elevation-1-dark);
  }
}
```

---

### 4.2 Dark Mode Surface Rules

When in dark mode:

- Always use the dark-mode resolved value of `--color-surface-default` as the page background.
- Always stack surfaces using progressively lighter background colors — not shadows — to convey hierarchy. Higher-elevation surfaces should appear slightly lighter in hue.
- Never invert a light-mode layout by simply setting `background: black` and `color: white`. Always use the semantic token system.
- Always ensure `--color-text-primary` resolves to white (`#FFFFFF`) in dark mode — this is pre-configured in the semantic token layer.

---

### 4.3 Dark Mode Color Override Rules

The following semantic tokens automatically adapt to dark mode via their mode-aware values. Never override them manually:

- `--color-text-primary` → `#FFFFFF` in dark mode
- `--color-text-secondary` → `#D1D5DB` in dark mode
- `--color-border-default` → `#4B5563` in dark mode
- `--color-surface-default` → dark surface (brand-dependent)

Always verify that custom one-off color values used outside the token system (e.g., inline styles, hardcoded hex) are also wrapped in dark-mode overrides.

---

## 5. Internationalization & RTL

### 5.0 RTL Activation Rules

Always activate RTL layout when either of the following conditions is true:

1. The active brand preset is **Tawuniya** (`data-brand="tawuniya"`).
2. The document language is set to Arabic (`lang="ar"`), Farsi (`lang="fa"`), Hebrew (`lang="he"`), or any other RTL language code.

Activation means:
- Set `dir="rtl"` on the root `<html>` element.
- Set the appropriate `lang` attribute (`lang="ar"` for Arabic).
- Apply all logical CSS property rules defined in Section 5.1.

```html
<!-- Correct Tawuniya root element -->
<html data-brand="tawuniya" dir="rtl" lang="ar">
```

Never set `dir="rtl"` only on individual components. Always set it on the root so that all browser-native elements (inputs, select menus, dialogs) inherit the correct directionality automatically.

---

### 5.1 Logical CSS Properties — Mandatory Usage

**Never use physical CSS direction properties in any component.** Physical properties (`left`, `right`, `margin-left`, `padding-right`, `border-left`, etc.) break RTL layouts.

Always use CSS Logical Properties for every component, regardless of whether RTL is currently active. This ensures that any component is RTL-ready by default.

| Physical Property (NEVER use) | Logical Replacement (ALWAYS use) |
|---|---|
| `margin-left` | `margin-inline-start` |
| `margin-right` | `margin-inline-end` |
| `padding-left` | `padding-inline-start` |
| `padding-right` | `padding-inline-end` |
| `border-left` | `border-inline-start` |
| `border-right` | `border-inline-end` |
| `left: 0` | `inset-inline-start: 0` |
| `right: 0` | `inset-inline-end: 0` |
| `text-align: left` | `text-align: start` |
| `text-align: right` | `text-align: end` |
| `float: left` | `float: inline-start` |
| `float: right` | `float: inline-end` |

```css
/* WRONG — breaks RTL */
.label {
  margin-left: var(--space-gap-sm);
  padding-right: var(--space-inset-md);
  text-align: left;
}

/* CORRECT — RTL-ready */
.label {
  margin-inline-start: var(--space-gap-sm);
  padding-inline-end: var(--space-inset-md);
  text-align: start;
}
```

Always use `gap` in Flexbox/Grid contexts instead of directional margins between siblings. `gap` is direction-agnostic.

---

### 5.2 Directional Icons — Flip Rules

Some icons carry inherent directional meaning and must be mirrored in RTL contexts.

**Always flip these icons when `dir="rtl"` is active:**

| Icon | LTR Meaning | RTL Flip Required |
|---|---|---|
| Chevron right `›` | Forward / Next | Yes → becomes `‹` |
| Chevron left `‹` | Back / Previous | Yes → becomes `›` |
| Arrow right `→` | Proceed / Forward | Yes → becomes `←` |
| Arrow left `←` | Go back | Yes → becomes `→` |
| Back/Forward navigation | Direction indicator | Yes |
| Progress bar direction | Start → End | Yes |
| Slider thumb track | Left=min, right=max | Yes |

Apply the flip using CSS transforms, never by swapping icon assets:

```css
/* Directional icon flip for RTL */
[dir="rtl"] .icon--directional {
  transform: scaleX(-1);
}
```

**Never flip these icons:**

| Icon | Reason |
|---|---|
| Play / Pause `▶` | Media controls are universal |
| Volume / Speaker | Universal |
| Checkmark `✓` | Universal |
| Warning `⚠` | Universal |
| Star / Rating `★` | Universal |
| Social media icons | Brand-locked |
| Logos | Brand-locked |
| Question mark `?` | Universal |
| Magnifying glass `🔍` | Universal — do NOT flip |

---

### 5.3 Typography in Arabic/RTL

When the active language is Arabic (`lang="ar"`):

- Always use the Tawuniya brand typeface (`--primitive-font-sans` resolves to `Tawuniya` font family in the Tawuniya primitive mode).
- Always set `line-height` at minimum `--leading-body-lg` (28px) for Arabic text. Arabic script descenders and diacritics require more vertical space than Latin equivalents.
- Always set `letter-spacing: 0` for Arabic text. Never apply negative letter spacing (`--primitive-tracking-neg-05`, `--primitive-tracking-neg-1`) to Arabic or any RTL script — negative tracking is destructive to Arabic letterform joining.
- Always verify that any custom `font-feature-settings` targeting Latin numerals does not apply to Arabic numeral glyphs.

---

### 5.4 Currency Formatting — Saudi Riyal

When displaying Saudi Riyal amounts under the Tawuniya brand preset, apply all of the following rules:

1. **Font family:** Always render the currency symbol (﷼ or `SAR`) and the numeric amount using the `--font-currency` token:
   ```css
   .currency-display {
     font-family: var(--font-currency);  /* Resolves to Claudion font */
     font-variant-numeric: tabular-nums;
   }
   ```

2. **Symbol position:** In RTL layouts, the currency symbol appears **after** the number (right side in visual terms, which is the `inline-start` side in logical terms for a right-to-left flow). Never place the SAR symbol before the number in an Arabic RTL context.

   ```
   LTR display:  SAR 1,234.00
   RTL display:  1,234.00 ﷼
   ```

3. **Decimal separator:** Saudi Riyal displays use a period `.` as the decimal separator and a comma `,` as the thousands separator when displayed in English. In Arabic numeral display, use the Arabic decimal separator `٫` (U+066B).

4. **Zero-padding:** Always display two decimal places for Riyal amounts: `SAR 1,234.00`, never `SAR 1234` or `SAR 1,234`.

5. **Negative amounts:** Display negative Riyal values with a minus sign before the number in LTR, and after the number in RTL (following Arabic typographic convention):
   ```
   LTR: -SAR 100.00
   RTL: 100.00- ﷼
   ```

6. **Never** use the generic `--font-body` for currency displays within the Tawuniya brand. Always switch to `--font-currency` for all monetary values, including in tables, cards, and transaction lists.

---

### 5.5 Number Formatting in Arabic Contexts

When `lang="ar"` is active:

- Prefer Eastern Arabic numerals (`٠١٢٣٤٥٦٧٨٩`) for body content and labels by default, using CSS `font-feature-settings: "locl"` and the appropriate locale in JavaScript's `Intl.NumberFormat`.
- Always use Western Arabic numerals (`0–9`) for technical identifiers (reference numbers, IDs, codes) regardless of locale.
- Always use `Intl.NumberFormat` in JavaScript for number rendering — never build number strings with manual concatenation.

```javascript
// Correct — locale-aware Riyal formatting
const formatted = new Intl.NumberFormat('ar-SA', {
  style: 'currency',
  currency: 'SAR',
  minimumFractionDigits: 2,
}).format(amount);
```

---

## 6. Token Usage Contract

### 6.1 Layer Enforcement

Always follow the strict three-layer token hierarchy:

```
[Component CSS] → consumes → [Semantic Tokens] → alias → [Primitive Tokens] → raw value
```

**Layer 1 — Primitive tokens** (`--primitive-*`): Never reference in component CSS. These are internal system values used only to define semantic tokens.

**Layer 2 — Semantic tokens** (`--color-*`, `--space-*`, `--font-*`, `--radius-*`, `--elevation-*`, `--z-*`, `--leading-*`, `--border-*`, `--icon-*`, `--container-*`, `--grid-*`): Always use in component CSS. These are the only tokens a component should ever reference.

**Layer 3 — Hardcoded values**: Never hardcode hex colors, pixel values for spacing/sizing, or font sizes in component CSS. If a required value does not exist in the semantic token layer, flag it and request a new token be added to `DESIGN_TOKENS.md` before proceeding.

---

### 6.2 Token Selection Rules for Common Decisions

**When choosing a background color, ask in this order:**
1. Is this a page-level background? → `--color-surface-default`
2. Is this a card or panel? → `--color-surface-subtle`
3. Is this an elevated overlay (modal, dropdown)? → `--color-surface-raised`
4. Is this a brand-colored container? → `--color-surface-brand`
5. Is this a feedback state? → `--color-surface-error`, `--color-surface-warning`, `--color-surface-success`

**When choosing text color, ask in this order:**
1. Is this primary body content? → `--color-text-primary`
2. Is this a label, description, or supporting text? → `--color-text-secondary`
3. Is this metadata, timestamps, or helper text? → `--color-text-tertiary`
4. Is this text on a brand/dark surface? → `--color-text-on-brand`
5. Is this text in a feedback state? → `--color-text-error`, `--color-text-warning`, `--color-text-success`

**When choosing a spacing value, ask in this order:**
1. Is this padding inside a component? → use `--space-inset-*`
2. Is this a gap between components or siblings? → use `--space-gap-*`
3. Is this a vertical section gap? → use `--section-gap-*`

---

### 6.3 Prohibited Patterns

The following patterns are always prohibited:

```css
/* PROHIBITED: Hardcoded color */
color: #5239ED;

/* PROHIBITED: Primitive token in component */
background: var(--primitive-color-brand-500);

/* PROHIBITED: Physical directional property */
margin-left: 16px;

/* PROHIBITED: Default browser focus outline */
:focus { outline: auto; }

/* PROHIBITED: Dark drop shadow in dark mode */
[data-theme="dark"] .card {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

/* PROHIBITED: Hardcoded z-index number */
z-index: 999;

/* PROHIBITED: Raw px spacing in component */
padding: 12px 16px;

/* PROHIBITED: transition: all */
transition: all 200ms ease;
```

---

## 7. Component Anatomy Rules

### 7.1 Spacing Rhythm

Apply spacing in consistent multiples of the base 4px grid. All semantic spacing tokens already conform to this grid. The permitted values are: `0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`.

Never use off-grid values (e.g., `5px`, `7px`, `13px`, `18px`) in component padding, gap, or margin declarations. If a Figma specification shows an off-grid value, flag it as a design inconsistency and round to the nearest grid increment.

---

### 7.2 Component Internal Structure

Every component must follow the Fluent 2 anatomy pattern:

```
[Container / Root]
  ├── [Slot: Leading icon or visual]
  ├── [Slot: Content / Label]
  │     ├── [Primary text]
  │     └── [Secondary text or description]
  └── [Slot: Trailing icon, badge, or action]
```

- Always use `display: flex` and `align-items: center` on the root for horizontal components.
- Always use `gap` (not margins) between internal slots.
- Always mark decorative icons with `aria-hidden="true"`.
- Always mark informational icons with `aria-label` describing the icon's meaning.

---

### 7.3 Typography Pairing Rules

Always pair font size tokens with their corresponding line height token:

| Font Size Token | Line Height Token |
|---|---|
| `--font-size-caption` | `--leading-tight` |
| `--font-size-label` | `--leading-snug` |
| `--font-size-body` | `--leading-body` |
| `--font-size-body-lg` | `--leading-body-lg` |
| `--font-size-h4` | `--leading-h4` |
| `--font-size-h3` | `--leading-h3` |
| `--font-size-h1` | `--leading-h1-md` (tablet) / `--leading-h1-lg` (desktop) |

Never apply a line height token to a font size token it was not designed for. Never set `line-height: 1` on multi-line text elements.

---

## 8. Governance Decision Tree

When generating any component, execute this decision tree in order before writing a single line of CSS:

```
START
  │
  ├─ 1. READ active data-brand attribute
  │       └─ Match to Brand Preset (Section 2.1–2.8)
  │           ├─ absent / "unravel" → 2.1 Unravel defaults
  │           ├─ "uob"      → 2.2 UOB preset
  │           ├─ "eib"      → 2.3 EIB preset
  │           ├─ "dib"      → 2.4 DIB preset
  │           ├─ "tawuniya" → 2.5 Tawuniya preset + RTL
  │           ├─ "amex"     → 2.6 Amex preset
  │           ├─ "enbdx"    → 2.7 ENBDX preset
  │           └─ "etihad"   → 2.8 Etihad preset + dark mode
  │
  ├─ 2. READ active data-theme attribute
  │       ├─ "light" or absent → use light-mode semantic token values
  │       └─ "dark" → use dark-mode semantic token values
  │              └─ Apply LucentUI elevation rules (Section 4)
  │
  ├─ 3. READ dir attribute / lang attribute
  │       ├─ "rtl" or lang="ar/fa/he" → activate RTL rules (Section 5.1)
  │       │      ├─ Use only logical CSS properties
  │       │      ├─ Flip directional icons
  │       │      └─ Apply currency rules if brand is Tawuniya (Section 5.4)
  │       └─ "ltr" → standard LTR layout
  │
  ├─ 4. IDENTIFY component type
  │       └─ Select appropriate elevation token from Section 4.1
  │
  ├─ 5. IMPLEMENT all 5 states (Section 3)
  │       ├─ default
  │       ├─ hover → background + border shift
  │       ├─ active/pressed → darker + scale(0.98)
  │       ├─ focus-visible → 2px ring via box-shadow, never outline
  │       └─ disabled → opacity 0.4, pointer-events: none
  │
  ├─ 6. VERIFY token usage (Section 6)
  │       ├─ No primitives in component CSS
  │       ├─ No hardcoded hex values
  │       ├─ No physical directional properties
  │       └─ No raw z-index numbers
  │
  ├─ 7. VERIFY accessibility (Section 1)
  │       ├─ Min hit target: 44×44px
  │       ├─ Contrast: 4.5:1 for body text, 3:1 for UI
  │       ├─ ARIA: all interactive elements have accessible names
  │       └─ Focus: managed and visible on all interactive elements
  │
  └─ OUTPUT component
```

---

## APPENDIX — Quick Reference Card

> For use when generating components at speed. Check every item.

```
BRAND CHECK
  □ data-brand set? → Apply preset (Sections 2.1–2.8, see table 2.9)
  □ Radius tokens overridden per brand preset?
  □ Color tokens correct for brand?
  □ Font family correct for brand?
  □ Etihad → data-theme="dark" applied?
  □ Tawuniya → dir="rtl" lang="ar" applied?

THEME CHECK
  □ data-theme="dark"? → LucentUI elevation (Section 4)
  □ Surface colors using dark-mode semantic values?
  □ No dark rgba() box-shadows?

RTL CHECK
  □ dir="rtl" or lang="ar"? → Logical properties only
  □ No margin-left / padding-right / text-align: left?
  □ Directional icons will flip?
  □ SAR currency uses --font-currency?

STATE CHECK
  □ Hover: background/border shift via token
  □ Active: pressed token + scale(0.98)
  □ Focus: :focus-visible box-shadow ring, NOT outline
  □ Disabled: opacity 0.4, pointer-events: none

TOKEN CHECK
  □ No --primitive-* in component CSS
  □ No hardcoded hex colors
  □ No raw px spacing (use --space-inset-* / --space-gap-*)
  □ No raw z-index numbers (use --z-*)

ACCESSIBILITY CHECK
  □ Hit target ≥ 44×44px
  □ Contrast ≥ 4.5:1 body, 3:1 UI
  □ aria-label on icon-only elements
  □ aria-describedby on error fields
  □ prefers-reduced-motion handled
```

---

*Governs all components built on `[DS] Unravel (White Label)` · Key `N8l2kkh6zBgkMHaZeOS3wv` · March 2026*
*Companion: `DESIGN_TOKENS.md`*
