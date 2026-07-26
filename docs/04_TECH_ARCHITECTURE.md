# Technical Architecture

Rendering

- React Native Skia

Animation

- React Native Reanimated

Storage

- MMKV

Input

- Gesture Handler

Navigation

- React Navigation

---

Folder Responsibilities

engine/

Rendering

Input

Animation

Game Systems

Utilities

---

game/

Levels

Mechanics

Objects

Worlds

---

screens/

Menus

Gameplay

Settings

---

components/

Reusable UI Components

---

Design Rule

Game logic must never exist inside UI components.

UI should only display state.

The engine controls gameplay.