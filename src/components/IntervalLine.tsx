import React from "react";
import { FONTS, fontWeights } from "../styles/fonts";
import { scaleX } from "../utils/scale";

/**
 * A single horizontal number-line segment — the channel's interval primitive
 * (STYLE.md §6). Color is passed as a resolved CSS color rather than a fixed
 * state enum so callers can animate smooth transitions between the
 * blue/orange/green/muted semantic colors.
 */
export const IntervalLine: React.FC<{
  start: number;
  end: number;
  domainMin: number;
  domainMax: number;
  width: number;
  left: number;
  top: number;
  color: string;
  opacity: number;
  barHeight?: number;
}> = ({
  start,
  end,
  domainMin,
  domainMax,
  width,
  left,
  top,
  color,
  opacity,
  barHeight = 50,
}) => {
  const x = left + scaleX(start, domainMin, domainMax, width);
  const barWidth = scaleX(end, domainMin, domainMax, width) - scaleX(start, domainMin, domainMax, width);

  return (
    <div style={{ position: "absolute", left: x, top, opacity }}>
      <div
        style={{
          fontFamily: FONTS.mono,
          fontWeight: fontWeights.bold,
          fontSize: 26,
          color,
          marginBottom: 8,
        }}
      >
        [{start}, {end}]
      </div>
      <div
        style={{
          width: barWidth,
          height: barHeight,
          borderRadius: 12,
          backgroundColor: color,
        }}
      />
    </div>
  );
};
