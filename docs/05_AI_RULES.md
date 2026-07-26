# AI Development Rules

Every AI session must read this file first.

---

## General Rules

Never rewrite working code.

Never refactor unrelated files.

Implement only the requested feature.

Keep commits small.

Never introduce breaking changes.

---

## Architecture Rules

Keep game logic inside engine/.

Keep UI inside screens/ or components/.

Never hardcode levels.

Never hardcode object positions.

Everything should come from JSON.

---

## Performance Rules

Avoid unnecessary rerenders.

Memoize expensive calculations.

Keep animations on the UI thread.

Maintain 60 FPS whenever possible.

---

## Code Rules

Use TypeScript.

Use descriptive names.

Avoid duplicate code.

Keep functions focused.

Prefer composition over inheritance.

---

## Development Rules

One feature per prompt.

One milestone per PR.

Always explain assumptions.

Do not modify unrelated systems.

If requirements are unclear,

STOP

and ask questions before implementing.