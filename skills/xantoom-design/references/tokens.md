# Tokens

The source of truth is `tokens/*.tokens.json` (DTCG 2025.10). A colour's dark value sits in its
`app.xantoom.dark` extension; the build turns the pair into `light-dark()`. So every colour follows
`color-scheme`: the system preference by default, or `data-theme="light|dark"` on `<html>` to force one.

## Signature (the same in every app)

| Token | Use |
| --- | --- |
| `--x-bg` | Page ground (`#e6e9ef` light, `#181926` dark): Catppuccin Latte and Macchiato, like the text and the hues. Dark is a blue-grey, never black, and the text is never pure white: no glow left in the eyes after reading |
| `--x-surface` | A band or panel on the ground |
| `--x-raised` | Cards, fields, menus, dialogs |
| `--x-line` | Decorative separators. Never the only edge of a control |
| `--x-sunken`, `--x-sunken-strong` | A well below the ground: code blocks, an inspector's inset, a track. Derived from `--x-bg`, so a theme's ground follows. Tailwind: `bg-sunken`, `bg-sunken-strong` |
| `--x-stage` | Behind a picture or a video: near black in dark mode, a deep grey in light, so the frame reads as a frame. Tailwind: `bg-stage` |
| `--x-line-strong` | Lines that must show: outlined tags, scrollbars, emphasised dividers |
| `--x-control-border` | Edge of fields, checkboxes and switches (3:1 on every surface) |
| `--x-fg`, `--x-fg-muted`, `--x-fg-faint` | Text: body, secondary, metadata and placeholders (all 4.5:1) |
| `--x-success`, `--x-warning`, `--x-danger`, `--x-info` | Status text and marks (4.5:1). Tints: `color-mix(in oklab, var(--x-danger) 14%, transparent)` |
| `--x-on-danger` | Text on a `--x-danger` fill |
| `--x-on-accent` | Text on a flat `--x-accent` background (a selected day, a small marker); text on the gradient is `--x-on-fill` |
| `--x-series-1` to `-6`, `--x-on-series` | Chart and category colours (blue, orange, green, magenta, violet, teal), 4.5:1 on every surface, with their ink. `data-series="1"`–`"6"` picks one for a zone |
| `--x-overlay` | Modal backdrop |
| `--x-accent-hover` | Hovered links and accent text (pulled toward `--x-fg`) |
| `--x-hover`, `--x-press` | Translucent tints for hovered and pressed surfaces |
| `--x-chosen`, `--x-chosen-edge` | What is chosen, everywhere the same: a pressed toggle, a checked option, a selected row, the current page. The tint, and the edge where the thing has a border; its text stays `--x-fg`, its icon takes the accent |
| `--x-disabled` | The one fade of whatever cannot be used now (0.5), with `cursor: not-allowed` |
| `--x-scrollbar-thumb`, `--x-scrollbar-track` | Scrollbar colours (thumb 3:1 on every surface); set them on a box to restyle its scrollbar |
| `--x-selection`, `--x-ring` | Text selection, focus outline (`outline: var(--x-ring)`) |
| `--x-font-sans`, `--x-font-mono` | Google Sans Flex (weight and roundness axes) and Google Sans Code, then system fonts |
| `--x-weight-regular`, `--x-weight-medium`, `--x-weight-bold` | 400, 500, 600, and no other. Regular: everything else. Medium: what is pressed, a label, the current item. Bold: titles and key figures. When more than a third of a screen is heavier than regular, nothing stands out |
| `--x-text-xs`, `-sm`, `-md`, `-xl`, `-3xl`, `-5xl` | Six sizes: 12, 14, 16, 20, 30 and 52 px (0.75 to 3.25 rem). An app's interface is `sm` (`body { font-size: var(--x-text-sm) }`); `md` is for text to read: a page of a site, an editor, a note |
| `--x-text-display` | Fluid hero size, from 3xl to 5xl |
| `--x-leading`, `--x-leading-tight` | Line heights, raised automatically for scripts that need it |
| `--x-space-1`, `-2`, `-3`, `-4`, `-6`, `-10`, `-16` | Seven steps: 4, 8, 12, 16, 24, 40 and 64 px. `0-5` and `1-5` only inside a control |
| `--x-radius-xs`, `-sm`, `-md`, `-lg` | 4, 8, 12 and 16 px, multiplied by the theme radius (0.85 to 1.15: a theme tilts the shape, never changes it), one per role: `sm` for controls (buttons, fields, lists, tabs, menu items, chips), `md` for blocks (cards, menus and their lists, tables, code, callouts), `lg` for windows (dialogs, sheets, the palette), `xs` for marks inside them (a checkbox, a key, a badge, a flag). What is round by nature stays round: a count, a switch, a person, a progress bar. No other radius: a test holds the design system to it |
| `--x-control` | Height of buttons and fields: 2.5 rem, or 2.75 rem on touch screens |
| `--x-size-container` | Page column (76 rem) |
| `--x-duration-fast`, `-base`, `-slow` | 160, 240, 420 ms |
| `--x-ease-out`, `--x-ease-in-out` | `cubic-bezier(0.16, 1, 0.3, 1)` is the Xantoom ease |
| `--x-shadow-sm`, `-md`, `-lg` | Two-layer shadows (ambient and direct light), darker in dark mode |

## Theme (one per app)

| Token | Use |
| --- | --- |
| `--x-fill` (`--x-fill-1..3`) | The theme's solid colour: primary buttons, checked controls, progress, avatars. The three stops are one colour (the gradient is the logo's alone) |
| `--x-on-fill` | Text and icons on the fill (4.5:1 on every stop, in both modes) |
| `--x-accent` | Accent text, links, focus ring, selected tab, thin marks (4.5:1 on every surface) |
| `--x-brand` (`--x-brand-1..3`) | The logo gradient. Decorative only |
| `--x-radius`, `--x-density` | Knobs multiplying radii and spaces. Density is 1 in every theme |
| `--x-round` | The roundness of the letters (Google Sans Flex `ROND`, 0 to 100): the same family, each app's own voice |

The default stylesheet carries the `xantoom` theme. An app loads its own after it. To show several themes on one page
(a picker, a preview), load `dist/themes/all.css` and set `data-x-theme="<app>"` on a container.

## A colour per zone

A part of an app with its own colour (an editor per media type, a section) sets `data-x-accent="<name>"` and, in the
app's CSS, three colours for it. Everything inside that follows the accent takes them: primary buttons, switches,
checked options, links, focus rings.

```css
@layer app {
  [data-x-accent="video"] {
    --x-scope: light-dark(#2f5bff, #5c86ff);       /* fills */
    --x-scope-ink: light-dark(#fff, #0a0d16);      /* text on the fill, 4.5:1 */
    --x-scope-text: light-dark(#2448e6, #8eabff);  /* accent text and rings, 4.5:1 on every surface */
  }
}
```

`--x-scope-ink` is required; `--x-scope-text` defaults to `--x-scope`. The zone's fill is flat (`--x-fill` becomes
`linear-gradient(var(--x-scope) 0 0)`, never a bare colour: it is a background image). Test the colours with
`xantoom-design contrast` like a theme's.

`data-series="1"` to `"6"` is the same zone with a chart series' colours, contrast-tested already. `data-x-scheme="dark"`
(or `"light"`) holds a zone in one scheme whatever the page's: a player, a code preview.

## Writing CSS with tokens

```css
@layer app {
  .project-card {
    padding: var(--x-space-4);
    border-radius: var(--x-radius-lg);
    background: var(--x-raised);
    color: var(--x-fg);
    transition: translate var(--x-duration-base) var(--x-ease-out);
  }
}
```

Reach for `currentcolor`, `inherit`, `em` and `cqi` before inventing a variable. Private variables inside a component
start with `--_`.
