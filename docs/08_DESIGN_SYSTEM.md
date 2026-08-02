# Laser Grid Design System

**Version:** 1.0.0  
**Status:** Official Specification  
**Visual Direction:** Concept B – "Living Puzzle" / Lumina Geometrica  

---

## 1. Purpose

This document serves as the single source of truth for all visual design, layout rules, component standards, and user interface paradigms across the **Laser Grid** mobile application. 

It unifies the project's engineering design philosophy (modularity, clean architecture, performance, data-driven levels) with the approved **Concept B ("Living Puzzle" / Lumina Geometrica)** visual language. It provides clear, actionable specifications for developers, designers, and AI coding agents to ensure visual consistency, aesthetic excellence, and architectural integrity.

---

## 2. Design Philosophy

Laser Grid's design philosophy is rooted in **Cognitive Clarity** and **Sophisticated Precision**:

1. **Focused Calm**: Strip away unnecessary skeuomorphism, busy UI controls, and distracting visual clutter. The player should experience a focused, meditative state.
2. **Light as the Primary Hero**: Dark, matte slate surfaces serve as a quiet backdrop. Light emission (laser beams, glowing mirror surfaces, target rings) provides contrast, excitement, and visual hierarchy.
3. **Strict Separation of Engine and Presentation**: Visual beauty must never compromise code health. Game logic operates inside `src/engine/` using pure data models, while UI components in `src/components/` translate engine states into visual representations.
4. **Architectural Order**: Every element is anchored to a mathematical grid system. Radii, spacing, font sizes, and line weights follow strict geometric proportions.

---

## 3. Design Inspiration

The visual language draws inspiration from:
- **Architectural Wireframes & Blueprint Diagrams**: Precision line weights, 1px grid guides, and mathematical grids.
- **High-End Art Galleries & Museum Exhibits**: Deep dark canvases, generous negative space, and spotlight illumination.
- **Precision Instrumentation**: Tactical visual cues, sleek vector paths, and glowing energetic feedback loops.

---

## 4. Official Visual Direction

The officially adopted visual direction for Laser Grid is **Concept B: "Living Puzzle"** (also designated *Lumina Geometrica* in component design specifications).

### Key Characteristics:
- **Canvas:** Matte Slate (`#101415` / `#0F172A`).
- **Active Light Accent:** Crisp Teal (`#44E2CD` / `#2DD4BF`).
- **Interactive Highlight:** Soft Refined Gold (`#E2C62D` / `#FDE047`).
- **Success / Target Hit:** Glowing Emerald (`#00E676` / `#10B981`).
- **Style:** Flat vector primitives rendered with React Native Skia, elevated through multi-layered glow strokes and subtle glassmorphic backdrop filters.

---

## 5. Brand Personality

| Attribute | Expression |
| :--- | :--- |
| **Intellectual & Elegant** | Clean typography, subtle uppercase tracking, no childish cartoons or noisy confetti. |
| **Focused & Serene** | Dark theme, low ambient noise, smooth transitions, instant feedback without pressure. |
| **Precise & Vector-Native** | Sharp geometric lines, exact 45°/90° angles, proportional cell scaling. |

---

## 6. Color Palette

The palette operates under a **"Dark Room"** philosophy: the environment is a dark container, and UI elements emit light.

### Color Tokens

| Token Name | Hex Code | Purpose & Usage |
| :--- | :--- | :--- |
| **Background / Canvas** | `#101415` (`#0F172A`) | Deep matte slate background. Provides contrast for laser glow. |
| **Surface Container** | `#1D2022` / `#191C1E` | Card backgrounds, popup containers, and modal backdrops. |
| **Primary Text / On-Surface** | `#E0E3E5` / `#FFFFFF` | Crisp readable headers, primary title text, active labels. |
| **Secondary Text / Muted** | `#C6C6CD` / `#94A3B8` | Body descriptions, subtitle text, disabled state labels. |
| **Grid Lines** | `#333344` / `#1E293B` | Structural grid cell borders (1px stroke). |
| **Teal Accent (Secondary)** | `#44E2CD` / `#2DD4BF` | Active laser beam glow, highlighted interactive controls. |
| **Gold Highlight (Tertiary)** | `#E2C62D` / `#FDE047` | Special items, level indicators, level titles. |
| **Success Emerald** | `#00E676` / `#10B981` | Activated target rings, level completion overlays. |
| **Mirror Surface** | `#00E5FF` | Primary reflective line for rotatable mirrors. |
| **Laser Core** | `#FFFFFF` | Concentrated white inner stroke for all laser beams. |

---

## 7. Typography

Laser Grid uses **Hanken Grotesk** (or system fallback sans-serif e.g. Inter / System font) with strict tracking (letter-spacing) rules to evoke a modern, editorial aesthetic.

### Typographic Hierarchy

| Role | Font Family | Size | Weight | Tracking | Case |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Large** | Hanken Grotesk | 48px | 300 (Light) | +0.05em (2.4px) | Mixed / Title |
| **Headline Medium** | Hanken Grotesk | 24px (20px mobile) | 400 (Regular) | +0.1em (2.4px) | UPPERCASE |
| **Body Base** | Hanken Grotesk | 16px | 400 (Regular) | +0.02em (0.32px) | Sentence |
| **Label Caps** | Hanken Grotesk | 12px | 600 (SemiBold) | +0.2em (2.4px) | UPPERCASE |

---

## 8. Layout & Spacing

Layouts adhere to an **8px grid rhythm** with generous safe margins around interactive areas.

- **Baseline Step:** 8px (`8px`, `16px`, `24px`, `32px`, `48px`).
- **Safe Area Insets:** Minimum 32px padding from screen edges on mobile devices.
- **Stack Gap:** 16px default spacing between stacked menu buttons.
- **Section Margin:** 32px to 48px vertical separation between major layout groups.

---

## 9. Elevation & Depth

Laser Grid avoids heavy drop shadows, relying on **Tonal Layers** and **Light Emission**:

1. **Base Layer (Canvas):** Deep slate `#101415`.
2. **Grid Layer:** Ultra-thin low-contrast lines (`#333344` at 1px).
3. **Interactive Layer:** Active components exhibit an inner glow (multi-layer Skia stroke width or opacity bloom).
4. **Overlay / Glassmorphism:** Modals use semi-transparent backdrop fill (`rgba(0, 0, 0, 0.8)`) to maintain visual context of the puzzle behind the menu.

---

## 10. Shapes & Geometry

- **Minimal Corner Radii:** Buttons and cards use subtle 4px to 8px rounding (`0.25rem` / `0.5rem`) to maintain precision instrument aesthetics.
- **Primary Geometries:** Squares, equilateral triangles, concentric circles, and strict 45°/90° diagonal lines.
- **Grid Cell Symmetry:** All grid cells are strict $1:1$ squares.

---

## 11. Grid System

The puzzle board automatically calculates its maximum square dimension based on container width and height:

```ts
const availableWidth = containerWidth - boardPadding * 2;
const availableHeight = containerHeight - boardPadding * 2;
const boardSize = Math.min(availableWidth, availableHeight);
const cellSize = boardSize / gridSize;
```

- **Grid Lines:** Drawn using Skia `Line` primitives with 1px stroke thickness.
- **Outer Border:** 2px stroke width matching grid line color.

---

## 12. Laser Design

Laser beams are rendered using a **3-tier layered Skia stroke pipeline** to produce a vibrant neon glow without bitmap textures:

1. **Layer 1 (Outer Glow):** `strokeWidth = cellSize * 0.12`, `color = #FF0055` (or Teal `#44E2CD`), `opacity = 0.4`.
2. **Layer 2 (Medium Bloom):** `strokeWidth = cellSize * 0.06`, `color = #FF0055` (or Teal `#44E2CD`), `opacity = 0.8`.
3. **Layer 3 (Concentrated Core):** `strokeWidth = cellSize * 0.04`, `color = #FFFFFF`, `opacity = 1.0`.

---

## 13. Mirror Design

Mirrors are rendered as diagonal reflective bars inside grid cells:

- **Orientation Angles:** `0°` / `180°` (`/` diagonal) and `90°` / `270°` (`\` diagonal).
- **Pivot:** Cell center `(centerX, centerY)`.
- **Rendering:** Layered Skia `Line` with rounded stroke caps.
- **Color:** Glowing cyan/blue (`#00E5FF`) with dark backing contrast line.
- **Interactive Pivot:** Wrapped in Skia `<Group origin={{ x: cx, y: cy }} transform={[{ rotate: angle }]}>`.

---

## 14. Target Design

Targets represent energy receivers with two distinct visual states:

- **Inactive State:** Dim slate circles (`#334E68` outer ring, `#243B53` inner ring, `#627D98` core).
- **Active State:** Glowing emerald circles (`#00E676` outer ring, `#B9F6CA` inner ring, `#FFFFFF` core) with an ambient glowing outer aura (`r * 1.3`, `opacity = 0.3`).

---

## 14.1. Wall Design (Functional First Version)

Walls represent non-interactive laser blockers that absorb incoming laser rays:

- **Visual Style:** Solid dark matte container (`#18222D` fill) with precision outer border (`#334E68` 1.5px stroke) and subtle inner geometric crosshatch lines (`rgba(255, 255, 255, 0.15)`).
- **Interactivity:** Fully non-interactive; does not respond to touch gestures.
- **Note:** The current Wall visual is a functional first version and will be refined alongside other puzzle objects during Milestone 14's visual overhaul.

---

## 15. Buttons

Buttons follow the **Ghost Button** and **Solid Action** paradigms:

- **Primary Button:** Solid Teal/Cyan (`#00E5FF` or `#44E2CD`) fill, black text (`#000000`), bold caps.
- **Secondary / Ghost Button:** Transparent background, 1px border (`#00E5FF` or `#334E68`), cyan/white text.
- **Disabled Button:** Dark slate fill (`#1E293B`), muted grey text (`#64748B`), 40% opacity.

---

## 16. Icons

Icons should be simple, high-contrast, stroke-based vector graphics matching line weights of typography (1.5px to 2px strokes). Avoid detailed filled icons.

---

## 17. HUD

- **Header Bar:** Displays current level title (`Level 1`, `Level 2`) in uppercase tracking at top center.
- **Minimalist Footprint:** No permanent HUD clutter during gameplay.

---

## 18. Navigation

App navigation uses **React Navigation Native Stack**:
- `App` $\to$ `MainMenuScreen` $\to$ `GameScreen` (`LevelManager`) $\to$ `GameBoard`.
- Stack transitions use smooth fade or seamless slide animations without intrusive UI frames.

---

## 19. Overlays

Level completion overlays use absolute positioning over the board:
- **Backdrop:** Semi-transparent dark overlay (`rgba(0, 0, 0, 0.8)`).
- **Title:** `✓ LEVEL COMPLETE` or `CONGRATULATIONS` in bright green (`#00E676`).
- **Controls:** Centered `NEXT LEVEL` or `MAIN MENU` primary buttons.

---

## 20. Motion Design

- **State Transitions:** Immediate, responsive state updates on user tap.
- **UI Thread Animations:** All future animations (e.g. mirror rotation transitions) will use React Native Reanimated running on the native UI thread (60 FPS target).

---

## 21. Sound Philosophy (Future)

- **Audio Feedback:** Minimalist acoustic clicks for mirror rotation.
- **Laser Harmonies:** Subtle hum for continuous active laser path.
- **Completion Chime:** Soft resonant harmonic chord when all targets light up.

---

## 22. Accessibility

- **Contrast Ratios:** All text elements exceed WCAG AA standards (minimum 4.5:1 contrast against dark background).
- **Touch Targets:** Minimum touch cell size of $44 \times 44$ dp.
- **Visual State Redundancy:** Activated targets use both color shift (slate to green) and a glowing outer aura to assist colorblind players.

---

## 23. Component Guidelines

- **Stateless Rendering:** Sub-components in `src/components/game/objects/` receive props (`row`, `col`, `cellSize`, `rotation`, `active`) and remain pure rendering components.
- **Memoization:** Wrap Skia object sub-components in `React.memo` where appropriate to avoid redundant draw calls.

---

## 24. Responsive Design Rules

- The `GameBoard` must scale proportionally on all screen sizes (compact smartphones, foldables, tablets).
- Layout calculations must use `onLayout` container measurements rather than static pixel assumptions.
- Grid line thickness, beam widths, and mirror strokes scale relative to `cellSize`.

---

## 25. AI Implementation Rules

1. **Never hardcode object coordinates or levels** inside component files.
2. **Never place game reflection physics inside UI or Skia components**—all physics belong in `src/engine/`.
3. **Always run TypeScript (`npx tsc --noEmit`) and ESLint (`npm run lint`)** before declaring task completion.
4. **Preserve modularity:** Keep screen components focused on navigation, `LevelManager` focused on progression, and `GameBoard` focused on board rendering.

---

## 26. Design References

- **Concept B Main Menu Specification:** `design/concepts/main-menu/concept-b-main-menu.md`
- **Concept B Gameplay Specification:** `design/concepts/gameplay/concept-b-gameplay.md`
- **Technical Architecture:** `docs/04_TECH_ARCHITECTURE.md`
- **Project Progress:** `docs/06_PROJECT_PROGRESS.md`

---

## 27. Revision History

| Version | Date | Author | Description |
| :--- | :--- | :--- | :--- |
| **1.0.0** | 2026-07-26 | Antigravity AI & Engineering Team | Initial release of official Laser Grid design system combining Concept B ("Living Puzzle") and project architecture. |