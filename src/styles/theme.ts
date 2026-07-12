/**
 * Design tokens — the code counterpart to STYLE.md.
 *
 * Import from here instead of hard-coding hex values, easing curves, or timings
 * in individual videos. If you need a value that isn't here, add it here first,
 * then update STYLE.md to match.
 */

import { Easing } from "remotion";

/** Canvas — vertical short-form, 1080x1920 @ 30fps. */
export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/** Flat color palette. No gradients, no shadows. Colors carry meaning. */
export const COLORS = {
  /** Primary / neutral element — blue. */
  primary: "#4A63C7",
  /** Active / highlight / pointer — orange. */
  active: "#FFA23C",
  /** Success / complete / final result — green. */
  success: "#3FCF8E",
  /** Primary text (never pure black). */
  text: "#1A1A22",
  /** Muted / inactive elements, index labels, dividers. */
  muted: "#C7CBD9",
  /** Canvas. */
  background: "#FFFFFF",
} as const;

/**
 * Motion easing — ease-in-out only. No bounce, no elastic, no overshoot.
 * Pass to Remotion's `interpolate` via `{ easing: EASE }` or use with
 * `spring` alternatives. This is a standard CSS ease-in-out cubic-bezier.
 */
export const EASE = Easing.bezier(0.42, 0, 0.58, 1);

/**
 * Transition timings in frames (@30fps). Keep transitions in the 300–500ms
 * band and cue them to the narration, never to arbitrary durations.
 */
export const TIMING = {
  /** ~300ms — quick, crisp changes. */
  fast: 9,
  /** ~400ms — the default transition length. */
  base: 12,
  /** ~500ms — deliberate, weighty moves. */
  slow: 15,
} as const;

/** Layout constants shared across videos. */
export const LAYOUT = {
  /** Keep meaningful content at least this far from every edge. */
  safeMargin: 96,
} as const;
