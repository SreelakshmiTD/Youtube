import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Stage } from "../../components/Stage";
import { ArrayRow, Cell } from "../../components/ArrayRow";
import { Pointer } from "../../components/Pointer";
import { COLORS, EASE, LAYOUT, TIMING } from "../../styles/theme";
import { FONTS, fontWeights } from "../../styles/fonts";

/**
 * A self-contained smoke test for the style system. It doesn't teach anything —
 * it just exercises fonts, colors, the array + pointer primitives, and an
 * ease-in-out move so we can confirm the render pipeline works and the tokens
 * look right before building a real video.
 */

const BOX = 130;
const GAP = 20;

export const SystemTest: React.FC = () => {
  const frame = useCurrentFrame();

  // Title fades in over the first ~400ms.
  const titleOpacity = interpolate(frame, [0, TIMING.base], [0, 1], {
    extrapolateRight: "clamp",
    easing: EASE,
  });

  const cells: Cell[] = [
    { value: 2, state: "done" },
    { value: 5, state: "active" },
    { value: 8, state: "normal" },
    { value: 1, state: "normal" },
  ];

  // Pointer glides from box index 1 -> 2 with ease-in-out between 30f and 45f.
  const step = BOX + GAP;
  const pointerIndex = interpolate(frame, [30, 30 + TIMING.slow], [1, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const rowWidth = cells.length * BOX + (cells.length - 1) * GAP;
  const pointerX = -rowWidth / 2 + BOX / 2 + pointerIndex * step;

  return (
    <Stage>
      <div
        style={{
          position: "absolute",
          top: LAYOUT.safeMargin + 40,
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div style={{ fontSize: 60, fontWeight: fontWeights.bold }}>
          Style system check
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 30,
            fontWeight: fontWeights.regular,
            color: COLORS.muted,
          }}
        >
          fonts · colors · array · pointer · ease-in-out
        </div>
      </div>

      {/* Array + moving pointer, centered. */}
      <div style={{ position: "relative" }}>
        <div
          style={{
            position: "absolute",
            bottom: BOX / 2 + 60,
            left: "50%",
            transform: `translateX(calc(-50% + ${pointerX}px))`,
          }}
        >
          <Pointer label="i" />
        </div>
        <ArrayRow cells={cells} boxSize={BOX} gap={GAP} />
      </div>

      {/* Color swatches so we can eyeball every token in one frame. */}
      <div
        style={{
          position: "absolute",
          bottom: LAYOUT.safeMargin + 40,
          display: "flex",
          gap: 28,
        }}
      >
        {[
          ["primary", COLORS.primary],
          ["active", COLORS.active],
          ["success", COLORS.success],
          ["text", COLORS.text],
          ["muted", COLORS.muted],
        ].map(([name, hex]) => (
          <div key={name} style={{ textAlign: "center" }}>
            <div
              style={{
                width: 110,
                height: 110,
                borderRadius: 16,
                backgroundColor: hex,
              }}
            />
            <div
              style={{
                marginTop: 12,
                fontFamily: FONTS.mono,
                fontSize: 20,
                color: COLORS.muted,
              }}
            >
              {name}
            </div>
          </div>
        ))}
      </div>
    </Stage>
  );
};
