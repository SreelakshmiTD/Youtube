/** Maps a value in [domainMin, domainMax] to a pixel offset in [0, width]. */
export const scaleX = (
  value: number,
  domainMin: number,
  domainMax: number,
  width: number,
): number => ((value - domainMin) / (domainMax - domainMin)) * width;
