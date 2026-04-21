# DESIGN_TOKENS.md
> **AI-readable Design Token Reference** — `[DS] Unravel (White Label)`
> **Revised by:** Senior Design System Architect · March 2026
>
> **File key:** `N8l2kkh6zBgkMHaZeOS3wv` · **Total Variables:** 313 · **Collections:** 3 + proposed Layout & Shadow extensions
>
> ---
>
> ### Naming Contract (enforce strictly)
>
> | Layer | Prefix pattern | Describes | Example |
> |---|---|---|---|
> | **Primitive** | `--primitive-*` | *What it is* — raw value | `--primitive-font-sans`, `--primitive-space-16px` |
> | **Semantic** | `--*` (no prefix) | *How it's used* — intent | `--font-body`, `--space-inset-md` |
>
> **Rule:** No semantic variable may share a name segment with a primitive variable.
> Components must only reference semantic tokens. Primitives are internal.

---

## PART 1 — PRIMITIVES
> Collection: `01. Primitives`
> Modes (Brands): `Unravel` · `UOB` · `DIB` · `Tawuniya` · `Amex` · `EIB` · `ENBDX` · `Etihad`
>
> Primitives are **raw, context-free values**. They represent the full vocabulary of possible values.
> Reference them only from semantic tokens — never directly in components.

---

### 1.1 Base Numbers

> Unitless numeric scale. Internal reference only — aliased into spacing, sizing, and typography primitives.

| Figma Token                 | CSS Variable (Primitive)   | Value |
|-----------------------------|----------------------------|-------|
| `base-values/number/0`      | `--primitive-n-0`          | 0     |
| `base-values/number/1`      | `--primitive-n-1`          | 1     |
| `base-values/number/2`      | `--primitive-n-2`          | 2     |
| `base-values/number/4`      | `--primitive-n-4`          | 4     |
| `base-values/number/8`      | `--primitive-n-8`          | 8     |
| `base-values/number/10`     | `--primitive-n-10`         | 10    |
| `base-values/number/12`     | `--primitive-n-12`         | 12    |
| `base-values/number/13`     | `--primitive-n-13`         | 13    |
| `base-values/number/14`     | `--primitive-n-14`         | 14    |
| `base-values/number/16`     | `--primitive-n-16`         | 16    |
| `base-values/number/18`     | `--primitive-n-18`         | 18    |
| `base-values/number/20`     | `--primitive-n-20`         | 20    |
| `base-values/number/24`     | `--primitive-n-24`         | 24    |
| `base-values/number/28`     | `--primitive-n-28`         | 28    |
| `base-values/number/32`     | `--primitive-n-32`         | 32    |
| `base-values/number/36`     | `--primitive-n-36`         | 36    |
| `base-values/number/40`     | `--primitive-n-40`         | 40    |
| `base-values/number/48`     | `--primitive-n-48`         | 48    |
| `base-values/number/52`     | `--primitive-n-52`         | 52    |
| `base-values/number/56`     | `--primitive-n-56`         | 56    |
| `base-values/number/64`     | `--primitive-n-64`         | 64    |
| `base-values/number/72`     | `--primitive-n-72`         | 72    |
| `base-values/number/80`     | `--primitive-n-80`         | 80    |
| `base-values/number/96`     | `--primitive-n-96`         | 96    |
| `base-values/number/104`    | `--primitive-n-104`        | 104   |
| `base-values/number/128`    | `--primitive-n-128`        | 128   |
| `base-values/number/256`    | `--primitive-n-256`        | 256   |

---

### 1.2 Breakpoints

| Figma Token                     | CSS Variable (Primitive)         | Value (px) |
|---------------------------------|----------------------------------|------------|
| `base-values/breakpoints/s`     | `--primitive-breakpoint-s`       | 414        |
| `base-values/breakpoints/md`    | `--primitive-breakpoint-md`      | 768        |
| `base-values/breakpoints/lg`    | `--primitive-breakpoint-lg`      | 1024       |
| `base-values/breakpoints/xl`    | `--primitive-breakpoint-xl`      | 1440       |

---

### 1.3 Spacing Scale

> CHANGED: Previously `--spacing-primitive-*`. Now `--primitive-space-{n}px` — the numeric suffix signals
> it is a raw value, not an intent. Semantics consume these via `--space-inset-*` / `--space-gap-*`.

| Figma Token     | CSS Variable (Primitive)      | Value (px) |
|-----------------|-------------------------------|------------|
| `spacing/none`  | `--primitive-space-0px`       | 0          |
| `spacing/2xs`   | `--primitive-space-2px`       | 2          |
| `spacing/xs`    | `--primitive-space-4px`       | 4          |
| `spacing/sm`    | `--primitive-space-8px`       | 8          |
| `spacing/md`    | `--primitive-space-12px`      | 12         |
| `spacing/lg`    | `--primitive-space-16px`      | 16         |
| `spacing/xl`    | `--primitive-space-20px`      | 20         |
| `spacing/2xl`   | `--primitive-space-24px`      | 24         |
| `spacing/3xl`   | `--primitive-space-32px`      | 32         |
| `spacing/4xl`   | `--primitive-space-40px`      | 40         |
| `spacing/5xl`   | `--primitive-space-48px`      | 48         |
| `spacing/6xl`   | `--primitive-space-64px`      | 64         |
| `spacing/8xl`   | `--primitive-space-80px`      | 80         |
| `spacing/10xl`  | `--primitive-space-96px`      | 96         |
| `spacing/12xl`  | `--primitive-space-128px`     | 128        |

---

### 1.4 Border Radius Scale

> CHANGED: Previously mixed `--radius-primitive-*` / `--radius-*`. Now unified as `--primitive-radius-{n}`.

| Figma Token             | CSS Variable (Primitive)        | Value (px) |
|-------------------------|---------------------------------|------------|
| `border/radius/none`    | `--primitive-radius-0`          | 0          |
| `border/radius/xs`      | `--primitive-radius-4`          | 4          |
| `border/radius/sm`      | `--primitive-radius-8`          | 8          |
| `border/radius/md`      | `--primitive-radius-12`         | 12         |
| `border/radius/lg`      | `--primitive-radius-16`         | 16         |
| `border/radius/xl`      | `--primitive-radius-20`         | 20         |
| `border/radius/circle`  | `--primitive-radius-50`         | 50         |
| `border/radius/pill`    | `--primitive-radius-pill`       | 999        |

---

### 1.5 Border Width Scale

| Figma Token          | CSS Variable (Primitive)        | Value  |
|----------------------|---------------------------------|--------|
| `border/width/xs`    | `--primitive-border-1`          | 1px    |
| `border/width/s`     | `--primitive-border-1-5`        | 1.5px  |
| `border/width/md`    | `--primitive-border-2`          | 2px    |
| `border/width/lg`    | `--primitive-border-4`          | 4px    |
| `border/width/xl`    | `--primitive-border-8`          | 8px    |

---

### 1.6 Font — Family

> CHANGED: Previously `--font-family-primary`. "Primary" is a semantic descriptor, not a raw value descriptor.
> Now `--primitive-font-sans`. The semantic layer maps this to `--font-body`.

| Figma Token            | CSS Variable (Primitive)   | Unravel      | UOB    | DIB          | Tawuniya | Amex        | EIB        | ENBDX             | Etihad     |
|------------------------|----------------------------|--------------|--------|--------------|----------|-------------|------------|-------------------|------------|
| `font/family/primary`  | `--primitive-font-sans`    | Albert Sans  | Roboto | Neo Sans Std | Tawuniya | Albert Sans | Open Sans  | Plus Jakarta Sans | SFProText  |

---

### 1.7 Font — Size Scale

> CHANGED: Previously `--font-size-*` — ambiguous layer. Now `--primitive-font-size-{n}` with numeric suffix.

| Figma Token            | CSS Variable (Primitive)       | Value (px) |
|------------------------|--------------------------------|------------|
| `font/font-size/xs`    | `--primitive-font-size-12`     | 12         |
| `font/font-size/sm`    | `--primitive-font-size-14`     | 14         |
| `font/font-size/base`  | `--primitive-font-size-16`     | 16         |
| `font/font-size/md`    | `--primitive-font-size-20`     | 20         |
| `font/font-size/lg`    | `--primitive-font-size-24`     | 24         |
| `font/font-size/xl`    | `--primitive-font-size-32`     | 32         |
| `font/font-size/2xl`   | `--primitive-font-size-36`     | 36         |
| `font/font-size/3xl`   | `--primitive-font-size-52`     | 52         |

---

### 1.8 Font — Weight Scale

| Figma Token         | CSS Variable (Primitive)       | Value |
|---------------------|--------------------------------|-------|
| `font/weight/400`   | `--primitive-font-weight-400`  | 400   |
| `font/weight/500`   | `--primitive-font-weight-500`  | 500   |
| `font/weight/600`   | `--primitive-font-weight-600`  | 600   |
| `font/weight/700`   | `--primitive-font-weight-700`  | 700   |

---

### 1.9 Font — Line Height Scale

| Figma Token               | CSS Variable (Primitive)         | Value (px) |
|---------------------------|----------------------------------|------------|
| `font/line-height/xs`     | `--primitive-leading-16`         | 16         |
| `font/line-height/sm`     | `--primitive-leading-20`         | 20         |
| `font/line-height/md`     | `--primitive-leading-24`         | 24         |
| `font/line-height/lg`     | `--primitive-leading-28`         | 28         |
| `font/line-height/xl`     | `--primitive-leading-32`         | 32         |
| `font/line-height/2xl`    | `--primitive-leading-36`         | 36         |
| `font/line-height/3xl`    | `--primitive-leading-40`         | 40         |
| `font/line-height/4xl`    | `--primitive-leading-56`         | 56         |
| `font/line-height/5xl`    | `--primitive-leading-64`         | 64         |

---

### 1.10 Font — Letter Spacing

| Figma Token                   | CSS Variable (Primitive)           | Value   |
|-------------------------------|------------------------------------|---------|
| `font/letter-spacing/none`    | `--primitive-tracking-0`           | 0       |
| `font/letter-spacing/sm`      | `--primitive-tracking-neg-05`      | -0.5px  |
| `font/letter-spacing/md`      | `--primitive-tracking-neg-1`       | -1px    |

---

### 1.11 Icons — Size Scale

| Figma Token  | CSS Variable (Primitive)   | Value (px) |
|--------------|----------------------------|------------|
| `icons/sm`   | `--primitive-icon-16`      | 16         |
| `icons/md`   | `--primitive-icon-20`      | 20         |
| `icons/lg`   | `--primitive-icon-24`      | 24         |

---

### 1.12 Color — Base

| Figma Token          | CSS Variable (Primitive)       | Value     |
|----------------------|--------------------------------|-----------|
| `color/base/white`   | `--primitive-color-white`      | `#FFFFFF` |
| `color/base/black`   | `--primitive-color-black`      | `#000000` |

---

### 1.13 Color — Neutral Scale

| Figma Token           | CSS Variable (Primitive)          | Value (Unravel) |
|-----------------------|-----------------------------------|-----------------|
| `color/neutral/50`    | `--primitive-color-neutral-50`    | `#F9FAFB`       |
| `color/neutral/100`   | `--primitive-color-neutral-100`   | `#E5E7EB`       |
| `color/neutral/200`   | `--primitive-color-neutral-200`   | `#D1D5DB`       |
| `color/neutral/300`   | `--primitive-color-neutral-300`   | `#C4C8CF`       |
| `color/neutral/400`   | `--primitive-color-neutral-400`   | `#9CA3AF`       |
| `color/neutral/500`   | `--primitive-color-neutral-500`   | `#6B7280`       |
| `color/neutral/600`   | `--primitive-color-neutral-600`   | `#4B5563`       |
| `color/neutral/700`   | `--primitive-color-neutral-700`   | `#374151`       |
| `color/neutral/800`   | `--primitive-color-neutral-800`   | `#1F2937`       |
| `color/neutral/900`   | `--primitive-color-neutral-900`   | `#111827`       |

---

### 1.14 Color — Brand Primary Scale

> **Brand-variable.** All 8 brand values listed. Unravel shown as default.

| Figma Token                  | CSS Variable (Primitive)           | Unravel    | UOB        | DIB        | Tawuniya   | Amex       | EIB        | ENBDX      | Etihad     |
|------------------------------|------------------------------------|------------|------------|------------|------------|------------|------------|------------|------------|
| `color/brand/primary/50`     | `--primitive-color-brand-50`       | `#ECEFFF`  | `#E5EFF8`  | `#E8ECEB`  | `#D6D1ED`  | `#E5F1FA`  | `#ECE8EE`  | `#F6FAFE`  | `#FEF9EE`  |
| `color/brand/primary/100`    | `--primitive-color-brand-100`      | `#DDE2FF`  | `#CCDFF1`  | `#D0D8D7`  | `#D6D1ED`  | `#CCE2F5`  | `#DAD2DD`  | `#E8F1FD`  | `#EDE2D0`  |
| `color/brand/primary/200`    | `--primitive-color-brand-200`      | `#98A7FF`  | `#99BFE3`  | `#A1B2AE`  | `#C4B5FB`  | `#99C5EC`  | `#B5A5BC`  | `#D1E4FA`  | `#DEC39B`  |
| `color/brand/primary/300`    | `--primitive-color-brand-300`      | `#8185F8`  | `#669ED4`  | `#738B86`  | `#A691F9`  | `#66A9E2`  | `#90789A`  | `#2E83EA`  | `#C8AA7F`  |
| `color/brand/primary/400`    | `--primitive-color-brand-400`      | `#6767EB`  | `#337EC6`  | `#44655D`  | `#896CF7`  | `#338CD9`  | `#6B4B79`  | `#1052A2`  | `#B8935A`  |
| `color/brand/primary/500`    | `--primitive-color-brand-500`      | `#5239ED`  | `#005EB8`  | `#153E35`  | `#6B47F5`  | `#006FCF`  | `#461E57`  | `#072447`  | `#B08747`  |
| `color/brand/primary/600`    | `--primitive-color-brand-600`      | `#3D1EB8`  | `#004B93`  | `#11322A`  | `#5639C4`  | `#0059A6`  | `#381846`  | `#062141`  | `#99753D`  |
| `color/brand/primary/700`    | `--primitive-color-brand-700`      | `#36118E`  | `#00386E`  | `#0D2520`  | `#34295E`  | `#00437C`  | `#381846`  | `#061F3C`  | `#826332`  |
| `color/brand/primary/800`    | `--primitive-color-brand-800`      | `#200B41`  | `#00264A`  | `#081915`  | `#34295E`  | `#002C53`  | `#2A1234`  | `#051A33`  | `#6C5128`  |
| `color/brand/primary/900`    | `--primitive-color-brand-900`      | `#0C021C`  | `#001325`  | `#040C0B`  | `#000000`  | `#001629`  | `#0E0611`  | `#05182E`  | `#56411F`  |

---

### 1.15 Color — Brand Secondary Scale

| Figma Token                   | CSS Variable (Primitive)               | Unravel    | UOB        | ENBDX      |
|-------------------------------|----------------------------------------|------------|------------|------------|
| `color/brand/secondary/100`   | `--primitive-color-brand-sec-100`      | `#FFF2ED`  | `#FFF5F5`  | `#E5EDFF`  |
| `color/brand/secondary/200`   | `--primitive-color-brand-sec-200`      | `#FFE6DB`  | `#FFDDDD`  | `#CCDBFF`  |
| `color/brand/secondary/300`   | `--primitive-color-brand-sec-300`      | `#FFC4AC`  | `#FF9A9A`  | `#B2C8FF`  |
| `color/brand/secondary/400`   | `--primitive-color-brand-sec-400`      | `#FFAD8C`  | `#FF7B7B`  | `#6692FF`  |
| `color/brand/secondary/500`   | `--primitive-color-brand-sec-500`      | `#FF7139`  | `#FF001B`  | `#2765FF`  |
| `color/brand/secondary/600`   | `--primitive-color-brand-sec-600`      | `#DD5018`  | `#DC0219`  | `#0049FF`  |
| `color/brand/secondary/700`   | `--primitive-color-brand-sec-700`      | `#9F380F`  | `#A40011`  | `#003BCC`  |

---

### 1.16 Color — Feedback Scales

#### Success
| Figma Token                      | CSS Variable (Primitive)                | Value (Unravel) |
|----------------------------------|-----------------------------------------|-----------------|
| `color/feedback/success/50`      | `--primitive-color-success-50`          | `#E9F7F3`       |
| `color/feedback/success/100`     | `--primitive-color-success-100`         | `#C2EADE`       |
| `color/feedback/success/200`     | `--primitive-color-success-200`         | `#A9DDCD`       |
| `color/feedback/success/300`     | `--primitive-color-success-300`         | `#7ECDB5`       |
| `color/feedback/success/400`     | `--primitive-color-success-400`         | `#53BC9C`       |
| `color/feedback/success/500`     | `--primitive-color-success-500`         | `#28AB83`       |
| `color/feedback/success/600`     | `--primitive-color-success-600`         | `#18674F`       |
| `color/feedback/success/700`     | `--primitive-color-success-700`         | `#104434`       |
| `color/feedback/success/800`     | `--primitive-color-success-800`         | `#08221A`       |
| `color/feedback/success/900`     | `--primitive-color-success-900`         | `#04110D`       |

#### Warning
| Figma Token                      | CSS Variable (Primitive)                | Value      |
|----------------------------------|-----------------------------------------|------------|
| `color/feedback/warning/50`      | `--primitive-color-warning-50`          | `#FEF4EB`  |
| `color/feedback/warning/100`     | `--primitive-color-warning-100`         | `#FDE7D3`  |
| `color/feedback/warning/200`     | `--primitive-color-warning-200`         | `#FBD2AC`  |
| `color/feedback/warning/300`     | `--primitive-color-warning-300`         | `#F9BB80`  |
| `color/feedback/warning/400`     | `--primitive-color-warning-400`         | `#F8A659`  |
| `color/feedback/warning/500`     | `--primitive-color-warning-500`         | `#E6740A`  |
| `color/feedback/warning/600`     | `--primitive-color-warning-600`         | `#D36701`  |
| `color/feedback/warning/700`     | `--primitive-color-warning-700`         | `#A65407`  |
| `color/feedback/warning/800`     | `--primitive-color-warning-800`         | `#703905`  |
| `color/feedback/warning/900`     | `--primitive-color-warning-900`         | `#361B02`  |

#### Error
| Figma Token                    | CSS Variable (Primitive)              | Value      |
|--------------------------------|---------------------------------------|------------|
| `color/feedback/error/50`      | `--primitive-color-error-50`          | `#FDE7E7`  |
| `color/feedback/error/100`     | `--primitive-color-error-100`         | `#FBD0D0`  |
| `color/feedback/error/200`     | `--primitive-color-error-200`         | `#F89B9B`  |
| `color/feedback/error/300`     | `--primitive-color-error-300`         | `#F46C6C`  |
| `color/feedback/error/400`     | `--primitive-color-error-400`         | `#F13C3C`  |
| `color/feedback/error/500`     | `--primitive-color-error-500`         | `#E51111`  |
| `color/feedback/error/600`     | `--primitive-color-error-600`         | `#B90E0E`  |
| `color/feedback/error/700`     | `--primitive-color-error-700`         | `#8A0A0A`  |
| `color/feedback/error/800`     | `--primitive-color-error-800`         | `#5A0707`  |
| `color/feedback/error/900`     | `--primitive-color-error-900`         | `#2F0404`  |

---

### 1.17 Color — Extended

| Figma Token                   | CSS Variable (Primitive)             | Value      |
|-------------------------------|--------------------------------------|------------|
| `color/extended/gold/100`     | `--primitive-color-gold-100`         | `#EEE4D3`  |
| `color/extended/gold/500`     | `--primitive-color-gold-500`         | `#E09804`  |

---

### 1.18 Brand Metadata Strings

| Figma Token         | CSS Variable (Primitive)         | Unravel          |
|---------------------|----------------------------------|------------------|
| `brand/brand-name`  | `--primitive-brand-name`         | `Unravel`        |
| `brand/currency`    | `--primitive-brand-currency`     | `$`              |
| `brand/website`     | `--primitive-brand-website`      | `unravelapp.com` |

---
---

## PART 2 — SEMANTICS
> Collection: `02. Semantic` · Modes: `Light` · `Dark`
>
> Semantic tokens describe **intent** — how and where a value is used.
> They alias primitives and adapt per brand. Components must only reference this layer.
>
> **CSS variable pattern:** `--{category}-{role}` e.g. `--color-surface-default`, `--space-inset-md`

---

### 2.1 Color — Brand

| CSS Variable (Semantic)             | Figma Token                      | Light (Unravel) | Dark (Unravel) | Description |
|-------------------------------------|----------------------------------|-----------------|----------------|-------------|
| `--color-brand`                     | `color/brand/primary`            | `#5239ED`       | `#5239ED`      | Primary brand color. Key brand moments. |
| `--color-brand-hover`               | `color/brand/primary-hover`      | `#3D1EB8`       | `#3D1EB8`      | Hover state for brand elements. |
| `--color-brand-pressed`             | `color/brand/primary-pressed`    | `#36118E`       | `#36118E`      | Pressed state for brand elements. |
| `--color-brand-subtle`              | `color/brand/primary-subtle`     | `#98A7FF`       | `#98A7FF`      | Gentle brand presence in backgrounds. |
| `--color-brand-subtlest`            | `color/brand/primary-subtlest`   | `#ECEFFF`       | `#ECEFFF`      | Lightest brand tint. Hover highlighting. |
| `--color-brand-secondary`           | `color/brand/secondary`          | `#FF7139`       | `#FF7139`      | Secondary brand / accent color. |
| `--color-brand-secondary-hover`     | `color/brand/secondary-hover`    | `#DD5018`       | `#DD5018`      | Hover state for secondary brand. |
| `--color-brand-secondary-subtle`    | `color/brand/secondary-subtle`   | `#FFE6DB`       | `#FFE6DB`      | Subtle secondary brand background. |

---

### 2.2 Color — Foreground (Text & Icons)

> Apply to: `color`, `fill`, `stroke`. Never use as a background.

| CSS Variable (Semantic)                | Figma Token                          | Light          | Dark           | Usage |
|----------------------------------------|--------------------------------------|----------------|----------------|-------|
| `--color-text-primary`                 | `color/front/primary`                | `#111827`      | `#FFFFFF`      | Body text, default typography. Maximum contrast. |
| `--color-text-secondary`               | `color/front/secondary`              | `#374151`      | `#D1D5DB`      | Descriptions, labels, hints. Keywords: `caption`, `hint` |
| `--color-text-tertiary`                | `color/front/tertiary`               | `#6B7280`      | `#9CA3AF`      | Captions, metadata, low-priority info. |
| `--color-text-disabled`                | `color/front/disabled-on-disabled`   | `#6B7280`      | `#6B7280`      | Non-interactive / disabled text. |
| `--color-text-brand`                   | `color/front/brand`                  | `#5239ED`      | `#5239ED`      | Brand-colored text and icons. |
| `--color-text-brand-light`             | `color/front/brand-light`            | `#6767EB`      | `#6767EB`      | Lighter brand text. Reduced emphasis. |
| `--color-text-on-primary`              | `color/front/on-primary`             | `#FFFFFF`      | `#FFFFFF`      | Text on primary brand backgrounds. |
| `--color-text-on-brand`                | `color/front/on-brand`               | `#FFFFFF`      | `#FFFFFF`      | Text on any brand surface. |
| `--color-text-error`                   | `color/front/error`                  | `#B90E0E`      | `#F13C3C`      | Error state text in validation messages. |
| `--color-text-warning`                 | `color/front/warning`                | `#D36701`      | `#F8A659`      | Warning state text. |
| `--color-text-success`                 | `color/front/success`                | `#28AB83`      | `#7ECDB5`      | Success / confirmation text. |
| `--color-text-rating`                  | `color/front/rating`                 | `#E09804`      | `#E09804`      | Star ratings and gold accents. |
| `--color-text-inverse`                 | `color/front/negative`               | `#FFFFFF`      | `#FFFFFF`      | Text on dark/inverted surfaces. |

---

### 2.3 Color — Surface (Backgrounds)

> Apply to: `background`, `fill`. Never use as a text color.

| CSS Variable (Semantic)                | Figma Token                          | Light          | Dark           | Usage |
|----------------------------------------|--------------------------------------|----------------|----------------|-------|
| `--color-surface-default`              | `color/surface/default`              | `#FFFFFF`      | `#9F380F`      | Page background / base canvas. Keywords: `bg`, `canvas`, `page` |
| `--color-surface-subtle`               | `color/surface/subtle`               | `#E5E7EB`      | `#DD5018`      | Cards, panels, alternate rows. Keywords: `card`, `module` |
| `--color-surface-raised`               | `color/surface/raised`               | `#D1D5DB`      | `#FF7139`      | Modals, dropdowns, popovers. |
| `--color-surface-brand`                | `color/surface/brand`                | `#5239ED`      | `#5239ED`      | Brand-colored containers. |
| `--color-surface-brand-subtle`         | `color/surface/brand-subtle`         | `#DDE2FF`      | `#DDE2FF`      | Gentle brand presence. |
| `--color-surface-brand-subtlest`       | `color/surface/brand-subtlest`       | `#ECEFFF`      | `#ECEFFF`      | Lightest brand background. |
| `--color-surface-error`                | `color/surface/error`                | `#F89B9B`      | `#F89B9B`      | Error state backgrounds. |
| `--color-surface-error-light`          | `color/surface/error-light`          | `#FBD0D0`      | `#FBD0D0`      | Softer error background. |
| `--color-surface-warning`              | `color/surface/warning`              | `#FDE7D3`      | `#FDE7D3`      | Warning state backgrounds. |
| `--color-surface-success`              | `color/surface/success`              | `#A9DDCD`      | `#A9DDCD`      | Success state backgrounds. |
| `--color-surface-success-light`        | `color/surface/success-light`        | `#E9F7F3`      | `#E9F7F3`      | Softer success background. |

---

### 2.4 Color — Border

| CSS Variable (Semantic)                | Figma Token                          | Light          | Dark           | Usage |
|----------------------------------------|--------------------------------------|----------------|----------------|-------|
| `--color-border-default`               | `color/border/neutral`               | `#C4C8CF`      | `#4B5563`      | Standard borders, dividers. |
| `--color-border-subtle`                | `color/border/subtle`                | `#D1D5DB`      | `#6B7280`      | Gentle separation. Keywords: `divider`, `separator` |
| `--color-border-strong`                | `color/border/strong`                | `#6B7280`      | `#9CA3AF`      | Emphasized borders, active selections. |
| `--color-border-brand`                 | `color/border/brand`                 | `#5239ED`      | `#5239ED`      | Brand-outlined interactive components. |
| `--color-border-brand-hover`           | `color/border/brand-hover`           | `#3D1EB8`      | `#3D1EB8`      | Hover on brand borders. |
| `--color-border-brand-pressed`         | `color/border/brand-pressed`         | `#36118E`      | `#36118E`      | Pressed on brand borders. |
| `--color-border-focus`                 | `color/border/focus`                 | `#5239ED`      | `#5239ED`      | Focus ring. Keyboard accessibility. Keywords: `ring`, `outline` |
| `--color-border-error`                 | `color/border/error`                 | `#E51111`      | `#E51111`      | Form validation error border. |
| `--color-border-warning`               | `color/border/warning`               | `#E6740A`      | `#E6740A`      | Warning state border. |
| `--color-border-success`               | `color/border/success`               | `#28AB83`      | `#28AB83`      | Success state border. |
| `--color-border-accent`                | `color/border/accent`                | `#FF7139`      | `#FF7139`      | Accent-colored border (tertiary brand). |
| `--color-border-inverse`               | `color/border/negative`              | `#FFFFFF`      | `#FFFFFF`      | Border on dark/inverted surfaces. |

---

### 2.5 Color — Action (Interactive Elements)

| CSS Variable (Semantic)                | Figma Token                          | Light          | Dark           | Usage |
|----------------------------------------|--------------------------------------|----------------|----------------|-------|
| `--color-action-primary`               | `color/action/primary`               | `#5239ED`      | `#5239ED`      | Primary CTA buttons. |
| `--color-action-primary-hover`         | `color/action/primary-hover`         | `#3D1EB8`      | `#3D1EB8`      | Hover on primary buttons. |
| `--color-action-primary-pressed`       | `color/action/primary-pressed`       | `#36118E`      | `#36118E`      | Pressed primary buttons. |
| `--color-action-neutral`               | `color/action/neutral`               | `#E5E7EB`      | `#DD5018`      | Secondary buttons. |
| `--color-action-neutral-hover`         | `color/action/neutral-hover`         | `#DDE2FF`      | `#FF7139`      | Hover on secondary buttons. |
| `--color-action-neutral-pressed`       | `color/action/neutral-pressed`       | `#98A7FF`      | `#FFAD8C`      | Pressed secondary buttons. |
| `--color-action-disabled`              | `color/action/disabled`              | `#D1D5DB`      | `#9CA3AF`      | Disabled interactive elements. |
| `--color-action-accent`                | `color/action/accent`                | `#FF7139`      | `#FF7139`      | Accent CTA (tertiary brand). |

---

### 2.6 Typography — Semantic Tokens

> CHANGED: All typography semantics now follow **role-based naming**, not scale-step naming.
> An LLM should pick the token that matches the *intended typographic role*, not a numeric size.

#### Font Family

| CSS Variable (Semantic) | Figma Token         | Value (Unravel) | Description |
|-------------------------|---------------------|-----------------|-------------|
| `--font-body`           | `text/family/body`  | `Albert Sans`   | All body text, UI labels, inputs. Brand-variable. |

#### Font Weight

| CSS Variable (Semantic)    | Figma Token             | Value | Intended Role |
|----------------------------|-------------------------|-------|---------------|
| `--font-weight-regular`    | `text/weight/normal`    | 400   | Body text, default content. |
| `--font-weight-medium`     | `text/weight/medium`    | 500   | Labels, button text, subtle emphasis. |
| `--font-weight-semibold`   | `text/weight/semibold`  | 600   | Subheadings, card titles, strong labels. |
| `--font-weight-bold`       | `text/weight/bold`      | 700   | Headings, hero text, maximum emphasis. |

#### Font Size (Role-Based)

> CHANGED: Replaced `--text-size-xs/sm/md/lg...` with role names. Use the role, not the number.

| CSS Variable (Semantic) | Figma Token       | Value (px) | Intended Role |
|-------------------------|-------------------|------------|---------------|
| `--font-size-caption`   | `text/size/xs`    | 12         | Fine print, helper text, footnotes. |
| `--font-size-label`     | `text/size/sm`    | 14         | Secondary labels, compact UI elements. |
| `--font-size-body`      | `text/size/md`    | 20         | Standard body text and most UI content. |
| `--font-size-body-lg`   | `text/size/lg`    | 24         | Emphasized body, prominent labels. |
| `--font-size-h4`        | `text/size/xl`    | 32         | Section headings (H4 level). |
| `--font-size-h3`        | `text/size/2xl`   | 36         | Page subheadings (H3 level). |
| `--font-size-h1`        | `text/size/3xl`   | 52         | Hero and primary headings (H1 level). |

#### Line Height (Paired with Font Size Roles)

> CHANGED: Removed duplicated/out-of-order `xxs`/`xs` confusion. Each token now pairs with a role.

| CSS Variable (Semantic)   | Figma Token               | Value (px) | Pairs with |
|---------------------------|---------------------------|------------|------------|
| `--leading-tight`         | `text/line-height/xxs`    | 14         | `--font-size-caption` |
| `--leading-snug`          | `text/line-height/sm`     | 20         | `--font-size-label` |
| `--leading-base`          | `text/line-height/xs`     | 16         | Dense inline text |
| `--leading-body`          | `text/line-height/md`     | 24         | `--font-size-body` |
| `--leading-body-lg`       | `text/line-height/lg`     | 28         | `--font-size-body-lg` |
| `--leading-h4`            | `text/line-height/xl`     | 32         | `--font-size-h4` |
| `--leading-h3`            | `text/line-height/2xl`    | 36         | `--font-size-h3` |
| `--leading-h2`            | `text/line-height/3xl`    | 40         | Intermediate headings |
| `--leading-h1-md`         | `text/line-height/4xl`    | 56         | `--font-size-h1` on tablet |
| `--leading-h1-lg`         | `text/line-height/5xl`    | 64         | `--font-size-h1` on desktop |

---

### 2.7 Spacing — Semantic Tokens

> CHANGED: The original flat `--spacing-*` list conflated padding (inside a component) with gap
> (between components). Split into two sub-categories with clear intent.

#### Inset Tokens (Padding — space *inside* components)

| CSS Variable (Semantic)    | Figma Token             | Value (px) | Intended Role |
|----------------------------|-------------------------|------------|---------------|
| `--space-inset-none`       | `tokens/spacing/none`   | 0          | Zero padding. Remove inset. |
| `--space-inset-2xs`        | `tokens/spacing/2xs`    | 2          | Chip, badge, tag — micro padding. |
| `--space-inset-xs`         | `tokens/spacing/xs`     | 4          | Icon buttons, dense controls. |
| `--space-inset-sm`         | `tokens/spacing/sm`     | 8          | Compact: tags, pills, small inputs. |
| `--space-inset-md`         | `tokens/spacing/md`     | 12         | Default control padding: buttons, inputs. |
| `--space-inset-lg`         | `tokens/spacing/lg`     | 16         | Comfortable: cards, panels. |
| `--space-inset-xl`         | `tokens/spacing/xl`     | 20         | Generous: page sections. |
| `--space-inset-2xl`        | `tokens/spacing/2xl`    | 24         | Large content containers. |
| `--space-inset-3xl`        | `tokens/spacing/3xl`    | 32         | Full-width panels and drawers. |
| `--space-inset-4xl`        | `tokens/spacing/4xl`    | 40         | Hero and landing sections. |

#### Gap Tokens (Between components and stacked elements)

| CSS Variable (Semantic)    | Figma Token             | Value (px) | Intended Role |
|----------------------------|-------------------------|------------|---------------|
| `--space-gap-none`         | `tokens/spacing/none`   | 0          | No gap. Items touch. |
| `--space-gap-2xs`          | `tokens/spacing/2xs`    | 2          | Stacked text lines, dense lists. |
| `--space-gap-xs`           | `tokens/spacing/xs`     | 4          | Icon-to-label gaps, inline elements. |
| `--space-gap-sm`           | `tokens/spacing/sm`     | 8          | Between form fields, list items. |
| `--space-gap-md`           | `tokens/spacing/md`     | 12         | Standard component gaps. |
| `--space-gap-lg`           | `tokens/spacing/lg`     | 16         | Between cards in a grid. |
| `--space-gap-xl`           | `tokens/spacing/xl`     | 20         | Section sub-content separation. |
| `--space-gap-2xl`          | `tokens/spacing/2xl`    | 24         | Major section gaps. |
| `--space-gap-3xl`          | `tokens/spacing/3xl`    | 32         | Page section separation. |
| `--space-gap-4xl`          | `tokens/spacing/4xl`    | 40         | Maximum between top-level sections. |

---

### 2.8 Border Radius — Semantic Tokens

> **Brand-variable.** Unravel defaults shown.

| CSS Variable (Semantic)   | Figma Token                   | Value (Unravel) | Intended Role |
|---------------------------|-------------------------------|-----------------|---------------|
| `--radius-none`           | `tokens/radius/none`          | 0px             | Square corners. Tables, code blocks. |
| `--radius-control`        | `tokens/radius/selection`     | 8px             | Checkboxes, radio buttons, toggles. |
| `--radius-card`           | `tokens/radius/container`     | 12px            | Cards, panels, modals, containers. |
| `--radius-button`         | `tokens/radius/action`        | 50px            | Buttons, CTAs. Brand-variable — may be pill or square. |
| `--radius-input`          | `tokens/radius/input`         | 50px            | Text inputs, search fields, form controls. |
| `--radius-pill`           | `tokens/radius/pill`          | 999px           | Badges, tags, pill-shaped elements. |

---

### 2.9 Border Width — Semantic Tokens

| CSS Variable (Semantic)    | Figma Token                    | Value   | Intended Role |
|----------------------------|--------------------------------|---------|---------------|
| `--border-hairline`        | `tokens/border-width/xs`       | 1px     | Subtle dividers, image borders. |
| `--border-default`         | `tokens/border-width/sm`       | 1.5px   | Standard component borders. |
| `--border-strong`          | `tokens/border-width/md`       | 2px     | Focus rings, emphasized outlines. |

---

### 2.10 Icon Sizes — Semantic Tokens

| CSS Variable (Semantic) | Figma Token          | Value | Intended Role |
|-------------------------|----------------------|-------|---------------|
| `--icon-size-sm`        | `tokens/icons/sm`    | 16px  | Inline icons, list bullet replacements. |
| `--icon-size-md`        | `tokens/icons/md`    | 20px  | Default UI icons (buttons, inputs). |
| `--icon-size-lg`        | `tokens/icons/lg`    | 24px  | Standalone icons, navigation icons. |

---

### 2.11 Brand Data — Semantic Strings

| CSS Variable (Semantic)        | Figma Token                    | Value (Unravel)        | Description |
|--------------------------------|--------------------------------|------------------------|-------------|
| `--brand-name`                 | `brand-data/name`              | `Unravel`              | Brand identifier. Display in UI headers. |
| `--brand-url`                  | `brand-data/url`               | `unravelapp.com`       | External brand URL for links. |
| `--brand-currency`             | `brand-data/currency-symbol`   | `$`                    | Currency symbol for price display. |
| `--brand-coupon`               | `brand-data/coupon`            | `UNRAVEL20 applied`    | Active promo/coupon copy string. |

---
---

## PART 3 — SHADOW / ELEVATION
> **New section — LucentUI dark mode convention.**
>
> ### LucentUI Elevation Principle
> Light mode uses layered `box-shadow` drop shadows to convey depth.
> Dark mode surfaces cannot cast visible dark shadows. Instead, elevation is communicated
> through **semi-transparent top-edge highlights and border glows** — simulating a light
> source catching the upper rim of a raised surface.
>
> Higher elevation = brighter highlight + stronger border opacity.
>
> **Implementation:** Apply `--elevation-N` in light mode. In dark mode, override with
> `--elevation-N-dark`. Use `[data-theme="dark"]` or `@media (prefers-color-scheme: dark)`.

---

### 3.1 Elevation Semantic Tokens

#### `--elevation-0` — Flat / No elevation
> Use for: page background, disabled states, inert surfaces.

```css
/* Light */
--elevation-0: none;

/* Dark */
--elevation-0-dark: none;
```

---

#### `--elevation-1` — Subtle raised
> Use for: cards at rest, list rows, table rows, input fields.

```css
/* Light — soft ambient shadow */
--elevation-1:
  0px 1px 2px rgba(0, 0, 0, 0.06),
  0px 1px 3px rgba(0, 0, 0, 0.10);

/* Dark — hairline top highlight + faint border glow */
--elevation-1-dark:
  inset 0 1px 0 rgba(255, 255, 255, 0.06),
  0 0 0 1px rgba(255, 255, 255, 0.05);
```

---

#### `--elevation-2` — Low raised
> Use for: hovered cards, sticky headers, focused inputs, small popovers.

```css
/* Light */
--elevation-2:
  0px 2px 4px rgba(0, 0, 0, 0.07),
  0px 4px 8px rgba(0, 0, 0, 0.10);

/* Dark — brighter top highlight, slightly stronger border */
--elevation-2-dark:
  inset 0 1px 0 rgba(255, 255, 255, 0.10),
  0 0 0 1px rgba(255, 255, 255, 0.08);
```

---

#### `--elevation-3` — Medium raised
> Use for: dropdown menus, tooltips, date pickers, floating action menus.

```css
/* Light */
--elevation-3:
  0px 4px 8px  rgba(0, 0, 0, 0.08),
  0px 8px 16px rgba(0, 0, 0, 0.10),
  0px 2px 4px  rgba(0, 0, 0, 0.06);

/* Dark — visible top edge highlight */
--elevation-3-dark:
  inset 0 1px 0 rgba(255, 255, 255, 0.14),
  0 0 0 1px rgba(255, 255, 255, 0.10);
```

---

#### `--elevation-4` — High raised
> Use for: modals, dialogs, command palettes, bottom sheets.

```css
/* Light */
--elevation-4:
  0px 8px 16px  rgba(0, 0, 0, 0.10),
  0px 16px 32px rgba(0, 0, 0, 0.12),
  0px 4px 8px   rgba(0, 0, 0, 0.08);

/* Dark — strong top edge + visible border ring */
--elevation-4-dark:
  inset 0 1px 0 rgba(255, 255, 255, 0.20),
  0 0 0 1px rgba(255, 255, 255, 0.14);
```

---

#### `--elevation-5` — Highest / Overlay
> Use for: full-screen drawers, toasts, notification banners.

```css
/* Light */
--elevation-5:
  0px 16px 32px rgba(0, 0, 0, 0.14),
  0px 32px 64px rgba(0, 0, 0, 0.16),
  0px 8px 16px  rgba(0, 0, 0, 0.10);

/* Dark — maximum highlight, clearly differentiated */
--elevation-5-dark:
  inset 0 1px 0 rgba(255, 255, 255, 0.28),
  0 0 0 1px rgba(255, 255, 255, 0.18);
```

---

### 3.2 Elevation Reference Table

| CSS Variable (Semantic) | Light: `box-shadow`         | Dark: replacement                              | Use on |
|-------------------------|-----------------------------|------------------------------------------------|--------|
| `--elevation-0`         | `none`                      | `none`                                         | Flat surfaces, backgrounds |
| `--elevation-1`         | Soft 2-layer drop           | Inset 6% highlight + 5% border glow            | Cards, inputs |
| `--elevation-2`         | Medium 2-layer drop         | Inset 10% highlight + 8% border glow           | Hovered cards, focused inputs |
| `--elevation-3`         | Deep 3-layer drop           | Inset 14% highlight + 10% border glow          | Dropdowns, tooltips |
| `--elevation-4`         | Heavy 3-layer drop          | Inset 20% highlight + 14% border glow          | Modals, dialogs |
| `--elevation-5`         | Maximum 3-layer drop        | Inset 28% highlight + 18% border glow          | Overlays, drawers |

> **Rule:** Never use dark `rgba(0,0,0,*)` box-shadow values in dark mode.
> They will be invisible and waste GPU compositing budget.

---
---

## PART 4 — LAYOUT
> **Fully defined** (previously marked [WIP]).
> Based on modern web standards (Tailwind / Bootstrap conventions).
> Responsive across 3 breakpoints: **Mobile** (<768px) · **Tablet** (768–1023px) · **Desktop** (≥1024px)

---

### 4.1 Container Max-Widths

> Apply `max-width: var(--container-lg); margin-inline: auto;` on your page wrapper element.

| CSS Variable (Semantic)    | Value     | Intended Use |
|----------------------------|-----------|--------------|
| `--container-sm`           | `480px`   | Narrow dialogs, auth forms, single-column focused layouts. |
| `--container-md`           | `768px`   | Article content, forms, 2-column mobile layouts. |
| `--container-lg`           | `1024px`  | Standard app layout. Primary content width on tablet+. |
| `--container-xl`           | `1280px`  | Full desktop layout with sidebars. |
| `--container-2xl`          | `1440px`  | Wide / marketing pages. Matches `--primitive-breakpoint-xl`. |
| `--container-full`         | `100%`    | Edge-to-edge bleed layouts. |

---

### 4.2 Grid Configuration

#### Mobile (< 768px)

| CSS Variable (Semantic)       | Value  | Description |
|-------------------------------|--------|-------------|
| `--grid-columns-mobile`       | `4`    | 4-column grid. |
| `--grid-margin-mobile`        | `16px` | Outer page edge margin (left + right). |
| `--grid-gutter-mobile`        | `12px` | Gap between columns. |

#### Tablet (768px – 1023px)

| CSS Variable (Semantic)       | Value  | Description |
|-------------------------------|--------|-------------|
| `--grid-columns-tablet`       | `8`    | 8-column grid. |
| `--grid-margin-tablet`        | `24px` | Outer page edge margin. |
| `--grid-gutter-tablet`        | `16px` | Gap between columns. |

#### Desktop (≥ 1024px)

| CSS Variable (Semantic)       | Value  | Description |
|-------------------------------|--------|-------------|
| `--grid-columns-desktop`      | `12`   | 12-column grid. |
| `--grid-margin-desktop`       | `32px` | Outer page edge margin. |
| `--grid-gutter-desktop`       | `24px` | Gap between columns. |

---

### 4.3 Section Spacing (Vertical Rhythm)

> Apply to `padding-block` on `<section>` elements. Values scale up with viewport.

| CSS Variable (Semantic)   | Mobile | Tablet  | Desktop | Use on |
|---------------------------|--------|---------|---------|--------|
| `--section-gap-xs`        | `32px` | `40px`  | `48px`  | Dense informational sections |
| `--section-gap-sm`        | `48px` | `64px`  | `80px`  | Standard page sections |
| `--section-gap-md`        | `64px` | `80px`  | `96px`  | Feature / marketing sections |
| `--section-gap-lg`        | `80px` | `96px`  | `128px` | Hero sections, page openers |

---

### 4.4 Z-Index Scale

> Never use raw z-index numbers in components. Use the token matching the element's stacking role.

| CSS Variable (Semantic)  | Value  | Intended Role |
|--------------------------|--------|---------------|
| `--z-base`               | `0`    | Normal document flow. No explicit stacking. |
| `--z-raised`             | `10`   | Sticky table headers, slightly raised cards. |
| `--z-dropdown`           | `100`  | Dropdown menus, select popovers, autocomplete lists. |
| `--z-sticky`             | `200`  | Sticky navigation bars, sticky sidebars. |
| `--z-overlay`            | `300`  | Backdrop/scrim behind modals and drawers. |
| `--z-modal`              | `400`  | Modal dialogs, bottom sheets, command palettes. |
| `--z-toast`              | `500`  | Toast notifications, banners — above modals. |
| `--z-tooltip`            | `600`  | Tooltips — must appear above everything else. |
| `--z-max`                | `9999` | Emergency override only. Document usage reason when applied. |

---

### 4.5 Aspect Ratios

> Apply with `aspect-ratio: var(--ratio-card)` on image and media containers.

| CSS Variable (Semantic)   | Value     | Intended Use |
|---------------------------|-----------|--------------|
| `--ratio-square`          | `1 / 1`   | Avatars, profile photos, icon containers. |
| `--ratio-card`            | `4 / 3`   | Standard card thumbnails, product images. |
| `--ratio-video`           | `16 / 9`  | Video embeds, landscape hero images. |
| `--ratio-portrait`        | `3 / 4`   | Mobile-first product photos, story format. |
| `--ratio-cinema`          | `21 / 9`  | Ultra-wide hero banners, cinematic crops. |

---
---

## APPENDIX A — Naming Contract

```
PRIMITIVE  →  --primitive-{category}-{raw-descriptor}
             Describes WHAT the value IS.
             Never used directly in components.

             Examples:
               --primitive-color-brand-500
               --primitive-space-16px
               --primitive-font-size-20
               --primitive-radius-12
               --primitive-font-sans

SEMANTIC   →  --{category}-{role}
             Describes HOW the value is USED.
             This is the only layer components touch.

             Examples:
               --color-surface-default
               --space-inset-md
               --font-size-body
               --elevation-3
               --z-modal
               --leading-body
```

**Key rules enforced:**
1. Semantic tokens never embed numeric px values in their name.
2. Primitive tokens never embed role/intent words (`primary`, `body`, `default`).
3. No primitive CSS variable name may appear verbatim in the semantic layer.
4. Spacing semantics are split: `--space-inset-*` (padding) vs `--space-gap-*` (gaps).
5. Typography semantics use role names, not scale steps.

---

## APPENDIX B — Alias Chain Reference

```
--color-surface-default
  ── semantic ▶ color/surface/default
    ── primitive ▶ color/base/white
      ── value ▶ #FFFFFF

--color-action-primary
  ── semantic ▶ color/action/primary
    ── primitive ▶ color/brand/primary/500
      ── value ▶ #5239ED (Unravel) | #005EB8 (UOB) | #006FCF (Amex) | ...

--space-inset-md
  ── semantic ▶ tokens/spacing/md
    ── primitive ▶ spacing/md → --primitive-space-12px
      ── value ▶ 12px

--font-size-body
  ── semantic ▶ text/size/md
    ── primitive ▶ font/font-size/md → --primitive-font-size-20
      ── value ▶ 20px

--radius-button
  ── semantic ▶ tokens/radius/action
    ── primitive ▶ brand/radius/action-base
      ── value ▶ 50px (Unravel, pill) | varies per brand

--elevation-3 [Light mode]
  ── value ▶ 0px 4px 8px rgba(0,0,0,0.08),
             0px 8px 16px rgba(0,0,0,0.10),
             0px 2px 4px  rgba(0,0,0,0.06)

--elevation-3-dark [Dark mode]
  ── value ▶ inset 0 1px 0 rgba(255,255,255,0.14),
             0 0 0 1px rgba(255,255,255,0.10)
  ── principle ▶ LucentUI: no dark drop shadows in dark mode.
                 Light catches the top rim of the elevated surface.

--z-modal
  ── value ▶ 400
  ── always above --z-overlay (300), below --z-toast (500)
```

---

## APPENDIX C — Audit Change Log

### Fix 1: Naming Collision Resolution

| Area | Before (broken) | After (fixed) | Reason |
|------|----------------|---------------|--------|
| All primitives | No prefix (e.g. `--font-size-xs`, `--spacing-sm`) | `--primitive-*` namespace | Prevented components from accidentally consuming raw values |
| Font family | `--font-family-primary` | `--primitive-font-sans` | "Primary" is semantic intent, not a raw descriptor |
| Spacing semantics | Flat `--spacing-none` → `--spacing-4xl` | `--space-inset-*` + `--space-gap-*` | Separated *padding* intent from *gap* intent |
| Font size semantics | `--text-size-xs` → `--text-size-3xl` | `--font-size-caption`, `--font-size-body`, `--font-size-h1` etc. | Role-based names communicate intent to both humans and LLMs |
| Line height semantics | Unordered, duplicated `xxs`/`xs` confusion | `--leading-tight`, `--leading-body`, `--leading-h1-lg` | Paired each token with its typographic role |
| Font family semantic | `--text-family-body` | `--font-body` | Single canonical name; consistent `--font-*` namespace |

### Fix 2: Layout Section — Fully Defined

| Added | Details |
|-------|---------|
| Container max-widths | `--container-sm` (480px) through `--container-2xl` (1440px) + full bleed |
| Responsive grid | Columns, margins, gutters for Mobile (4-col / 16px) / Tablet (8-col / 24px) / Desktop (12-col / 32px) |
| Section vertical rhythm | 4 scale levels (`xs`→`lg`) × 3 breakpoints |
| Z-index scale | 9 semantic levels from `--z-base (0)` to `--z-max (9999)` |
| Aspect ratios | 5 standard ratios for images, video, and card thumbnails |

### Fix 3: Shadow / Elevation — LucentUI Dark Mode

| Added | Details |
|-------|---------|
| 6 elevation levels (0–5) | `--elevation-0` (flat) through `--elevation-5` (overlay) |
| Light mode shadows | Multi-layer `box-shadow: rgba(0,0,0,alpha)` — depth increases with elevation level |
| Dark mode replacements | `inset 0 1px 0 rgba(255,255,255,alpha)` top-edge highlight + `0 0 0 1px rgba(255,255,255,alpha)` border glow |
| Highlight opacity scale | 6% → 10% → 14% → 20% → 28% (inset) / 5% → 8% → 10% → 14% → 18% (border) |
| Rule enforced | Zero dark drop shadows in dark mode. LucentUI convention documented inline. |

---

*Audited & revised from Figma file `[DS] Unravel (White Label)` · Key `N8l2kkh6zBgkMHaZeOS3wv` · March 2026*
