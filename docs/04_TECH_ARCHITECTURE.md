# Technical Architecture

## Technologies

Rendering

- React Native Skia

Animation

- React Native Reanimated

Storage

- MMKV

Input

- React Native Gesture Handler

Navigation

- React Navigation (Native Stack)

---

## Folder Responsibilities

navigation/

- Stack Navigator (`AppNavigator.tsx`)
- Navigation Types (`types.ts`)

storage/

- Local Progress Persistence (`GameProgressStorage.ts`)

engine/

- Direction
- Reflection
- Laser Engine
- Future Game Systems

game/

- Level Manager
- Progression Logic

levels/

- Level Definitions
- Campaign Levels

types/

- Shared Interfaces
- Game Object Models

components/

- Board Rendering
- Object Rendering (Source, Mirror, Target, Wall)
- UI Components (Button, Overlays)

screens/

- Main Menu (`MainMenuScreen.tsx`)
- Level Select (`LevelSelectScreen.tsx`)
- Gameplay (`GameScreen.tsx`)
- About (`AboutScreen.tsx`)
- Settings (Future)

---

## Data & Navigation Flow

App
    ↓
Main Menu
    ↓
LevelSelect (or Play Mission)
    ↓
GameScreen
    ↓
LevelManager  ←→  GameProgressStorage  ←→  MMKV
    ↓
GameBoard
    ↓
LaserEngine
    ↓
Beam Segments & Completion State
    ↓
Laser & Object Renderer

---

## Puzzle Object Architecture

Level definitions instantiate objects via strongly typed JSON schema (`WallObject`, `MirrorObject`, `LaserSourceObject`, `TargetObject`).

```
Level Definition
      ↓
LevelManager
      ↓
GameBoard
      ↓
LaserEngine
      ↓
Beam Segments
      ↓
Skia Renderers
```

### Wall / Laser Blocker Execution Flow:

Laser ray enters wall cell
        ↓
LaserEngine detects WallObject
        ↓
Current BeamSegment terminates at wall cell
        ↓
No new outgoing ray direction generated
        ↓
Ray propagation stops

### Wall Design Rules:

- `LaserEngine` owns all wall collision calculations.
- `Wall.tsx` is presentation-only (renders a non-interactive dark matte block using React Native Skia).
- `GameBoard` dynamically renders walls from `level.objects` and ignores touch gestures on wall cells.
- Targets situated behind walls along a terminated ray path receive no beam segments and remain inactive.

---

## Persistence Architecture

GameBoard
    ↓ completion event
LevelManager
    ↓ progression orchestration
GameProgressStorage
    ↓
MMKV

### Persistence Design Rules:

- `GameProgressStorage` abstracts local persistence via MMKV, reading/writing `completedLevelIds` and `highestUnlockedLevelIndex`.
- `GameBoard` does NOT access persistence directly.
- `LaserEngine` does NOT access persistence directly.
- UI Screens do NOT directly manipulate MMKV.
- `LevelManager` owns progression orchestration and passes level completion events to `GameProgressStorage`.
- Temporary puzzle state (such as mirror rotations) is never persisted.

---

## Design Rules

- Game logic must never exist inside UI components or navigation screens.
- Rendering components should never calculate gameplay.
- Engine calculates game state.
- UI only renders engine output.
- Levels are data-driven.
- Object positions are never hardcoded.
- Level progression is owned by LevelManager.
- App navigation is managed by React Navigation Stack Navigator.