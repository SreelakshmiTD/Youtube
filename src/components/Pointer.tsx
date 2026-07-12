import React from "react";
import { COLORS } from "../styles/theme";
import { FONTS, fontWeights } from "../styles/fonts";

/**
 * A labeled orange triangle that sits above the active box (see STYLE.md §6).
 * Position it by wrapping in an absolutely/transform-positioned element; this
 * component just draws the label + downward triangle.
 */
export const Pointer: React.FC<{ label: string; size?: number }> = ({
  label,
  size = 26,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        color: COLORS.active,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.mono,
          fontWeight: fontWeights.bold,
          fontSize: size,
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div
        style={{
          width: 0,
          height: 0,
          borderLeft: `${size * 0.55}px solid transparent`,
          borderRight: `${size * 0.55}px solid transparent`,
          borderTop: `${size * 0.7}px solid ${COLORS.active}`,
        }}
      />
    </div>
  );
};
