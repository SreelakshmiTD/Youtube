const hexToRgb = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
};

/** Linear RGB interpolation between two hex colors. `t` should already be eased. */
export const mixColors = (from: string, to: string, t: number): string => {
  const a = hexToRgb(from);
  const b = hexToRgb(to);
  const r = Math.round(a.r + (b.r - a.r) * t);
  const g = Math.round(a.g + (b.g - a.g) * t);
  const bl = Math.round(a.b + (b.b - a.b) * t);
  return `rgb(${r}, ${g}, ${bl})`;
};

/** Triangular 0→1→0 pulse over `duration` frames, for a brief emphasis flash. */
export const pulse = (t: number, duration: number): number => {
  if (t < 0 || t > duration) return 0;
  const half = duration / 2;
  if (t < half) return t / half;
  return 1 - (t - half) / half;
};
