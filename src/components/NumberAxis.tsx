import React from "react";
import { COLORS } from "../styles/theme";
import { FONTS } from "../styles/fonts";
import { scaleX } from "../utils/scale";

/**
 * The shared reference axis intervals are drawn against (STYLE.md §6). A thin
 * muted line with integer tick marks and labels below it.
 */
export const NumberAxis: React.FC<{
  domainMin: number;
  domainMax: number;
  width: number;
  left: number;
  y: number;
}> = ({ domainMin, domainMax, width, left, y }) => {
  const ticks = Array.from(
    { length: domainMax - domainMin + 1 },
    (_, i) => domainMin + i,
  );

  return (
    <>
      <div
        style={{
          position: "absolute",
          left,
          top: y,
          width,
          height: 2,
          backgroundColor: COLORS.muted,
        }}
      />
      {ticks.map((tick) => {
        const x = left + scaleX(tick, domainMin, domainMax, width);
        return (
          <React.Fragment key={tick}>
            <div
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 2,
                height: 10,
                backgroundColor: COLORS.muted,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: x,
                top: y + 20,
                transform: "translateX(-50%)",
                fontFamily: FONTS.mono,
                fontSize: 22,
                color: COLORS.muted,
              }}
            >
              {tick}
            </div>
          </React.Fragment>
        );
      })}
    </>
  );
};
