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
- Object Rendering (Source, Mirror, Target)
- UI Components (Button, Overlays)

screens/

- Main Menu (`MainMenuScreen.tsx`)
- Gameplay (`GameScreen.tsx`)
- About (`AboutScreen.tsx`)
- Settings (Future)

---

## Data & Navigation Flow

App
    ↓
Main Menu
    ↓
GameScreen
    ↓
LevelManager
    ↓
GameBoard
    ↓
LaserEngine
    ↓
Beam Segments & Completion State
    ↓
Laser & Object Renderer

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