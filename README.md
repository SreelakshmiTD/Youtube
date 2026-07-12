# DE Interview Shorts

Short-form video animations for a data engineering interview prep YouTube
channel — faceless, vertical **1080×1920 @ 30fps**, built with
[Remotion](https://remotion.dev).

**Read [`STYLE.md`](./STYLE.md) before building anything.** It is the single
source of truth for colors, typography, motion, and the recurring visual
patterns (arrays, pointers, intervals). Design tokens live in
[`src/styles/theme.ts`](./src/styles/theme.ts) and fonts in
[`src/styles/fonts.ts`](./src/styles/fonts.ts) — import from there, never
hard-code hex values or easing curves.

## Getting started

```bash
npm install
npm run dev          # opens Remotion Studio
```

## Rendering

```bash
npm run render SystemTest out/system-test.mp4      # video
npm run still  SystemTest out/frame.png --frame=40 # single frame
```

### Rendering in a sandbox / CI

If Remotion can't download its own Chromium (restricted network), point it at a
pre-installed browser and, if TLS is intercepted by a proxy, allow the
re-signed certs:

```bash
export REMOTION_BROWSER_EXECUTABLE=/path/to/chrome-headless-shell
npm run render SystemTest out/system-test.mp4 -- --ignore-certificate-errors
```

`remotion.config.ts` reads `REMOTION_BROWSER_EXECUTABLE` automatically; leave it
unset locally to use Remotion's normal browser download.

## Layout

```
STYLE.md                     visual + motion style guide (read first)
src/
  Root.tsx                   composition registry (all videos, 1080x1920)
  styles/
    theme.ts                 colors, easing, timing, layout tokens
    fonts.ts                 Inter + JetBrains Mono loaders
  components/                reusable primitives
    Stage.tsx                white canvas + default type
    ArrayRow.tsx             array/list boxes with index labels
    Pointer.tsx              labeled orange pointer
  videos/
    SystemTest/              style-system smoke test
```

## Installed Remotion add-ons

`@remotion/google-fonts`, `@remotion/fonts`, `@remotion/shapes`,
`@remotion/paths`, `@remotion/transitions`, `@remotion/media-utils`,
`@remotion/motion-blur`, `@remotion/layout-utils`, `@remotion/animation-utils`,
`@remotion/zod-types`, `@remotion/tailwind-v4`.
