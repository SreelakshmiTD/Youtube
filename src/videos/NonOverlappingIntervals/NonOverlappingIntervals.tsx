import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Stage } from "../../components/Stage";
import { NumberAxis } from "../../components/NumberAxis";
import { IntervalLine } from "../../components/IntervalLine";
import { Caption } from "../../components/Caption";
import { COLORS, EASE, TIMING, VIDEO } from "../../styles/theme";
import { FONTS, fontWeights } from "../../styles/fonts";
import { scaleX } from "../../utils/scale";
import { mixColors, pulse } from "../../utils/color";

/**
 * LeetCode 435 — Non-overlapping Intervals. Walks the greedy scan (sort by
 * start, track the smallest end, drop anything that overlaps it) over
 * [(1,5),(2,6),(3,7),(4,8),(5,9)], which removes 3 intervals.
 */

const DATA = [
  { start: 1, end: 5 },
  { start: 2, end: 6 },
  { start: 3, end: 7 },
  { start: 4, end: 8 },
  { start: 5, end: 9 },
] as const;

const DECISIONS: Array<"kept" | "removed"> = ["kept", "removed", "removed", "removed", "kept"];

const DOMAIN_MIN = 0;
const DOMAIN_MAX = 10;
const LINE_WIDTH = 840;
const LINE_LEFT = (VIDEO.width - LINE_WIDTH) / 2;

const ROW_TOP = 520;
const ROW_SPACING = 130;
const BAR_HEIGHT = 50;
const AXIS_Y = 1150;
const CAPTION_TOP = 260;
const COUNTER_TOP = 1650;

const SETUP_DURATION = 180;
const STEP_DURATIONS = [150, 165, 165, 165, 165];
const STEP_STARTS = STEP_DURATIONS.reduce<number[]>((acc, d, i) => {
  acc.push(i === 0 ? SETUP_DURATION : acc[i - 1] + STEP_DURATIONS[i - 1]);
  return acc;
}, []);
const STEP_ENDS = STEP_STARTS.map((s, i) => s + STEP_DURATIONS[i]);
const RESULT_START = STEP_ENDS[4];
const RESULT_DURATION = 270;
export const MAIN_SCENE_DURATION = RESULT_START + RESULT_DURATION;

const TITLE_DURATION = 90;
export const TOTAL_DURATION = TITLE_DURATION + MAIN_SCENE_DURATION;

const TRANSITION = TIMING.slow;

const CAPTIONS = [
  "Sort intervals by start time",
  "Keep the first interval — track its end",
  "2 < 5 → overlap. Discard the interval with the larger end",
  "3 < 5 → overlap. Discard the interval with the larger end",
  "4 < 5 → overlap. Discard the interval with the larger end",
  "5 ≥ 5 → no overlap. Keep it, update the end",
  "Minimum intervals to remove: 3",
];

const eased = (
  frame: number,
  range: [number, number],
  output: [number, number],
): number =>
  interpolate(frame, range, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

const intervalVisual = (index: number, mainFrame: number) => {
  const appearStart = index * 20;
  const appearT = eased(mainFrame, [appearStart, appearStart + 20], [0, 1]);
  const translateY = eased(mainFrame, [appearStart, appearStart + 20], [10, 0]);

  const stepStart = STEP_STARTS[index];
  const stepEnd = STEP_ENDS[index];
  const decision = DECISIONS[index];

  let color: string = COLORS.primary;
  let stateOpacity = 1;

  if (mainFrame < stepStart) {
    color = COLORS.primary;
    stateOpacity = 1;
  } else if (mainFrame < stepEnd) {
    const local = mainFrame - stepStart;
    const duration = STEP_DURATIONS[index];
    const decideAt = duration - 60;
    const activeT = eased(local, [0, TRANSITION], [0, 1]);
    color = mixColors(COLORS.primary, COLORS.active, activeT);
    if (local >= decideAt) {
      const decideT = eased(local, [decideAt, decideAt + TRANSITION], [0, 1]);
      if (decision === "kept") {
        color = mixColors(COLORS.active, COLORS.success, decideT);
      } else {
        color = mixColors(COLORS.active, COLORS.muted, decideT);
        stateOpacity = 1 - 0.65 * decideT;
      }
    }
  } else {
    if (decision === "kept") {
      color = COLORS.success;
      stateOpacity = 1;
    } else {
      color = COLORS.muted;
      stateOpacity = 0.35;
    }
  }

  return { color, opacity: appearT * stateOpacity, translateY };
};

const pointerState = (mainFrame: number) => {
  const step0Decide = STEP_STARTS[0] + (STEP_DURATIONS[0] - 60);
  const step4Decide = STEP_STARTS[4] + (STEP_DURATIONS[4] - 60);

  if (mainFrame < step0Decide) {
    return { opacity: 0, value: DATA[0].end };
  }

  const appearT = eased(mainFrame, [step0Decide, step0Decide + TRANSITION], [0, 1]);

  if (mainFrame < step4Decide) {
    return { opacity: appearT, value: DATA[0].end };
  }

  const moveT = eased(mainFrame, [step4Decide, step4Decide + TRANSITION], [0, 1]);
  const value = DATA[0].end + (DATA[4].end - DATA[0].end) * moveT;
  return { opacity: 1, value };
};

const REMOVED_DECIDE_FRAMES = DECISIONS.map((decision, i) =>
  decision === "removed" ? STEP_STARTS[i] + (STEP_DURATIONS[i] - 60) : null,
).filter((f): f is number => f !== null);

const counterVisual = (mainFrame: number) => {
  const count = REMOVED_DECIDE_FRAMES.filter((f) => mainFrame >= f).length;

  const flashT = Math.max(
    0,
    ...REMOVED_DECIDE_FRAMES.map((f) => pulse(mainFrame - f, 24)),
  );

  let color = mixColors(COLORS.text, COLORS.active, flashT);
  if (mainFrame >= RESULT_START) {
    const t = eased(mainFrame, [RESULT_START, RESULT_START + TRANSITION], [0, 1]);
    color = mixColors(color, COLORS.success, t);
  }

  const scale = 1 + 0.12 * flashT;
  return { count, color, scale };
};

const currentPhase = (mainFrame: number): { index: number; local: number; duration: number } => {
  if (mainFrame < SETUP_DURATION) {
    return { index: -1, local: mainFrame, duration: SETUP_DURATION };
  }
  for (let i = 0; i < 5; i++) {
    if (mainFrame < STEP_ENDS[i]) {
      return { index: i, local: mainFrame - STEP_STARTS[i], duration: STEP_DURATIONS[i] };
    }
  }
  return { index: 5, local: mainFrame - RESULT_START, duration: RESULT_DURATION };
};

const captionOpacity = (local: number, duration: number, isFinal: boolean): number => {
  const fadeIn = eased(local, [0, 15], [0, 1]);
  if (isFinal) return fadeIn;
  const fadeOut = eased(local, [duration - 15, duration], [1, 0]);
  return Math.min(fadeIn, fadeOut);
};

const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(
    frame,
    [0, TIMING.base, TITLE_DURATION - TIMING.base, TITLE_DURATION],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE },
  );

  return (
    <Stage>
      <div style={{ textAlign: "center", opacity }}>
        <div style={{ fontSize: 64, fontWeight: fontWeights.bold }}>
          Non-overlapping Intervals
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 32,
            fontWeight: fontWeights.regular,
            color: COLORS.muted,
          }}
        >
          LeetCode 435 — remove the fewest intervals so none overlap
        </div>
      </div>
    </Stage>
  );
};

const MainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const phase = currentPhase(frame);
  const captionText = CAPTIONS[phase.index + 1];
  const capOpacity = captionOpacity(phase.local, phase.duration, phase.index === 5);

  const pointer = pointerState(frame);
  const pointerX = LINE_LEFT + scaleX(pointer.value, DOMAIN_MIN, DOMAIN_MAX, LINE_WIDTH);

  const counter = counterVisual(frame);

  return (
    <Stage>
      <Caption
        text={captionText}
        opacity={capOpacity}
        width={LINE_WIDTH}
        left={LINE_LEFT}
        top={CAPTION_TOP}
      />

      {DATA.map((interval, i) => {
        const visual = intervalVisual(i, frame);
        return (
          <IntervalLine
            key={i}
            start={interval.start}
            end={interval.end}
            domainMin={DOMAIN_MIN}
            domainMax={DOMAIN_MAX}
            width={LINE_WIDTH}
            left={LINE_LEFT}
            top={ROW_TOP + i * ROW_SPACING + visual.translateY}
            color={visual.color}
            opacity={visual.opacity}
            barHeight={BAR_HEIGHT}
          />
        );
      })}

      <NumberAxis
        domainMin={DOMAIN_MIN}
        domainMax={DOMAIN_MAX}
        width={LINE_WIDTH}
        left={LINE_LEFT}
        y={AXIS_Y}
      />

      <div
        style={{
          position: "absolute",
          left: pointerX,
          top: 470,
          transform: "translateX(-50%)",
          opacity: pointer.opacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontWeight: fontWeights.bold,
            fontSize: 24,
            color: COLORS.active,
            marginBottom: 8,
          }}
        >
          end
        </div>
        <div
          style={{
            width: 2,
            height: AXIS_Y - 470 - 24,
            backgroundColor: COLORS.active,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          width: VIDEO.width,
          top: COUNTER_TOP,
          textAlign: "center",
          transform: `scale(${counter.scale})`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 26,
            color: COLORS.muted,
            marginBottom: 8,
          }}
        >
          removed
        </div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontWeight: fontWeights.bold,
            fontSize: 64,
            color: counter.color,
          }}
        >
          {counter.count}
        </div>
      </div>
    </Stage>
  );
};

export const NonOverlappingIntervals: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence  durationInFrames={TITLE_DURATION}>
        <TitleScene />
      </Sequence>
      <Sequence from={TITLE_DURATION} durationInFrames={MAIN_SCENE_DURATION}>
        <MainScene />
      </Sequence>
    </AbsoluteFill>
  );
};
