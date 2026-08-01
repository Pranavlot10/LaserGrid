# Changelog

All notable changes to the Laser Grid project will be documented in this file.

The format follows a simple version-based structure.

---

# v0.5.0

## Added

- Main Menu screen (`src/screens/MainMenuScreen.tsx`)
- About screen (`src/screens/AboutScreen.tsx`)
- Game screen (`src/screens/GameScreen.tsx`)
- App Navigation stack (`src/navigation/AppNavigator.tsx`)
- Reusable UI Button component (`src/components/ui/Button.tsx`)
- Return to Main Menu workflow on final level completion

## Improved

- Established React Navigation screen flow (App -> Main Menu -> LevelManager -> GameBoard).
- Decoupled screen layout from game engine & level progression logic.

---

# v0.4.0

## Added

- Level Manager system
- Multi-level progression
- Level index (`src/levels/index.ts`)
- Level 2
- Level 3
- Next Level workflow
- Final completion screen
- Automatic level state reset when changing levels

## Improved

- GameBoard is now fully level-agnostic.
- Level progression is managed by a dedicated `LevelManager`.
- Better separation between gameplay flow and rendering.

---

# v0.3.0

## Added

- Target object
- Target activation detection
- Level completion detection
- Level completion overlay

## Improved

- LaserEngine now exposes `levelCompleted`.
- Target rendering now supports active and inactive states.

---

# v0.2.0

## Added

- Reflection engine
- Laser engine
- JSON-driven level system
- Strongly typed level model
- Data-driven rendering

## Improved

- Removed hardcoded object positions.
- GameBoard now consumes level data.

---

# v0.1.0

## Added

- Responsive game board
- Mirror rendering
- Mirror interaction
- Laser source
- Straight laser beam

## Improved

- Initial project structure
- React Native Skia rendering pipeline