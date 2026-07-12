import React from "react";
import { COLORS } from "../styles/theme";
import { FONTS, fontWeights } from "../styles/fonts";

/** Status of a single cell — drives its fill color per STYLE.md. */
export type CellState = "normal" | "active" | "done";

export type Cell = {
  value: string | number;
  state?: CellState;
};

const fillFor = (state: CellState): string => {
  switch (state) {
    case "active":
      return COLORS.active;
    case "done":
      return COLORS.success;
    default:
      return COLORS.primary;
  }
};

/**
 * Horizontal row of equal-size boxes with index labels below in gray — the
 * channel's array/list primitive (see STYLE.md §6). Flat fills only.
 */
export const ArrayRow: React.FC<{
  cells: Cell[];
  boxSize?: number;
  gap?: number;
  /** Show 0-based index labels below each box. Default true. */
  showIndices?: boolean;
}> = ({ cells, boxSize = 130, gap = 20, showIndices = true }) => {
  return (
    <div style={{ display: "flex", gap }}>
      {cells.map((cell, i) => (
        <div
          key={i}
          style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
        >
          <div
            style={{
              width: boxSize,
              height: boxSize,
              backgroundColor: fillFor(cell.state ?? "normal"),
              borderRadius: 16,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: COLORS.background,
              fontFamily: FONTS.mono,
              fontWeight: fontWeights.bold,
              fontSize: boxSize * 0.4,
            }}
          >
            {cell.value}
          </div>
          {showIndices ? (
            <div
              style={{
                marginTop: 16,
                color: COLORS.muted,
                fontFamily: FONTS.mono,
                fontWeight: fontWeights.semibold,
                fontSize: boxSize * 0.22,
              }}
            >
              {i}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
};
