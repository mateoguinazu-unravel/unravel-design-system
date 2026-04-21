/**
 * Unravel Design System — LucentProvider Brand Presets
 *
 * Drop-in props for LucentProvider for each of the 9 Unravel partner brands.
 * Spread onto <LucentProvider> to get a fully-branded component tree.
 *
 * Usage:
 *   import { unravelPresets } from './project/lucent-ui/unravel-presets';
 *   import { LucentProvider } from 'lucent-ui';
 *
 *   // In your app root, pick the partner brand:
 *   <LucentProvider {...unravelPresets.unravel}>
 *     <App />
 *   </LucentProvider>
 *
 * Font loading:
 *   LucentProvider handles color/radius/spacing/shadow tokens only.
 *   Font files are declared in colors_and_type.css — import that stylesheet
 *   alongside LucentProvider to activate the correct brand typeface.
 *
 *   import '../project/colors_and_type.css';
 *
 * RTL (Tawuniya):
 *   Set dir="rtl" and lang="ar" on <html>. LucentProvider does not control
 *   directionality — Lucent components already use CSS logical properties.
 */

import type { LucentProviderProps } from './src/provider/LucentProvider.js';
import type { RadiusTokens, ShadowTokens } from './src/tokens/types.js';

/** Props you spread onto <LucentProvider> — everything except `children`. */
export type BrandPreset = Omit<LucentProviderProps, 'children'>;

// ─────────────────────────────────────────────────────────────────────────────
// SHARED CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────

/** Unravel elevation values (light) — mirrors colors_and_type.css exactly. */
const UNRAVEL_SHADOWS_LIGHT: ShadowTokens = {
  shadowNone: 'none',
  shadowSm:   '0px 1px 2px rgba(16, 24, 40, 0.05)',
  shadowMd:   '0px 6px 24px rgba(11, 12, 21, 0.10)',
  shadowLg:   '0px 8px 32px rgba(11, 12, 21, 0.12)',
  shadowXl:   '0px 12px 40px rgba(11, 12, 21, 0.16)',
};

/**
 * LucentUI dark elevation protocol — inset top highlights, no dark drop shadows.
 * Mirrors the [data-theme="dark"] overrides in colors_and_type.css and
 * the dark shadow values in token-bridge.css.
 */
const UNRAVEL_SHADOWS_DARK: ShadowTokens = {
  shadowNone: 'none',
  shadowSm:   'inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 1px 2px rgba(0, 0, 0, 0.4)',
  shadowMd:   'inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 1px 4px rgba(0, 0, 0, 0.45)',
  shadowLg:   'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 2px 8px rgba(0, 0, 0, 0.45)',
  shadowXl:   'inset 0 1px 0 rgba(255, 255, 255, 0.10), 0 4px 14px rgba(0, 0, 0, 0.5)',
};

/** Shared status/feedback anchors — identical across all brands. */
const SHARED_STATUS = {
  successDefault: '#10b981',
  warningDefault: '#d3c910',
  dangerDefault:  '#d80027',
  infoDefault:    '#005eb8',
} as const;

/** Shared light-mode neutral anchors. */
const LIGHT_NEUTRALS = {
  bgBase:        '#ffffff',
  borderDefault: '#d1d5db',
} as const;

/** Build a custom shape preset from a single button/input radius value. */
function makeShape(buttonRadius: string, cardRadius: string): { shape: { name: string; tokens: RadiusTokens } } {
  return {
    shape: {
      name: 'unravel-custom',
      tokens: {
        radiusNone: '0px',
        radiusSm:   '4px',
        radiusMd:   '6px',
        radiusLg:   buttonRadius,   // buttons, inputs
        radiusXl:   cardRadius,     // cards, modals
        radiusFull: '9999px',
      },
    },
  };
}

/** Build the shadow preset object (light or dark). */
function makeShadow(light: ShadowTokens, dark: ShadowTokens) {
  return { shadow: { name: 'unravel-elevation', light, dark } };
}

// ─────────────────────────────────────────────────────────────────────────────
// BRAND PRESETS
// ─────────────────────────────────────────────────────────────────────────────

const unravelPreset: BrandPreset = {
  theme: 'light',
  anchors: {
    ...LIGHT_NEUTRALS,
    accentDefault: '#5239ed',   // purple-600
    navigation:    '#5239ed',   // purple nav shell
    ...SHARED_STATUS,
  },
  preset: {
    ...makeShape('9999px', '12px'),
    ...makeShadow(UNRAVEL_SHADOWS_LIGHT, UNRAVEL_SHADOWS_DARK),
  },
  tokens: {
    fontFamilyBase:    "'Albert Sans', sans-serif",
    fontFamilyDisplay: "'Albert Sans', sans-serif",
  },
};

const uobPreset: BrandPreset = {
  theme: 'light',
  anchors: {
    ...LIGHT_NEUTRALS,
    accentDefault: '#005eb8',   // blue-400
    navigation:    '#005eb8',
    ...SHARED_STATUS,
  },
  preset: {
    ...makeShape('8px', '12px'),
    ...makeShadow(UNRAVEL_SHADOWS_LIGHT, UNRAVEL_SHADOWS_DARK),
  },
  tokens: {
    fontFamilyBase:    "'Roboto', 'Helvetica Neue', sans-serif",
    fontFamilyDisplay: "'Roboto', 'Helvetica Neue', sans-serif",
  },
};

const eibPreset: BrandPreset = {
  theme: 'light',
  anchors: {
    ...LIGHT_NEUTRALS,
    accentDefault: '#461e57',   // deep purple
    navigation:    '#461e57',
    ...SHARED_STATUS,
  },
  preset: {
    ...makeShape('12px', '12px'),
    ...makeShadow(UNRAVEL_SHADOWS_LIGHT, UNRAVEL_SHADOWS_DARK),
  },
  tokens: {
    // Open Sans — load via Google Fonts or local file; falls back to system sans
    fontFamilyBase:    "'Open Sans', 'Albert Sans', sans-serif",
    fontFamilyDisplay: "'Open Sans', 'Albert Sans', sans-serif",
  },
};

const dibPreset: BrandPreset = {
  theme: 'light',
  anchors: {
    ...LIGHT_NEUTRALS,
    accentDefault: '#153e35',   // teal
    navigation:    '#153e35',
    ...SHARED_STATUS,
  },
  preset: {
    ...makeShape('32px', '32px'),
    ...makeShadow(UNRAVEL_SHADOWS_LIGHT, UNRAVEL_SHADOWS_DARK),
  },
  tokens: {
    // Neo Sans Std — licensed; falls back to system sans
    fontFamilyBase:    "'Neo Sans Std', 'Albert Sans', sans-serif",
    fontFamilyDisplay: "'Neo Sans Std', 'Albert Sans', sans-serif",
  },
};

const tawuniyaPreset: BrandPreset = {
  theme: 'light',
  anchors: {
    ...LIGHT_NEUTRALS,
    accentDefault: '#6b47f5',   // purple-500
    navigation:    '#6b47f5',
    ...SHARED_STATUS,
  },
  preset: {
    ...makeShape('9999px', '24px'),
    ...makeShadow(UNRAVEL_SHADOWS_LIGHT, UNRAVEL_SHADOWS_DARK),
  },
  tokens: {
    fontFamilyBase:    "'Tawuniya', 'Albert Sans', sans-serif",
    fontFamilyDisplay: "'Tawuniya', 'Albert Sans', sans-serif",
  },
  // RTL note: set dir="rtl" and lang="ar" on <html> — LucentProvider does not
  // control document direction. Lucent components use CSS logical properties
  // so directionality cascades from the HTML attribute automatically.
};

const amexPreset: BrandPreset = {
  theme: 'light',
  anchors: {
    ...LIGHT_NEUTRALS,
    accentDefault: '#006fcf',   // Amex blue
    navigation:    '#006fcf',
    ...SHARED_STATUS,
  },
  preset: {
    ...makeShape('4px', '4px'),
    ...makeShadow(UNRAVEL_SHADOWS_LIGHT, UNRAVEL_SHADOWS_DARK),
  },
  tokens: {
    fontFamilyBase:    "'BentonSans', 'Helvetica Neue', sans-serif",
    fontFamilyDisplay: "'BentonSans', 'Helvetica Neue', sans-serif",
    // Amex uses near-square corners throughout — flatten intermediate radii
    radiusSm:   '2px',
    radiusMd:   '2px',
    radiusLg:   '4px',
    radiusXl:   '4px',
  },
};

const enbdxPreset: BrandPreset = {
  theme: 'light',
  anchors: {
    ...LIGHT_NEUTRALS,
    accentDefault: '#072447',   // navy
    navigation:    '#072447',
    ...SHARED_STATUS,
  },
  preset: {
    ...makeShape('8px', '12px'),
    ...makeShadow(UNRAVEL_SHADOWS_LIGHT, UNRAVEL_SHADOWS_DARK),
  },
  tokens: {
    // Plus Jakarta Sans — load via Google Fonts; falls back to system sans
    fontFamilyBase:    "'Plus Jakarta Sans', 'Albert Sans', sans-serif",
    fontFamilyDisplay: "'Plus Jakarta Sans', 'Albert Sans', sans-serif",
  },
};

const etihadPreset: BrandPreset = {
  theme: 'dark',
  anchors: {
    bgBase:        '#0f0f14',
    borderDefault: 'rgba(255, 255, 255, 0.10)',
    accentDefault: '#c9a84c',   // Etihad gold
    navigation:    '#0a0a0a',
    surface:       '#1a1a22',
    textPrimary:   '#f9fafb',
    ...SHARED_STATUS,
  },
  preset: {
    ...makeShape('8px', '8px'),
    ...makeShadow(UNRAVEL_SHADOWS_LIGHT, UNRAVEL_SHADOWS_DARK),
  },
  tokens: {
    fontFamilyBase:    "'Etihad Altis', sans-serif",
    fontFamilyDisplay: "'Etihad Altis', sans-serif",
    // Gold on dark: accentFg must be near-black (light text would wash out)
    accentFg: '#0a0a0a',
  },
};

const ingPreset: BrandPreset = {
  theme: 'light',
  anchors: {
    ...LIGHT_NEUTRALS,
    accentDefault: '#ff6200',   // ING orange
    navigation:    '#ff6200',
    ...SHARED_STATUS,
  },
  preset: {
    ...makeShape('8px', '12px'),
    ...makeShadow(UNRAVEL_SHADOWS_LIGHT, UNRAVEL_SHADOWS_DARK),
  },
  tokens: {
    fontFamilyBase:    "'ING Me', sans-serif",
    fontFamilyDisplay: "'ING Display', 'ING Me', sans-serif",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// EXPORTS
// ─────────────────────────────────────────────────────────────────────────────

export const unravelPresets = {
  unravel:  unravelPreset,
  uob:      uobPreset,
  eib:      eibPreset,
  dib:      dibPreset,
  tawuniya: tawuniyaPreset,
  amex:     amexPreset,
  enbdx:    enbdxPreset,
  etihad:   etihadPreset,
  ing:      ingPreset,
} as const;

export type BrandName = keyof typeof unravelPresets;

/**
 * Get the LucentProvider preset for a brand name at runtime.
 * Useful when the brand is stored as a string (e.g. from an API or env var).
 *
 * @example
 * const brand = process.env.PARTNER_BRAND as BrandName;
 * <LucentProvider {...getPreset(brand)}>
 */
export function getPreset(brand: BrandName): BrandPreset {
  return unravelPresets[brand];
}
