# Components

Classes start with `x-`, variants are `data-*` attributes, and state comes from native attributes (`disabled`,
`aria-selected`, `aria-current`, `aria-busy`, `:checked`, `[open]`). The design system holds no text: every label,
name and message comes from the app's translations. <https://xantoom-design.xantoom.workers.dev/components> shows each of them working (`demo/components.html`).

| Read | Holds | Stylesheet (brotli) |
| --- | --- | --- |
| This file | Layout, buttons, utilities | `foundation` (3.8 KB), `actions` (1.1) |
| [components/forms.md](components/forms.md) | Fields, selects, choices, switches, sliders, numbers, search, drop zone, settings rows | `forms` (4.3) |
| [components/content.md](components/content.md) | Cards, ruled lists, descriptions, badges, avatars, tables, accordions, callouts, empty and error pages, progress, loading, banner | `content` (2.6), `feedback` (0.9), `extras` (1.3) for key figures and error pages |
| [components/library.md](components/library.md) | Picture cards and their gallery, the head that sorts and filters it, marks, a gauge and its figures | `library`, with `extras.js` for the glide |
| [components/frame.md](components/frame.md) | Links, tabs, a site's header and footer, the way back to the top | `navigation` (1.2), `site` (0.8) |
| [components/overlays.md](components/overlays.md) | Dialogs, sheets, menus, popovers, tooltips, toasts, language menu, command palette | `overlays` (2.4), `extras` for the palette |
| [components/data.md](components/data.md) | Toolbar, long rows, a chat, legends, code blocks, heading anchors | `data` (1.5), `media` (0.4), `prose` (0.9) |
| [components/react.md](components/react.md) | Every React component and its props | |

`xantoom-design/css` (11.9 KB) is the foundation with `actions`, `forms`, `content`, `feedback`, `navigation` and
`overlays`. The others are always imported one by one, where a page needs them. A site that uses a few components imports
the foundation and their families instead.

## Layout

| Class | What it does |
| --- | --- |
| `x-container` | Centred column with safe-area gutters. `data-width="narrow"` (44 rem), `"wide"` (120 rem), `"wall"` (pictures: the whole window, inside its gutters) or `"full"` (a tool: no gutters) |
| `x-stack` | Vertical flow. `data-gap="1|2|6|10|16"` (default 4) |
| `x-cluster` | Wrapping row. `data-justify="end|between"`, `data-gap` |
| `x-grid` | As many columns as fit. `data-min="sm|lg"` (11, 16 or 22 rem), `data-gap`. Each item keeps its own height; `data-stretch` gives a row one height, only where the items are true peers |
| `x-split` | Side and main columns. They stack once the main one would drop under 60 % |
| `x-shell` | App frame with `<header>`, `<nav>` and `<main>` children. The nav moves above main under 48 rem |
| `x-prose` | 68ch text column |

## Actions

```html
<button class="x-button" data-variant="primary" type="submit">Save</button>
<button class="x-button">Cancel</button>
<button class="x-button" data-variant="ghost" data-icon aria-label="Settings"><svg aria-hidden="true">…</svg></button>
<button class="x-button" data-variant="danger">Delete…</button>
<button class="x-button" data-variant="primary" aria-busy="true">Saving…</button>   <!-- progress cursor; enhance() swallows a second press -->
<button class="x-cycle" type="button" aria-label="…"><svg data-v="system" data-current>…</svg><svg data-v="light">…</svg><svg data-v="dark">…</svg></button>
```

`data-size="sm|lg"`, `data-block` (full width). A link that looks like a button is still an `<a href>`.

`x-cycle` is one button for a choice of two or three states: it shows the current one, a press moves to the next.
Never a row of buttons or a dropdown for the theme. Its icons: a sun for light, a moon for dark, and for the system
a circle half filled (`<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>`), which
reads at once as "light or dark, as the device says"; never a monitor, which reads as a screen setting. React:
`<SystemIcon />`. The theme
switch takes two pieces:

- In `<head>`, after the `theme-color` metas and before the stylesheets, inline `xantoom-design/theme-head.js` (a
  classic script of about 300 bytes; a module would run after the first paint). It applies the stored choice and
  points the browser's bar at that scheme's `theme-color`.
- Once the page is parsed, `themeCycle(button)` from `xantoom-design/theme.js`. Until then the CSS already shows the
  right icon. The button's `data-label-system`, `data-label-light` and `data-label-dark` are its accessible name in
  each state (system by default). The `theme-color` metas follow each change: no `onChange` needed for them.

```html
<meta name="theme-color" content="#ebebee" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#15161c" media="(prefers-color-scheme: dark)">
<script>/* contents of xantoom-design/theme-head.js (Vite: import it with ?raw and inline it) */</script>
```

The apps' logos: `import { brand } from 'xantoom-design/brand'`, then `brand('vixion', { size: 40 })` returns the SVG
with unique ids (`label` to name it, `id` for a stable suffix when rendering on a server); `<Brand>` in React.

## Utilities

`x-visually-hidden`, `x-tabular` (tabular numbers), `x-mono`, `x-muted`, `x-truncate`, `x-display` (hero size),
`x-flip-rtl` (directional icons), `x-tile` (the brand tile; `style="--x-tile: <the brand's colour>"` for another brand,
`data-ink="dark"` on a light one, `data-series` for a category), `x-surface`, `x-raised`, and:

| Utility | Use |
| --- | --- |
| `x-touch-target` | A small control (an icon in a dense row) gets a 44 px hit area on touch screens. Needs a positioned box |
| `x-lazy` | An item of a long list, rendered only near the screen. Set `--x-lazy-size` to its usual height |
| `x-readable` | A colour someone else chose (a name in `x-chat`, a label): set `--x-color`, it stays legible in both themes |
| `x-scrollbar-none`, `x-scrollbar-stable` | Hide a scrollbar (the box still scrolls), or keep its room so content never shifts |
| `data-x-scheme="dark"` or `"light"` | A zone that keeps one scheme in both themes (a player, a code preview, a photo editor): every token inside follows it |

Sign-in buttons are ordinary buttons with the provider's own mark, which the app supplies (never redrawn or
recoloured): `<a class="x-button" data-block href="…"><svg aria-hidden="true">…</svg>Continue with …</a>`, one per
provider, in a stack, the one most people use first. The words come from the app.

Scrollbars are styled everywhere: a rounded thumb of `--x-scrollbar-thumb` (the control edge, 3:1 on every surface,
the text colour under `prefers-contrast: more`) on `--x-scrollbar-track`, thickening under the pointer, inside the box's
corners. It shows only when of use: while the box scrolls (`enhance()` marks it `data-x-scrolling`), under the pointer
and with the keyboard inside, and the page's own bar while the mouse nears the edge; at rest a page has no bar beside
it. Without the script, or with more contrast asked, it always shows. A box that scrolls sideways (the tabs, a wide
table) fades the edge that has more beyond it, so it still reads as one that scrolls. Set those two on a box to change its scrollbar; never transition them. Do not set `scrollbar-width` or `scrollbar-color` in app
code (except `none` through `x-scrollbar-none`): in Chromium they switch off the styled scrollbar and bring back the
arrow buttons Windows draws.
