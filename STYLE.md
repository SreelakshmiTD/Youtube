# STYLE.md — Visual & Motion Style Guide

The single source of truth for every video on this channel. Reference this
before building any animation. When something isn't specified here, default to
_more restraint, not less_.

**Channel:** Data engineering interview prep — faceless, short-form.
**Format:** Vertical **1080 × 1920** (9:16), 30 fps.
**North star:** ByteByteGo-level clarity. One idea per screen. If a frame makes
the viewer pause to decode it, it's too busy.

---

## 1. Canvas

| Property    | Value                                              |
| ----------- | -------------------------------------------------- |
| Resolution  | 1080 × 1920 (portrait)                             |
| Frame rate  | 30 fps                                              |
| Background  | Clean white `#FFFFFF` — no gradients, no textures  |
| Safe margins| Keep meaningful content ≥ 96px from every edge      |

---

## 2. Color

Flat fills only. **No gradients. No drop shadows. No glows.** Depth comes from
layout and whitespace, never from lighting effects.

| Token         | Hex        | Role                                             |
| ------------- | ---------- | ------------------------------------------------ |
| `primary`     | `#4A63C7`  | Primary / neutral element — blue                 |
| `active`      | `#FFA23C`  | Active / highlight / pointer — orange            |
| `success`     | `#3FCF8E`  | Success / complete / final result — green        |
| `text`        | `#1A1A22`  | Primary text                                     |
| `muted`       | `#C7CBD9`  | Muted / inactive elements, index labels, dividers|
| `background`  | `#FFFFFF`  | Canvas                                           |

**Semantic rules**
- A shape's color states its status. Blue = normal/untouched. Orange = the thing
  currently being acted on. Green = done/final.
- Never use orange or green decoratively — they always _mean_ something.
- Text is `#1A1A22`, never pure black. Secondary/index text is `muted` gray.

---

## 3. Typography

| Use                    | Family                                  | Notes                        |
| ---------------------- | --------------------------------------- | ---------------------------- |
| Labels, titles, UI     | **Inter** (fallback: system sans-serif) | Weights 400 / 600 / 700      |
| Code / values on screen| **JetBrains Mono** (fallback: Fira Code) | Monospace only for code      |

- Use `@remotion/google-fonts` to load Inter and JetBrains Mono (see
  `src/styles/fonts.ts`). Never rely on an un-loaded webfont in a render.
- Establish a clear hierarchy: one dominant title per screen, everything else
  visibly subordinate. Don't mix more than two type sizes in a single element
  group.
- Generous line-height. Let labels breathe.

---

## 4. Layout & whitespace

- **One concept per screen.** If two ideas need to coexist, sequence them in
  time instead of cramming them in space.
- Generous whitespace is a feature, not wasted space. When in doubt, remove an
  element or add margin.
- Center the focal element; give it room. Avoid dense corners.
- Align to an implicit grid. Equal gaps read as intentional; ragged gaps read as
  sloppy.

---

## 5. Motion

Motion should feel **calm and confident**, never playful or springy.

| Property        | Rule                                                            |
| --------------- | -------------------------------------------------------------- |
| Easing          | **ease-in-out only.** No bounce, no elastic, no overshoot.     |
| Duration        | 300–500 ms per transition (≈ 9–15 frames at 30 fps)            |
| Timing          | Animations are cued to the **narration**, never arbitrary.     |
| Simultaneity    | Prefer one clear motion at a time; stagger rather than pile up. |

- Use the shared `EASE` cubic-bezier and `TIMING` constants from
  `src/styles/theme.ts` so every video moves the same way.
- No filler transitions between beats (no swipes, spins, or "whoosh" moves). A
  simple fade or a purposeful position change is enough.
- Entrances/exits: fade + small translate. Keep travel distances short.

---

## 6. Recurring visual patterns

These are the channel's building blocks. Reuse them so every video feels like
the same channel.

### Arrays / lists
- Horizontal row of equal-size boxes.
- Each box: flat fill, subtle border, value centered inside.
- **Index labels sit below each box in `muted` gray**, smaller than the value.
- Default box fill blue (`primary`); highlight the active box orange (`active`);
  a settled/sorted box turns green (`success`).

### Pointers
- A labeled **triangle/arrow above the active box**, colored `active` (orange).
- Label text (e.g. `i`, `left`, `pivot`) directly above or beside the pointer.
- Pointer moves with ease-in-out between boxes; never teleports.

### Intervals / ranges
- Horizontal **number-line segments**.
- `primary` (blue) = untouched interval.
- `active` (orange) = interval currently being merged/compared.
- `success` (green) = final/merged result.
- Keep the number line thin and unobtrusive; the segments carry the meaning.

---

## 7. Tone

- No emoji. Anywhere.
- No filler transitions, no decorative motion, no stock flourishes.
- Confident, clean, technical. The visuals should feel like a senior engineer
  explaining calmly at a whiteboard — precise and unhurried.

---

## 8. Where this lives in code

| Concern                | File                          |
| ---------------------- | ----------------------------- |
| Colors, easing, timing | `src/styles/theme.ts`         |
| Font loading           | `src/styles/fonts.ts`         |
| Compositions registry  | `src/Root.tsx`                |

Import tokens from `theme.ts` — **do not hard-code hex values or easing curves**
in individual videos. If a value isn't in the theme, add it there first, then
update this document to match.
