# Video grid

Paste a list of video links, see them in a responsive grid, and filter by source. Hover or focus a card to preview at 2x speed (tap to toggle on touch devices).

**Live site:** https://troy-ll.github.io/video-grid/

## Run locally

```bash
npm ci
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173/video-grid/`).

## Build

```bash
npm ci
npm run build
npm run lint
```

Production output is written to `dist/` with Vite `base` `/video-grid/` for GitHub Pages.

Styling uses Tailwind CSS v4 with design tokens declared in a single `@theme` block in `src/index.css`.

## System design

### Components

- **App**: Owns the video list, draft textarea, and source filter. Wraps the grid in a playback provider so only one preview plays at once.
- **VideoInput**: Compact textarea plus **Add videos** and **Clear** (draft only). Enter submits, Shift+Enter adds a line.
- **SourceFilter**: Segmented control for All / File / YouTube with counts.
- **VideoGrid**: Renders one card per video after filtering, with empty and filtered-empty states.
- **FileVideoCard**: Native `<video>` for direct file URLs, with duration and hover preview.
- **YouTubeVideoCard**: Poster at rest, YouTube IFrame Player API on hover.
- **UnsupportedVideoCard**: Neutral error well plus remove control.

### Data flow

1. On first visit, the grid loads default sample URLs. The textarea stays empty.
2. **Add videos** parses the draft lines into `VideoItem` records and appends them to the list, then clears the draft.
3. Blank lines, duplicates, and invalid URLs increment `skipped` and are dropped.
4. The ordered URL list is stored in `localStorage` so a refresh keeps your grid.
5. The source filter slices the list (all, file, or youtube). Filter choice is mirrored in `?source=` on the URL.
6. **VideoGrid** maps the filtered list to the right card component.

### Hover playback controller

A small React context tracks a single `activeId`. Pointer hover (fine pointer), keyboard focus, or touch tap sets that id. The matching card plays muted at `playbackRate` 2 (or YouTube `setPlaybackRate(2)`). Leaving hover, blurring, or choosing another card pauses and seeks to the start. A **2x** badge appears while active.

### Lazy loading

Each card registers with `IntersectionObserver`. Until it nears the viewport, only a placeholder mounts, with no `src` fetch and no YouTube player. File videos use `preload="metadata"`. The YouTube iframe script is injected once, the first time a YouTube card plays.

### Tradeoffs

- **Single active preview** keeps bandwidth and audio policy simple; only one 2x stream at a time.
- **Client-only parsing** avoids a backend but cannot validate that a URL is reachable until load time.
- **YouTube in iframes** depends on Google’s embed rules; direct files give smoother hover scrubbing.
- **Append-only adds** keep the grid stable while you paste links in batches.