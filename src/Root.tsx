import "./index.css";
import React from "react";
import { Composition } from "remotion";
import { VIDEO } from "./styles/theme";
import { SystemTest } from "./videos/SystemTest/SystemTest";
import {
  NonOverlappingIntervals,
  TOTAL_DURATION as NON_OVERLAPPING_INTERVALS_DURATION,
} from "./videos/NonOverlappingIntervals/NonOverlappingIntervals";

/**
 * Composition registry. Every video is registered here at the channel's
 * standard vertical format (1080x1920 @ 30fps — see STYLE.md).
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SystemTest"
        component={SystemTest}
        durationInFrames={60}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
      <Composition
        id="NonOverlappingIntervals"
        component={NonOverlappingIntervals}
        durationInFrames={NON_OVERLAPPING_INTERVALS_DURATION}
        fps={VIDEO.fps}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
