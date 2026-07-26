## Engine Rules

- Game logic belongs inside src/engine.
- Rendering components must remain stateless whenever possible.
- Never calculate laser physics inside rendering components.
- The engine should return data, not UI.
- The renderer should only draw engine output.

---

## Level Rules

- All object positions come from the level definition.
- Never hardcode game objects.
- New mechanics should extend the level model instead of bypassing it.

---

## Development Rules

One feature per prompt.

One milestone per PR.

Always explain assumptions.

Do not modify unrelated systems.

If requirements are unclear,

STOP

and ask questions before implementing.