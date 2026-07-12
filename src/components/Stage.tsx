import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../styles/theme";
import { FONTS } from "../styles/fonts";

/**
 * The base canvas for every screen: clean white background, Inter as the
 * default family, content centered with generous whitespace.
 */
export const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        fontFamily: FONTS.sans,
        color: COLORS.text,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
