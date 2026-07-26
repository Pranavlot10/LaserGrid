---
name: Lumina Geometrica
colors:
  surface: '#101415'
  surface-dim: '#101415'
  surface-bright: '#363a3b'
  surface-container-lowest: '#0b0f10'
  surface-container-low: '#191c1e'
  surface-container: '#1d2022'
  surface-container-high: '#272a2c'
  surface-container-highest: '#323537'
  on-surface: '#e0e3e5'
  on-surface-variant: '#c6c6cd'
  inverse-surface: '#e0e3e5'
  inverse-on-surface: '#2d3133'
  outline: '#909097'
  outline-variant: '#45464d'
  surface-tint: '#bec6e0'
  primary: '#bec6e0'
  on-primary: '#283044'
  primary-container: '#0f172a'
  on-primary-container: '#798098'
  inverse-primary: '#565e74'
  secondary: '#44e2cd'
  on-secondary: '#003731'
  secondary-container: '#03c6b2'
  on-secondary-container: '#004d44'
  tertiary: '#e2c62d'
  on-tertiary: '#393000'
  tertiary-container: '#c5ab02'
  on-tertiary-container: '#4a3f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#62fae3'
  secondary-fixed-dim: '#3cddc7'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005047'
  tertiary-fixed: '#ffe24c'
  tertiary-fixed-dim: '#e2c62d'
  on-tertiary-fixed: '#211b00'
  on-tertiary-fixed-variant: '#524600'
  background: '#101415'
  on-background: '#e0e3e5'
  surface-variant: '#323537'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '300'
    lineHeight: '1.1'
    letterSpacing: 0.05em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: 0.1em
  headline-md-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: 0.08em
  body-base:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: 0.02em
  label-caps:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.2em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  grid-gutter: 1px
  safe-margin: 32px
  stack-gap: 16px
---

## Brand & Style
The design system is centered on the concept of "Cognitive Clarity." It targets an audience that appreciates high-end aesthetics, intellectual challenge, and meditative play. The visual language is a blend of **Sophisticated Minimalism** and **Refined Precision**, drawing inspiration from architectural diagrams and high-end gallery spaces.

The emotional response should be one of "focused calm." By stripping away extraneous ornamentation and skeuomorphism, the design system allows the mechanics of light and geometry to remain the sole focus. The style utilizes light as the primary driver of visual interest—sharp lines, subtle inner glows, and purposeful voids.

## Colors
The palette is built on a "Dark Room" philosophy, where the canvas is a deep, immersive slate and the UI interacts through light emission.

- **Background (Primary):** A deep, matte slate (#0F172A). This creates the necessary contrast for laser beams to feel luminous.
- **Laser Accent (Secondary):** A crisp, vibrant Teal (#2DD4BF). It represents the active energy in the game.
- **Interactive Gold (Tertiary):** A soft, refined gold (#FDE047) used sparingly for critical path elements or rare collectibles.
- **Neutral & UI:** Off-whites (#F8FAFC) and cool greys are used for text and structural guides to ensure legibility without competing with the lasers.
- **Success:** An elegant Emerald (#10B981) specifically reserved for target activation and level completion states.

## Typography
The design system employs **Hanken Grotesk** for its sharp, contemporary geometry and exceptional legibility. 

The typographic hierarchy relies heavily on tracking (letter spacing) and uppercase styling to evoke a premium, editorial feel. Headlines should be light in weight but spacious, creating an "airy" atmosphere even against dark backgrounds. Labels should always be in uppercase with generous tracking (0.2em) to distinguish them from gameplay instructions.

## Layout & Spacing
The layout follows a **Fixed Grid** model for the central puzzle area, surrounded by a **Fluid Container** for UI overlays. 

The game grid uses ultra-thin (1px) low-contrast lines to provide a sense of mathematical order. Outside the grid, spacing is extremely generous. Vertical stacks use a baseline 8px rhythm, but large sections are separated by 32px or 48px of whitespace to prevent the UI from feeling "crowded" or "gamey." On mobile, elements are inset significantly from the screen edges (32px) to focus the player's attention on the center of the device.

## Elevation & Depth
Depth is communicated through **Tonal Layers** and **Light Emission** rather than heavy shadows.

- **Base Layer:** The primary slate background.
- **Puzzle Layer:** Elements sit on the grid with a subtle 1px "ghost border" (#FFFFFF at 10% opacity).
- **Interactive Layer:** Active mirrors and prisms use a subtle inner glow (2px blur) of the Secondary color to suggest they are "powered."
- **Overlays:** Menus and modals use a **Glassmorphic** approach—a 20px backdrop blur with a 5% white tint to create a sense of floating above the game world without losing the visual context of the puzzle.

## Shapes
The shape language is strictly geometric. In accordance with the "Soft" setting (0.25rem), corner radii are kept minimal to maintain the "precision instrument" feel. 

- **Primary Elements:** Squares, equilateral triangles, and perfect circles.
- **Connectors:** 45-degree and 90-degree angles only.
- **Buttons:** Subtle rounding (4px) to make them touch-friendly without breaking the sharp geometric aesthetic of the grid.

## Components

### Buttons
Buttons are predominantly **Ghost Buttons**. They feature a 1px border (#F8FAFC at 30% opacity) and generous internal padding (16px top/bottom, 32px left/right). Upon interaction, they fill with a low-opacity version of the Secondary color.

### Grid Units
The puzzle grid consists of square cells. Intersections are marked by a tiny, 2px "dot" at 20% opacity. This provides a structural anchor for placing mirrors without adding visual noise.

### Prisms & Mirrors (Game Elements)
These are geometric primitives. Mirrors are rendered as thin bars; Prisms as equilateral triangles. When a laser hits these components, they should emit a "Breathing" light effect—a subtle 10% opacity pulse—to indicate they are part of a completed circuit.

### Progress Chips
Small, circular indicators used at the top of the screen to show completed levels. Active levels use the Teal secondary; inactive levels use a hollow 1px border.

### Input Fields
Used primarily for settings or naming. These are single bottom-aligned lines (1px thickness) with the label floating in small-caps above.

### Navigation / Modals
Modals should not have close "X" buttons. Instead, use a "Back" label in the `label-caps` style or tap-outside functionality to reinforce the minimalist, unobtrusive nature of the design system.