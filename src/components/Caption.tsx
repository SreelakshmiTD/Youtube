import React from "react";
import { COLORS } from "../styles/theme";
import { FONTS } from "../styles/fonts";

/** A single centered explanatory line, faded in/out by the caller via `opacity`. */
export const Caption: React.FC<{
  text: string;
  opacity: number;
  width: number;
  left: number;
  top: number;
}> = ({ text, opacity, width, left, top }) => {
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width,
        opacity,
        textAlign: "center",
        fontFamily: FONTS.sans,
        fontSize: 40,
        lineHeight: 1.4,
        color: COLORS.text,
      }}
    >
      {text}
    </div>
  );
};
