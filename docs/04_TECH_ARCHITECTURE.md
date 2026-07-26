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

- React Navigation

---

## Folder Responsibilities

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
- UI Components

screens/

- Gameplay
- Menus
- Settings

---

## Data Flow

Level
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

- Game logic must never exist inside UI components.
- Rendering components should never calculate gameplay.
- Engine calculates game state.
- UI only renders engine output.
- Levels are data-driven.
- Object positions are never hardcoded.
- Level progression is owned by LevelManager.