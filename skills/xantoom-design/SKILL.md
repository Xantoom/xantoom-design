---
name: xantoom-design
description: The Xantoom design system, shared by every Xantoom app and site (Vixion, Vixely, Vexode, Vixeeny, xantoom.dev and later ones). Use it for any UI work in such a project, including pages, components, styles, themes, motion, logos and icons, accessibility, responsive layout and translations, and whenever a new app or site needs its own variant.
license: MIT
metadata:
  author: Xantoom
  version: 0.17.0
---

# Xantoom design system

Every Xantoom interface shares one signature and takes one theme. A user who knows one app should recognise the
next from its ground, type, shapes, motion and gradient fill, while its colour and a few knobs tell it apart.

The package is `xantoom-design` (github.com/Xantoom/xantoom-design). It ships pure CSS (`dist/xantoom.css`, about
10 KB brotli), one theme file per app (`dist/themes/<app>.css`), DTCG tokens (`tokens/`) and an optional script
(`dist/xantoom.js`, about 4.5 KB) for what CSS cannot do alone, plus the theme head script, the apps' logos
(`xantoom-design/brand`) and the languages' flags (`xantoom-design/flags`). What few pages need is apart:
`components/extras.css` (command palette, scrubber, error pages, key figures) and `extras.js` (contents that follow the
reading, number fields, drop zones and code copy without React).

## Before you write UI

1. Use a component that already exists (see [references/components.md](references/components.md)). Write new CSS
   only for what no component covers, with the tokens and no raw values.
2. Use native HTML first: `<button>`, `<a href>`, `<dialog>`, `popover`, `<details>`, `<select>`, `<input>`. The
   components style these elements; they do not replace them.
3. Keep the rules below. Each reference holds the details and the reasons.

## Rules

- **Tokens only.** Colours, spaces, radii, durations and shadows come from `--x-*` custom properties
  ([references/tokens.md](references/tokens.md)). Never write a hex value, `rgb()` or a pixel spacing in app code.
- **The accent has three roles.** `--x-fill` (gradient, with `--x-on-fill` text) fills primary buttons and checked
  controls. `--x-accent` colours text, links, focus rings and thin marks. `--x-brand` is the logo gradient, which is
  decorative only and never sits under text. Do not swap them: only those pairs are contrast-tested.
- **Layers.** The design system lives in `@layer x`. Declare `@layer x, app;` and put the app's CSS in `app` (or
  leave it unlayered): it always wins without `!important`.
- **Accessibility is WCAG 2.2 AA, always** ([references/accessibility.md](references/accessibility.md)). Visible
  focus, 24 px targets (44 px on touch), colour never alone, labels on every control, names on icon buttons.
- **Motion** ([references/motion.md](references/motion.md)). Animate only `opacity` and transforms, opt in to spatial
  motion with `prefers-reduced-motion: no-preference`, and use the Xantoom ease and durations.
- **Every language** ([references/i18n.md](references/i18n.md)). Use logical properties, no text in CSS or
  components, RTL and CJK tested, and dates and numbers formatted with `Intl`.
- **Every screen** ([references/responsive.md](references/responsive.md)): 320 px phones to 8K, ultra-wide and
  square. Layouts adapt to their container, not to device names.
- **Browsers** ([references/browsers.md](references/browsers.md)). Core features reach about 90 % of users, and
  enhancements must degrade gracefully. No polyfill without a reason recorded in that file.
- **Icons over words** when the meaning is clear, always with an accessible name.
- **Every clickable thing shows a pointer**, with no exception: links, buttons, labels, options, rows, cards, a
  file input's own button, anything with a click handler. The reset covers native controls, roles, `popovertarget`
  and `commandfor`; an app's own clickable element gets `cursor: pointer` in its CSS. A disabled one shows
  `not-allowed`, never the arrow.
- **Performance first.** No `transition: all`, no animated layout properties (accordion height is the one
  exception), `content-visibility` for long lists, and no blur filters on large surfaces.
- **Native first.** Build on the platform (`<dialog>`, `popover`, `<select>`, radios) and this design
  system's classes. Add an interface library (React Aria and the like) only where the platform still lacks the
  behaviour (accessible drag and drop, a virtualised tree), and say why in a comment. A combobox and a select are
  the design system's (`Combobox`, `Select`).
- **Reorganise, do not stack.** When room runs out, a component changes its layout instead of wrapping: secondary
  settings fold behind one button, the main action becomes an icon, the search takes the width. Key it to its
  container (`@container`), so it also holds in a narrow panel on a wide screen. No wasted space at any width.
- **Favicons served right.** Link the icon with a content hash (`/favicon.svg?v=<8 hex of its SHA-256>`) and serve it
  with its type (`image/svg+xml`): without the type the browser ignores it and keeps another app's icon from the
  same port; without the hash it keeps an old one.
- **No local copies.** An app never keeps its own version of a component the design system has (a tooltip, a
  dropdown, a settings row, a number field). It may wrap one to adapt its props to the app's data, never to restyle
  or re-implement it. When the component lacks something, propose the change for the design system instead of
  forking it; when an app already holds a copy, replace it with the design system's at the next migration.
- **Labels read as headings.** A label over its text (a term, a field's caption, a card's section) is the text's
  colour and bold, the text under it muted, close to it; groups stand further apart than a label from its text. Use
  `x-dl`, and `x-card-head` for a card's title row. No small uppercase grey labels or stacked eyebrow text above
  headings.
- **Craft, no AI slop** ([references/craft.md](references/craft.md)). No decorative status dots on static labels, no
  middle-dot (`·`) soup of unlabelled values or buzzwords, no raw emojis or sparkles (`✨`) as UI icons, no filler
  subtitles that restate the heading, no glow blobs or gradient text, no hover lift on non-interactive cards, no
  cookie-cutter three-card icon grids and no fabricated metrics or buzzword copy. Keep heading casing consistent and
  design empty, loading and error states alongside the filled one.
- **Restraint.** Six type sizes (`xs`, `sm`, `md`, `xl`, `3xl`, `5xl`), seven spaces (4, 8, 12, 16, 24, 40,
  64 px), one accent. Space shows the structure: tight inside a group (a label and its text: 4 px), wider between
  groups (24 px), widest between sections (40 to 64 px). Empty space is allowed; do not fill it.
- **Fewer boxes.** A card holds one object the user acts on; text, settings, samples and key facts sit on the page.
  Never a card in a card, never a coloured side stripe on a card, callout, toast or list item (a tint or an icon says
  the tone), no gradient or shadow for decoration, no icon tile above every heading. Items in a grid keep their own
  height (`data-stretch` only for true peers).
- **Real content, phone first.** Design with the app's real words and numbers, never lorem ipsum or "Item 1", and
  check the result at 360 px wide before the desktop.
- **Charts and categories use the series.** `--x-series-1` to `-6` (or `data-series`), in order, never the accent
  or the status colours for data. A seventh category groups the rest as "Other"; the legend names each in words.
- **Ask, do not confirm().** A destructive or lasting choice asks through `useConfirm()` (or an alert dialog), the
  verb on its button; never the browser's `confirm()` or `alert()`.
- **Theme contrast.** An app with its own themes runs `bunx xantoom-design contrast <themes.css> --theme <app>` in its
  tests or CI (`--prefix <app>` when it names some colours itself, `--ground <name>` for each ground of its own): text
  pairs reach 4.5:1 and interface colours 3:1 in every theme. It checks the `data-x-accent` zones in the file too.

## Adding the design system to a project

The CSS goes in the project; this skill stays on the machine (`bunx github:Xantoom/xantoom-design skill` installs or
updates it). A project never holds a copy of the skill.

```sh
bun add github:Xantoom/xantoom-design#v0.17.0
```

```css
@layer x, app;
@import "xantoom-design/css";
@import "xantoom-design/themes/vexode.css";
```

A site that uses only some components imports `xantoom-design/foundation` (tokens, reset, base, layout, motion
and utilities, about 4 KB brotli) plus their families, `xantoom-design/components/<family>.css` (`actions`, `forms`,
`content`, `feedback`, `navigation`, `overlays`, `extras`; a toast's close button needs `actions`). Three families are
never in the full stylesheet: `data` (toolbar, facets, tree, long rows, chart legend), `media` (a player) and `prose`
(heading anchors, external links, code blocks). The skip link is in the
foundation: every page has one.

A React and Tailwind app uses the design system's components through `xantoom-design/react` and its tokens through
`xantoom-design/tailwind.css`: never a second button, menu, field, tooltip or dialog of its own, and never a colour,
radius, shadow or duration outside the tokens (Tailwind's palette is cleared; an app-only colour goes in the app's
own `@theme`, defined from `--x-*` tokens). See [references/components.md](references/components.md#react).

```css
/* Tailwind's preflight under the design system, its utilities over it. */
@layer theme, base, x, components, utilities;
@import 'tailwindcss';
@import 'xantoom-design/foundation';
@import 'xantoom-design/components/overlays.css';   /* and the other families the app's components use */
@import 'xantoom-design/themes/vexode.css';
@import 'xantoom-design/tailwind.css';               /* bg-surface, text-fg-muted, rounded-md, duration-fast… */
```

```tsx
import { Button, Dialog, Menu, MenuItem, TextField, Tooltip } from 'xantoom-design/react';
```

```html
<meta name="color-scheme" content="light dark">
<script type="module">import { enhance } from 'xantoom-design/js'; enhance();</script>
```

Fonts: self-host Inter and JetBrains Mono (both under the OFL, so commercial use is allowed), with
`@fontsource-variable/inter/opsz.css` and `@fontsource-variable/jetbrains-mono/wght.css`. Inter's optical-size axis
follows the font size (`font-optical-sizing: auto`, set by the base): open text design in small sizes, tighter
display design in titles, as Apple's SF Text and SF Display. The stacks fall back to system fonts.

## A new app or site

Follow [references/new-app.md](references/new-app.md): reserve a hue in the registry, write
`tokens/themes/<app>.tokens.json`, run `bun run check` (the contrast tests must pass in both modes), then draw the
logo with the shared grammar.

## Growing the design system

The design system grows with the apps. When work in a project produces something useful beyond that project (a
component, a token, a motion pattern, an accessibility or i18n rule, a browser fix), propose to the user that it be
moved into xantoom-design, with a short description of what would change there. Do it only after they agree. Keep
project-specific UI in the project, written with the tokens.

## Where things are

| Need | File |
| --- | --- |
| Token names and meaning | [references/tokens.md](references/tokens.md) |
| Markup for each component | [references/components.md](references/components.md) |
| Accessibility checklist | [references/accessibility.md](references/accessibility.md) |
| Motion | [references/motion.md](references/motion.md) |
| Languages, RTL, CJK | [references/i18n.md](references/i18n.md) |
| Screen sizes | [references/responsive.md](references/responsive.md) |
| Browser support policy | [references/browsers.md](references/browsers.md) |
| Craft and anti-slop rules | [references/craft.md](references/craft.md) |
| New app: theme, logo, registry, CSS weights, lint | [references/new-app.md](references/new-app.md) |
| Moving an existing app, and its pitfalls | [references/migrating.md](references/migrating.md) |
