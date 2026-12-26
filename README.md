# Darun Prasath Ramalingam

[Portfolio](https://darunramalingam.vercel.app) · [Résumé](https://darunramalingam.vercel.app/resume)

A Next.js App Router site built with React, TypeScript, Geist and Lucide. Vercel builds the main branch. The portfolio has no required environment variables, database or API keys.

## Run locally

Use Node 24 and pnpm. From the repository root run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Visit [localhost:3000](http://localhost:3000). For a production check run

```sh
pnpm lint
pnpm build
pnpm start
```

## How it works

1. **Layout.** The server generates the home page, project routes and résumé ahead of time. The layout loads Geist Sans locally and uses a system monospace face. It applies a saved light theme before the first paint. CSS variables in `src/app/globals.css` control both themes. The default is dark. The replay and sorter stay paused until someone starts them.
2. **Content.** Edit profile data, roles, coursework and canonical project names in `src/data/portfolio.ts`. The three featured stories and the public repository index live in `src/data/work.ts`. The project route uses `project-details.ts` and `engineering-studies.ts` for technical notes and references. The project demos in `src/components/project-demo.tsx` are interactive teaching models.
3. **Replay.** The SVG in `airframe.tsx` is server-rendered. The small client component in `replay.tsx` advances one sample every 50 ms. Its slider and play controls share the same index. The altitude plot and instrument use the same data. The drawing is schematic, with exaggerated motion for clarity.
4. **Lab.** In `lab.tsx`, bubble sort records a small snapshot after each comparison. Playback, pause and single-step use that same history. The sort does at most n(n−1)/2 comparisons. Copying the array on each comparison costs extra memory, so the visualizer limits input to 17 bars. The terminal accepts a fixed list of commands and never executes shell input.
5. **Navigation and activity.** Ctrl/Cmd+K opens a native dialog. Use the arrow keys and Enter to jump or Escape to dismiss. The phone menu uses the same dialog. `activity.tsx` fetches public repository push dates near the viewport, restricts results to listed projects and keeps four pinned commit links on network failure or rate limits.

## Reproduce the replay

Download [the source archive](https://github.com/darunr1/AeroDock/blob/b8f0e79d2eaa069b58bf7013bd9f16efb51f63b7/results/phase2/offline/ticks.zip). Run the following from this repository with Python 3.

```sh
python3 scripts/trace.py /path/to/ticks.zip
git diff -- src/data/trace.json
```

The script reads `feedback/descent_long.csv`, checks 20 Hz spacing and rounds heights and east offsets to four decimal places. The recorded dropout runs from 7.40 to 8.90 seconds. The 103 invalid updates reported in the case study span all five primary offline fault trials. The separate [PX4 campaign](https://github.com/darunr1/AeroDock/blob/main/docs/flight-log.md) used Gazebo.

## Release checks

- At 360 px and desktop widths, check both themes, keyboard focus, menu search, the filtered project index and all seven project routes.
- Jump to tag loss and verify altitude holds, then seek to the end and replay. Run, pause, step and shuffle the sort. Try `help` in the terminal and recall commands with the arrow keys.
- Block api.github.com and confirm the selected commits remain visible.
- After résumé edits, print `/resume` to US Letter at 100% without browser headers, footers or backgrounds. Replace `public/Darun-Ramalingam.pdf` and verify that it is one page with working links.
- Check the 1200 × 630 social preview in `src/app/opengraph-image.jpg` against the current homepage. Run a mobile Lighthouse check against a production build.
