# 5 Video Ideas — 2-Minute Shorts

Each idea is scoped to be **fully produced with Claude**: Claude writes the
narration script, the caption beats, and the Remotion `.tsx` composition using
the primitives already in this repo (`ArrayRow`, `Pointer`, `IntervalLine`,
`NumberAxis`, `Caption`, `Stage`). No filming, no voice actor, no stock
footage — same faceless whiteboard style as `NonOverlappingIntervals`.

Runtime target: **3600 frames @ 30fps** (title ~90f + main scene ~3510f),
following the `TitleScene` / `MainScene` split already established.

---

## 1. The Sliding Window Pattern — One Shape, Five Problems

**Hook:** "You've solved three sliding-window problems and still can't spot the
fourth. Here's why — they're all the same picture."

**Why unique:** Most DSA channels solve one problem per video. This one holds
the pattern still and swaps the *problem statement* underneath it, so the
viewer sees the invariant instead of memorizing five solutions.

**Visual build:** `ArrayRow` + two `Pointer`s (`left`, `right`). Same array
stays on screen; only the `Caption` above and a small rule (`sum ≤ k`,
`unique chars`, `contains all of t`) change every ~20s. Right pointer always
expands (blue → orange), left pointer contracts and turns green when the
window is valid.

**Beat sheet (4 rules × ~2s each pass):**
1. Max subarray sum ≤ k → expand until sum > k, then shrink.
2. Longest substring without repeating characters → expand until a dup, shrink
   past it.
3. Minimum window containing all of `t` → expand until valid, shrink while
   still valid.
4. Closing caption: "Same two pointers. Same shrink rule. Different question."

---

## 2. Watermarks: How Stream Processors Know When to Stop Waiting

**Hook:** "Your pipeline groups events by the minute they happened — but a
phone can be offline for ten minutes. When do you close the window?"

**Why unique:** Event-time vs. processing-time is one of the most-asked
streaming/DE system-design questions and almost nobody animates it — most
explainers are text-heavy slides. This reuses `IntervalLine` + `NumberAxis`
exactly like `NonOverlappingIntervals`, just relabeled as time, not intervals.

**Visual build:** `NumberAxis` = wall-clock time. Events are dots that land
*behind* the axis (arrive late) at varying offsets. A `Pointer` labeled
`watermark` sweeps rightward, always trailing the latest event minus an
allowed-lateness buffer. Dots left of the watermark turn `success` (counted);
a dot that arrives after the watermark has passed turns `muted` (dropped) —
the visual gut-punch of the video.

**Caption beats:** "Events arrive out of order" → "Watermark = latest
timestamp seen, minus slack" → "Window closes when the watermark crosses it"
→ "Late data after that: silently dropped."

---

## 3. Consistent Hashing — Why Adding One Server Doesn't Reshuffle Everything

**Hook:** "Add a fourth server to a naive `hash % n` setup and 75% of your
keys move. Here's the trick that moves 25% instead."

**Why unique:** Classic system-design/DE interview topic, but almost every
YouTube treatment is a static diagram with a narrator talking over it. A
*moving* ring where you watch keys re-route in real time is rare and highly
shareable.

**Visual build:** New lightweight component (same design tokens, no new
palette): a circular `NumberAxis` (domain 0–360°) standing in for the hash
ring. Server nodes are `primary` dots pinned at fixed angles; keys are small
labeled dots that animate clockwise to their nearest node. Adding a node
(`active` pulse) only re-routes the handful of keys between it and the
previous node — everything else stays put (stays `success`, doesn't move).

**Caption beats:** "`hash % n` moves almost every key" → "Consistent hashing:
place servers *and* keys on a ring" → "A key belongs to the next server
clockwise" → "Add a server → only its neighbors' keys move."

---

## 4. The Two-Pointer Trap: When Sorted-Array Tricks Meet a Live Stream

**Hook:** "Two pointers solve this in O(n) on a sorted array. Ask what
happens when the array is a Kafka topic, and most candidates freeze."

**Why unique:** An "interview red flag" format instead of a "how to solve"
format — contrasts the textbook technique against the follow-up question
interviewers actually ask, which is rarely covered because it requires
showing *both* the static and streaming case in one short.

**Visual build:** Left half of the timeline: standard `ArrayRow` + two
`Pointer`s closing in from both ends (the familiar, satisfying pattern).
Caption: "Works — because you can see the whole array." Hard cut/color shift:
same row, but boxes appear one at a time from the right edge (`active`,
appended), right pointer has nothing fixed to start from. Caption: "No end to
point at. The technique doesn't apply — you need a running structure
instead" (teases heap/deque as the follow-up, without solving it — a natural
hook for a part 2).

---

## 5. Idempotent Writes: The Row That Never Doubles

**Hook:** "Your job retries after a timeout. The write actually succeeded the
first time. Now the row is in the table twice."

**Why unique:** Exactly-once vs. at-least-once delivery is asked constantly in
DE interviews but is normally explained in text/bullet form. Rendering it as
the channel's own `ArrayRow` primitive — literally watching a table grow a
duplicate — makes an abstract guarantee visible in one motion.

**Visual build:** Two `ArrayRow`s stacked, same input events feeding both via
a shared `Pointer` sweeping over an `IntervalLine` of "attempt 1 (times out,
but lands) / attempt 2 (retry)". Top row (`no idempotency key`) appends a
second box on the retry — `active` flash, row visibly grows to 4 from 3.
Bottom row (`idempotency key`) checks the key, retry is a no-op — box flashes
`active` then settles back to `success` without growing.

**Caption beats:** "Retry after a timeout you didn't confirm" → "No key:
duplicate row" → "With a key: the write recognizes itself" → "Exactly-once
isn't magic — it's a lookup."

---

### Production notes (all five)
- Reuse `COLORS`/`EASE`/`TIMING` from `src/styles/theme.ts` — no new hex
  values or easing curves per `STYLE.md`.
- Only #3 needs a new primitive (the circular axis); it should live in
  `src/components/` as `RingAxis.tsx` so it's reusable for future
  system-design shorts (rendezvous hashing, gossip protocols, etc).
- Narration scripts run ~130–150 wpm, caption-cued to match `Caption` fade
  timing already used in `NonOverlappingIntervals`.
