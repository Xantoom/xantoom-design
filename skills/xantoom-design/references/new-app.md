# A new app or site

Each app keeps the signature and decides what is its own. First its row in [art-direction.md](art-direction.md): write it
with the user, before any colour. Then its theme, here.

## 1. Reserve a hue

Every app takes one hue of the Catppuccin accents: the Latte one in light, the Macchiato one in dark. That hue is its
accent, its fill and the colour of its logo's family. Add the app to the registry below in the same change.

| App | What it is | Logo gradient | Fill (primary button) / solid | Hue (Latte / Macchiato) | Accent light / dark | Fill ink | Radius |
| --- | --- | --- | --- | --- | --- | --- | --- |
| xantoom.dev | Portfolio | `#ff5a2c → #ff7a21 → #ffae1a` | the logo's / `#ff7a21` | peach `#fe640b` / `#f5a97f` | `#b14305` / `#f5a97f` | dark | 1 |
| Vixion | Screen monitor (Vix + vision) | `#ffd36e → #ffa574 → #ff94bf` | the logo's / `#ffa574` | peach, the middle of its logo | `#b14305` / `#ffb08a` | dark | 1.15 |
| Vexode | Worldbuilding codex (V, X, codex) | `#0b2a4a → #0f6478 → #1aa38f` | `#1aa38f` (no ink reads on the navy) / `#1aa38f` | teal `#179299` / `#8bd5ca` | `#0f7277` / `#8bd5ca` | dark | 0.85 |
| Vixely | Media and subtitle editor (Vix + pixel) | `#2f6bff → #5a4dff → #9b4dff` | `#2c66f5 → #5a4dff → #8f42ff` / `#5a4dff` | blue `#1e66f5` / `#8aadf4` | `#1b5ee2` / `#8aadf4` | white | 0.85 |

Free hues: pink, lavender, mauve, sky, sapphire, flamingo, rosewater. Red, yellow and green are danger, warning and success: never an
app's hue.

## 2. Write the theme

Copy `tokens/themes/vexode.tokens.json` to `tokens/themes/<app>.tokens.json` and set:

- `brand.1..3`: the logo gradient, as vivid as you like.
- `fill.1..3`: the logo gradient again, the same in light and dark: the primary button wears it. Under it, the ink that
  reaches 4.5:1 on all three stops (the dark ground `#181926` or white). Where one stop fails, move it the least toward
  the ink's opposite; where no ink reads along the whole gradient (a near-black logo), use the logo's lightest colour
  that one ink reads on, in all three.
- `fill.solid`: one of the three stops, the app's hue, for checked controls, progress and counters.
- `on-fill`: that ink, in light and dark.
- `accent`: the Latte hue darkened until it reaches 4.5:1 on `bg`, `surface`, `raised` and under white; the Macchiato
  hue in dark.
- `shape.radius` (0.85 to 1.15): sharper for tools and references, softer for consumer apps. `shape.density` stays 1
  in every app: one rhythm across them, so switching apps never looks like a zoom.
- `shape.picture-ratio`: the shape of the app's pictures (3 for banners, 1.7778 for videos, 0.8 for covers).
- The nine neutrals (`bg`, `surface`, `raised`, `line`, `line-strong`, `control-border`, `fg`, `fg-muted`, `fg-faint`), when
  the subject asks for its own ground: nearly grey around pictures being edited (Vixely), tinted by the sea (Vexode). Keep
  the signature's lightness and tint lightly; left out, they are the signature's.

Run `bun run check`. The contrast tests list every pair that fails. Then look at the demo with the new theme in light,
dark, RTL and on a phone.

## 3. Draw the logo

All logos share one grammar, so they read as a family:

- **The tile:** a 30 × 30 square with rx 7.5 (25 %) at (1, 1), in a 32-unit viewBox, filled with the brand gradient
  (115°, or vertical for neutral themes). Use one drawing for both themes: no light and dark variants.
- **The V:** Vixion's letter, unchanged, centred:
  `polygon 10.2,10.6 13.5,10.6 16,17.05 18.5,10.6 21.8,10.6 17.6,21.4 14.4,21.4`, in white (or dark ink on light
  gradients).
- **One element** around the V that evokes what the app does, drawn with 1.7 to 1.8 strokes, simple, and never glued
  to the V:
  - Vixion: a ring with a red live dot (`#e5322d`).
  - Vixely: a transform box with four square handles.
  - Vexode: a compass ring with a gold north diamond (`#ffc861`).
  - Vixeeny (a native Windows program, outside the design system: its logo alone lives here, for xantoom.dev): the four
    corners of a capture zone.
- **Test it** at 16, 32 and 48 px, on light and dark grounds, and in one colour. Under 32 px, drop the element and
  enlarge the V if the element turns to mush. Ask what it evokes to someone who does not know the app.
- **The family's logos** live in `xantoom-design/brand/<app>.svg`: copy an app's logo there when it changes, and
  import it from there (a site listing the apps never keeps its own copies).
- **Files:** `favicon.svg` (the tile), `apple-touch-icon.png` (180 px, full bleed), `icon-192.png`, `icon-512.png`,
  and `maskable-512.png` (full bleed, with the mark scaled to 74 % to stay inside the safe zone). Render SVG to PNG
  with `@resvg/resvg-js`. Never generate images with AI.

## 4. Wire it

In the app: `bun add github:Xantoom/xantoom-design#vX.Y.Z`, then import `xantoom-design/css` and `xantoom-design/themes/<app>.css`. Set
`<meta name="theme-color">` to `--x-bg` in each mode (`media="(prefers-color-scheme: dark)"`), and inline
`xantoom-design/theme-head.js` after them (see the theme switch in [components.md](components.md#actions)).

A site imports `xantoom-design/foundation` and only the families it uses; [components.md](components.md) says what each
holds and weighs. The text font weighs more than all the CSS: preload it, one file, the subset the page needs.

The browser keeps an icon by its address: link it with a content hash (`/favicon.svg?v=<8 hex of its SHA-256>`) and serve
it as `image/svg+xml`, or another app's icon on the same port stays.

The first screen should arrive in the first round trip: a new connection sends about 14 KB (10 packets) before it
waits for the browser, so a page whose first screen needs more pays a round trip, or several, before it paints. Inline
the theme head script, keep the HTML up to the end of the first screen small (no large inline sprite or data before
it), and give a stylesheet and a font the page needs a hashed name and a year of cache.

A Tailwind app also runs `@shadcn/lint` (or any lint that checks colours) with the bridge declared as its theme, or
it rejects every design-system colour. In `.oxlintrc.json`:

```json
{ "settings": { "shadcn": { "ui": "@/ui", "themeImports": ["^xantoom-design/"] } } }
```

The same lint then flags classes that produce no style (a colour or radius the bridge does not define): fix each one.
An app moving to the bridge from its own names follows [migrating.md](migrating.md).
