# Every screen

From a 320 px phone to an 8K monitor, ultra-wide (21:9, 32:9) and square screens, in portrait and landscape, with
touch, mouse or keyboard.

## Principles

- When room runs out, reorganise rather than stack: a toolbar folds its secondary settings behind one button, turns
  its main action into an icon and lets the search take the width; a two-column comparison stays two columns with
  shorter labels. Wrapping onto a second line is the last resort, never the plan.
- Components adapt to the space they get (container queries, `auto-fill` grids, wrapping flex), not to device
  names. Media queries are for the page frame (`x-shell`, dialog to bottom sheet) and for capabilities
  (`pointer: coarse`, `hover`, `prefers-*`).
- Size text in `rem` and use unitless line heights. The root size is the user's own (`100%`): every size follows the
  browser's zoom and text setting, and nothing else, so a 4K or 8K screen gets its size from the system's scale and the
  zoom the person chose. An app sets no root size of its own.
- Ultra-wide: content stays in an `x-container` (76 rem, or 120 rem with `data-width="wide"`), and text stays in 68ch
  columns (`x-prose`). Use the extra width for side panels, not for longer lines. Test it at 50 % zoom.
- Square and short screens: never assume a height. Use `dvh` and `lh`, and let dialogs scroll (`max-block-size` is
  set). Check 1:1 and landscape phones, where the keyboard leaves about 200 px.
- Scroll bars: on Windows, Chrome and Edge keep room for a page's bar beside it, and no CSS lays it over the content.
  Keep that room (`scrollbar-gutter: stable`) only where it takes the colour of what it borders. A frame with a side
  bar and a panel (`x-shell`, a dashboard) scrolls inside the panel, with the room on the panel's own surface, and
  never the page: on the page, the room adds a bare strip beside the panel. A page of one ground from edge to edge can
  keep it on the root. A box that sometimes scrolls (tabs) takes `x-scrollbar-stable`. Never a scroll bar drawn by a
  script.
- Touch: `--x-control` rises to 2.75 rem (44 px) under `pointer: coarse`, and fields go to 16 px. Never rely on
  hover alone.
- Safe areas: `x-container`, the dialogs and the toaster keep clear of notches and the home indicator with
  `env(safe-area-inset-*)`. Add `viewport-fit=cover` to the viewport meta only when the app draws edge to edge.

## Viewport meta

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Never set `maximum-scale` or `user-scalable=no`.

## Check

320 × 568, 390 × 844 (and landscape), 768 × 1024, 1024 × 1024 (square), 1440 × 900, 2560 × 1080 (ultra-wide),
3840 × 2160 and 7680 × 4320 (8K, or 4K at 50 % zoom), and 200 % zoom at 1280 px. Look for horizontal scroll, clipped
text, overlapping overlays, unreachable controls and needless scrollbars (on Windows and on macOS with scroll bars
set to "Always").
