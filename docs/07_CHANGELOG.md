# Changelog

All notable changes to the Laser Grid project will be documented in this file.

The format follows a simple version-based structure.

---

# v0.7.0

## Added

- Wall / Laser Blocker puzzle object (`WallObject` type & `Wall.tsx` Skia renderer)
- Level 4 introducing the Wall blocker mechanic
- Level 5 featuring a multi-mirror puzzle with a Wall blocker

## Changed

- Extended `GameObjectType` and `GameObject` union type in `src/types/level.ts` to include `'wall'`.
- Updated `LaserEngine` cell step traversal to calculate wall collisions and terminate ray propagation at wall cells.
- Expanded campaign level registry (`src/levels/index.ts`) from 3 to 5 levels.

## Technical

- Wall collisions are calculated exclusively within `LaserEngine`.
- `Wall.tsx` is presentation-only with zero physics or tap handlers.
- Level 5 puzzle layout was validated against actual `LaserEngine` and `Reflection` rules across all 8 mirror rotation state permutations.
- Existing MMKV progress storage (`GameProgressStorage.ts`) and Level Archive (`LevelSelectScreen.tsx`) automatically support the expanded level campaign without architectural changes.

---

# v0.6.0

## Added

- Level Select / Level Archive screen (`src/screens/LevelSelectScreen.tsx`)
- Persistent local game progress using MMKV (`src/storage/GameProgressStorage.ts`)
- Level unlock system (Level 1 → Level 2 → Level 3)
- Replay support for unlocked and completed levels
- Resume gameplay from highest unlocked level when pressing PLAY MISSION

## Changed

- `LevelManager` updated to support starting from an explicitly selected level ID.
- Navigation stack updated to support LevelSelect → Game with optional level parameters.

## Fixed

- Level completion persistence previously depended on pressing NEXT LEVEL.
- Progress is now saved immediately when a puzzle becomes completed.
- Returning directly to Main Menu after solving a level correctly preserves completion and unlocks the next level.

## Performance

- Removed hundreds of dynamically generated SVG background dots from screen layouts.
- Replaced them with a lightweight 113-byte repeating PNG dot-grid asset (`src/assets/backgrounds/dot-grid.png`).
- Preserved visual design while eliminating navigation transition lag across all screens.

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