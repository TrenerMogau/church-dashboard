---
name: Aurelian Professional
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#b7c8e1'
  on-secondary: '#213145'
  secondary-container: '#3a4a5f'
  on-secondary-container: '#a9bad3'
  tertiary: '#cccfd1'
  on-tertiary: '#2d3133'
  tertiary-container: '#b0b3b5'
  on-tertiary-container: '#424547'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#e0e3e5'
  tertiary-fixed-dim: '#c4c7c9'
  on-tertiary-fixed: '#191c1e'
  on-tertiary-fixed-variant: '#444749'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.25'
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style

The design system embodies a "Precision Luxury" aesthetic. It balances the prestigious heritage of gold accents with the clinical efficiency of modern SaaS interfaces. The target audience includes high-level administrators, executives, and professionals who require a tool that feels both authoritative and highly functional.

The style is a blend of **Minimalism** and **Corporate Modern**. It utilizes expansive whitespace, crisp borders, and a restricted color palette to ensure the primary gold brand color acts as a functional signifier rather than overwhelming decoration. The emotional response is one of calm, professional confidence and structured clarity.

## Colors

The palette is anchored by the primary Gold (#D4AF37), used strategically for primary actions, active states, and brand moments. 

**Dark Mode (Default):**
- Background: Professional Deep Navy/Black (#0F172A).
- Surface/Containers: Slate Blue-Gray (#1E293B).
- Text: Off-white/Silver (#F8FAFC).
- Borders: Muted Slate (#334155).

**Light Mode:** 
- Background: Pure White (#FFFFFF).
- Surface/Containers: Soft Gray (#F1F5F9).
- Text: High-contrast Dark Slate (#0F172A).
- Borders: Subtle Light Gray (#E2E8F0).

Semantic colors (Success, Warning, Error) should follow standard professional conventions but utilize slightly desaturated tones to prevent clashing with the gold primary.

## Typography

This design system exclusively uses **Manrope** to maintain a modern, geometric, yet highly legible appearance. 

The type hierarchy is designed for information density. Headlines use tighter letter-spacing and heavier weights to project authority. Body text maintains a generous line height (1.5x - 1.6x) to ensure readability in data-heavy views. For specialized labels and "overline" text, use the `label-sm` style with increased letter spacing and uppercase transformation to create clear categorization without adding visual weight.

## Layout & Spacing

The layout follows a **Fluid Grid** model with strict 8px increments. 

- **Desktop:** 12-column grid, 24px gutters, 48px side margins. Max-width container at 1440px for readability.
- **Tablet:** 8-column grid, 16px gutters, 32px side margins.
- **Mobile:** 4-column grid, 16px gutters, 16px side margins.

Horizontal spacing between related elements (like an icon and text) should use `sm` (8px). Vertical spacing between distinct sections should use `xl` (40px) to maintain the clean, minimalist feel of the brand.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows.

1.  **Level 0 (Floor):** Main application background (#0F172A).
2.  **Level 1 (Card/Section):** Surfaces using the secondary background colors with a 1px border.
3.  **Level 2 (Popovers/Modals):** These use a very soft, diffused shadow (0px 10px 25px rgba(0,0,0,0.2)) and a solid border to separate them from the content below.

In dark mode, depth is communicated by lightening the surface color (the "closer" the object, the lighter the gray). Shadows in dark mode should be nearly transparent or avoided entirely in favor of border strokes.

## Shapes

The design system utilizes **Soft** roundedness. This 4px (0.25rem) base radius ensures the UI feels modern and professional without becoming "bubbly" or overly casual.

- **Standard Elements (Buttons, Inputs):** 4px radius.
- **Cards & Containers:** 8px (rounded-lg) to provide a clear structural container.
- **Full Radius:** Only used for profile avatars and specific status chips.

## Components

- **Buttons:** Primary buttons use the Gold background with high-contrast text. High-emphasis secondary buttons use a dark stroke or slate fill. Ghost buttons are reserved for tertiary actions.
- **Input Fields:** Use a 1px border (#334155 in dark mode). On focus, the border transitions to Gold with a subtle 2px outer glow.
- **Chips:** Small, rounded-xl background fills. For status, use low-saturation versions of the semantic color (e.g., very pale green background with dark green text).
- **Cards:** Slate background (#1E293B) in dark mode. No shadows; use 1px borders to define the container.
- **Lists:** Clean row-based layouts with 1px dividers. Hover states should use a subtle tint change of the surface color.
- **Data Tables:** High-density, no vertical borders. Header rows use `label-sm` typography with a slightly darker background tint to distinguish from the data rows.