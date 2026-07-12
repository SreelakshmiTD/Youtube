/**
 * Font loading — Inter for labels/UI, JetBrains Mono for code on screen.
 *
 * Loaded via @remotion/google-fonts so renders never depend on an un-loaded
 * webfont. Import { FONTS } and spread `fontFamily` into your styles.
 */

import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

const inter = loadInter();
const mono = loadMono();

export const FONTS = {
  /** Labels, titles, UI. Fallback: system sans-serif. */
  sans: `${inter.fontFamily}, system-ui, -apple-system, sans-serif`,
  /** Code / values on screen. Fallback: Fira Code, then generic monospace. */
  mono: `${mono.fontFamily}, "Fira Code", monospace`,
} as const;

export const fontWeights = {
  regular: 400,
  semibold: 600,
  bold: 700,
} as const;
