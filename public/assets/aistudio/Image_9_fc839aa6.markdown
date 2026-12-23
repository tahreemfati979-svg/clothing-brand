---
name: Noir Étoile Atelier
colors:
  surface: '#f9f9f7'
  surface-dim: '#dadad8'
  surface-bright: '#f9f9f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f2'
  surface-container: '#eeeeec'
  surface-container-high: '#e8e8e6'
  surface-container-highest: '#e2e3e1'
  on-surface: '#1a1c1b'
  on-surface-variant: '#444748'
  inverse-surface: '#2f3130'
  inverse-on-surface: '#f1f1ef'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#7a5823'
  on-secondary: '#ffffff'
  secondary-container: '#ffcf8f'
  on-secondary-container: '#795722'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#141e15'
  on-tertiary-container: '#7b877a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#ffddb3'
  secondary-fixed-dim: '#edbf80'
  on-secondary-fixed: '#291800'
  on-secondary-fixed-variant: '#60410d'
  tertiary-fixed: '#d9e6d7'
  tertiary-fixed-dim: '#bdcabb'
  on-tertiary-fixed: '#141e15'
  on-tertiary-fixed-variant: '#3e4a3e'
  background: '#f9f9f7'
  on-background: '#1a1c1b'
  surface-variant: '#e2e3e1'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 56px
    fontWeight: '400'
    lineHeight: 64px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 38px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 44px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '400'
    lineHeight: 34px
    letterSpacing: 0em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '400'
    lineHeight: 32px
    letterSpacing: 0em
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0.04em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.08em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 10px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.12em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 0.75rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

This design system establishes an architectural, editorial e-commerce atmosphere rooted in European high-fashion minimalism. Drawing inspiration from modern fashion houses such as Totême, Acne Studios, and COS, the aesthetic balances austere discipline with tactile warmth. 

The audience seeks refined wardrobe curation, museum-grade craftsmanship, and an elevated, distraction-free purchasing journey. The interface conveys quiet confidence, deliberate pacing, and editorial sophistication through restrained palettes, deliberate whitespace, and razor-sharp structural delineation.

## Colors

The palette operates under strict hierarchical discipline to prioritize high-resolution editorial photography:

- **Primary (`#111111`):** Deep graphite noir. Used for commanding typographic hierarchies, primary call-to-actions, stark outlines, and foundational navigational icons. Avoid pure digital `#000000` to maintain natural optical softness against photography.
- **Secondary (`#A37C44`):** Warm burnished camel. Used sparingly for curated badges, highlight moments, limited edition tags, and luxury material indicators.
- **Tertiary (`#768275`):** Muted botanical sage. Deployed for sustainability tags, textile certifications, and delicate status updates.
- **Neutral Canvas (`#FBFBF9`):** Warm alabaster off-white providing museum-wall grounding, eliminating glare while remaining crisp.
- **Surface Elevation (`#FFFFFF`):** Pure white reserved for modular floating drawers, zoom viewports, and modal overlays.
- **Structural Borders (`#E5E5E2`):** Subtle hairline delineation to create grid architectural integrity without heavy visual noise.

## Typography

The typography system pairs high-contrast editorial serifs with geometric, humanistic sans-serifs:

- **Editorial Headings (`Playfair Display`):** Delivers literary gravitas and boutique fashion house authority. Used for collection names, seasonal campaign titles, and editorial vignettes. Rendered in regular weights with subtle negative tracking at large scales.
- **Operational UI & Commerce Layer (`Plus Jakarta Sans`):** Provides razor-sharp legibility across dense product grids, checkout systems, dimension charts, and interactive sizing modules. 
- **Uppercase Labels:** Sizing indicators, category headers, status badges, and price outputs leverage `label-md` and `label-sm` with expanded tracking (`0.08em` to `0.12em`) to mirror archival luxury packaging.

## Layout & Spacing

The layout philosophy mirrors printed fashion journals with an architectural 12-column fluid grid system across desktop, transitioning to 8 columns on tablet, and 4 columns on mobile.

- **Desktop (1024px+):** Outer canvas margins set to `margin` (3rem) with `gutter` (1.5rem). Product catalog grids standardly occupy 3 or 4 columns per card, expanding to 6 columns for spotlight campaign modules.
- **Tablet (768px - 1023px):** Margins reduce to `1.5rem`, displaying 2 columns with fluid reflow.
- **Mobile (<768px):** Margins compress to `margin-mobile` (1.25rem) with tight gutters (`0.75rem`) to maximize visual presence of product imagery. Collections display in 1-up or offset 2-up rhythms.
- **Editorial Vertical Rhythm:** Sections utilize generous vertical margins (`space-2xl`) to isolate visual narratives and prevent sensory overload.

## Elevation & Depth

This design system avoids heavy drop shadows, skeuomorphism, and intense floating layers in favor of crisp architectural delineation:

- **Border-Driven Depth:** Depth is achieved via `1px` structural hairline rules in `#E5E5E2` on `#FBFBF9` grounds.
- **Tonal Layering:** Active states and hovering elements elevate not by casting shadows, but through subtle surface transitions from `#FBFBF9` to `#FFFFFF`.
- **Flyouts & Drawers:** Cart trays, filter sidebars, and mega-menus utilize a backdrop veil of `#111111` at 25% opacity with an instant or hairline-bordered container in `#FFFFFF`. A singular ultra-ambient shadow (`0 20px 40px -15px rgba(17, 17, 17, 0.05)`) may be used only for detached floating filter pills or search overlays.

## Shapes

The design system enforces modern geometric restraint:

- **Base Radius (0.25rem / 4px):** Applied to form fields, interactive buttons, quick-buy size modules, and product image viewports. This subtle micro-softening prevents visual harshness while retaining structured tailoring.
- **Pill Exceptions:** Pure circular shapes are reserved strictly for circular color swatch dots (20px) and close/dismiss icon buttons. Functional buttons and chips must maintain micro-corner discipline (`0.25rem`) and never expand into fully rounded bubbly pills.

## Components

### Buttons
- **Primary:** Background `#111111`, text `#FFFFFF`, 1px border `#111111`. Hover shifts background to `#2A2A2A`. Height: 48px desktop / 44px mobile. Typography: `label-md` uppercase.
- **Secondary / Outline:** Background transparent, text `#111111`, 1px border `#111111`. Hover shifts background to `#111111` with text `#FFFFFF`.
- **Text Link:** Underlined `#111111` rule placed 4px below text with a 1px stroke that animates width from left to right on hover.

### Product Cards
- **Aspect Ratio:** Strictly locked to `3:4` or `4:5` vertical aspect ratios with subtle container backgrounds of `#F4F4F2`.
- **Badge Overlays:** Positioned top-left, inset 12px. Minimalist, uppercase micro-typography (`label-sm`), `#FFFFFF` background with `1px` border `#E5E5E2` or solid `#A37C44` for limited drops.
- **Swatches:** Inset circular discs (16px diameter) spaced 6px apart. Active selection denoted by an outer concentric 1px ring with 2px padding.
- **Quick-Add Sizing Drawer:** Reveals on hover on desktop; persistent swipe drawer on mobile. Micro-radius tiles (`0.25rem`) with available sizing options (`XS`, `S`, `M`, `L`, `XL`), featuring strike-through styling for sold-out inventory.

### Form Inputs & Text Fields
- Flat `#FFFFFF` or transparent canvas with a continuous bottom border or full `1px` stroke in `#E5E5E2`.
- Focus shifts border to `#111111` without outward glows or rings. Typography: `body-md` in `#111111`, placeholder in `#8A8A85`.

### Chips & Filters
- Compact boxes with `1px` border `#E5E5E2`, background transparent, text `#111111`. 
- Active state: Background `#111111`, text `#FFFFFF`, border `#111111`.

### Checkboxes & Radio Buttons
- Square (checkbox) or circle (radio) with 1px border `#111111`, interior `#FFFFFF`. Selected state renders a sharp, centered geometric fill in `#111111` without rounded bulbous handles.