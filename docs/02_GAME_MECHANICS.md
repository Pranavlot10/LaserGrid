# Game Mechanics

## Current Mechanics

### Laser Source

Properties

- Direction
- Color

Behavior

- Emits a laser.
- Acts as the starting point of the laser path.

---

### Mirror

Properties

- Rotation
- Rotatable

Behavior

- Reflects the laser.
- Rotates 90° on tap.
- Supports 4 orientations:
  - 0°
  - 90°
  - 180°
  - 270°

---

## Upcoming Mechanics

### Target

Properties

- Activated
- Required Color

Behavior

- Lights up when hit by the correct laser.

---

### Wall

Behavior

- Blocks the laser.

---

### Splitter

Behavior

- Splits one laser into two beams.

---

### Portal

Behavior

- Teleports the laser to another portal.

---

## Laser Rules

- Travels in straight lines.
- Reflects from mirrors.
- Stops at board boundaries.
- Stops at walls. (Upcoming)
- Splits through splitters. (Upcoming)
- Teleports through portals. (Upcoming)
- Changes color through filters. (Future)

---

## Current Gameplay Flow

Laser Source
    ↓
Laser Engine
    ↓
Reflection Logic
    ↓
Beam Segments
    ↓
Laser Renderer