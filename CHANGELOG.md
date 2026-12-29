# Changelog

## 1.0.1

Added:

- `dist/tokens.css` (`xantoom-design/tokens.css`): pure standard CSS tokens without Tailwind v4 at-rules, for Astro and non-Tailwind static sites.

## 1.0.0

Refocused `xantoom-design` as a lightweight, performance-first design layer on top of **shadcn/ui (Base UI + Tailwind CSS v4)** for React apps, and pure CSS tokens + logos for static/Astro sites.

Added:

- `dist/base.css`: Catppuccin Latte/Macchiato + Geist mapped directly onto standard shadcn/ui CSS variables (`--background`, `--card`, `--primary`, `--sidebar`, `--border`, `--radius`, etc.) with `@theme inline` and `@custom-variant dark`.
- `dist/themes/{xantoom,vixion,vixely,vexode,all}.css`: compact per-app shadcn/ui theme overrides (hue, radius scale, picture ratio, brand gradients).
- `registry.json` and `registry/` (`brand-mark`, `theme-toggle`, `status-page`, `confirm-dialog`, `toaster`) built on `@base-ui/react` + Tailwind v4, published at `/r/{name}.json`.
- `setTheme()`, `cycleTheme()`, and `subscribeTheme()` in `xantoom-design/theme.js`.

Removed:

- Custom CSS component library (`src/components/*`), custom React wrappers (`src/react/*`), `xantoom.js`/`extras.js`, `lint`/`audit`/`migrate` CLI subcommands, and the Sentier demo site. Existing apps pinned to `v0.30.x`–`v0.34.0` remain unaffected via git tags.

## 0.34.0

Every page of the showcase, redone: it says what it is, shows the thing itself at work, and stops early.

Added:

- `components/app.css`, the frame of an app with several pages: `x-app`, `x-app-side` (a column, a drawer on a phone),
  `x-app-panel`, `x-app-bar` (where one is, a field in its middle) and `x-app-account`.
- What makes one page better than another, in the art direction: five things to do and a question to test each.

Changed:

- Front page, plans, article, news, sign in, first day, table, detail, form, overview, members, settings, not found and
  offline. The gallery keeps its layout, in the frame.
- Rows one acts on (members, settings) share one card; what one reads still has none.
- The catalogue shows each component on its own sheet.
- `x-site-name` moves from the `site` family to `navigation`, as the app's frame uses it too.

Fixed:

- A wide table or a row of tabs no longer fades its first edge before one has scrolled: its first column looked cut.

**In apps:** An app that imports `components/site.css` or `app.css` without `navigation.css` adds it, or its name loses its
style. Nothing else to change: the frame is for an app with several pages, and none takes it without being asked.

## 0.33.0

The showcase is the pages every app ends up needing, not the apps' own.

Added:

- Neutral page types in the demo, all for one made-up hiking journal: front page, plans, article, news, sign in, first day,
  gallery, table, detail, form, overview, members, settings, not found, offline. The home shows them in the theme of any app.
- Lint `retired` finds the names removed below.

Changed:

- The catalogue shows each component once, a row each, by what it is for.
- The skill starts from an app's existing page: the page types are for a page it does not have yet.

Fixed:

- A list in an `x-stack` no longer adds the browser's margins to the gap.
- On a narrow phone, a site's name gives way to any worded button of the bar, not only the primary one: it was cut.
- A heading reached by a link no longer touches the bar above it.
- The picture of an `x-figure` has rounded corners, like every other.

Removed, as no app used them: `x-chat`, `x-shell`, `x-split`, `x-grid`, `x-state`, `x-file`, `x-card-link` (with the card's
`data-interactive`), `x-mono`, `x-scrollbar-none`, `x-surface`, `x-raised`, and React's `BackToTop` (`x-to-top` stays). The
apps' pages and the font menu leave the demo.

**In apps:** Nothing to change for the apps of today; a negative margin that made up for a list's own in an `x-stack` can go. If one of the removed names is found by the lint, its message says what
to write instead.

## 0.32.1

Fixed:

- Vixely and Vexode have the signature's grounds and text again: 0.32.0 tinted them. Every app shares the same ones.

**In apps:** Take this version rather than 0.32.0. Nothing to change.

## 0.32.0

The art direction starts from an approved page, and the showcase is whole pages rather than a catalogue.

Added:

- `components/library.css`: things known by their picture. `x-gallery` and `x-picture-card` (`x-picture`, `x-mark`,
  `x-picture-act`, `data-off`), `x-list-head` (the count, removable filters, quiet tools), `x-live-count`, `x-meter`,
  `x-meter-button` and `x-shares`. Not in the full stylesheet.
- React: `AppBar`, `ListHead`, `Chip`, `Gallery`, `PictureCard`, `Mark`, `Meter`, `Shares`, `MenuCheck`; `Avatar live`,
  `Popover hover`, `SearchField fold`.
- `x-on-air`: a person on air, a ring around their picture. `x-search data-fold`: a magnifier that opens into the field.
  `x-site-header` takes one field in its middle (`data-middle`). `x-container data-width="wall"` and `"full"`.
- `data-hover` on a popover's button: the panel also opens under the pointer. `glide()` in `extras.js`: sorted or filtered
  cards travel to their new place.
- Tokens `--x-live` and `--x-on-live`; `--x-picture-ratio`, the shape of an app's pictures.
- Lint: `eyebrow` (a label above a title), `pure-ground`, `halo`, `tab-link`.
- Whole pages in the demo: a library, a channel, an editor, a codex. The home shows them all; the catalogue moved to
  `/components`.

Changed:

- A theme may tint the grounds and the text: Vixely's are nearly grey, Vexode's take the colour of the sea.
- `x-live` is in sentence case and takes `--x-live`.
- Lint `dot-soup` finds a single dot between two facts, not only a row of them. A page's title keeps its own.
- The skill is shorter: it starts from a page to look at, then twenty rules.

Fixed:

- `x-options` no longer pushes a 320 px screen sideways: a long choice takes two lines.

**In apps:** Follow the lint. A wall of cards of the app's own becomes `x-gallery` and `x-picture-card`; a filter bar becomes
`x-list-head` with menus; a red of the app's own for what is on air becomes `--x-live`. Delete the local copies of these.
Vixely and Vexode: look at each screen on the new grounds, and set `<meta name="theme-color">` to the new `--x-bg`.

## 0.31.2

Fixed:

- In a menu whose items end with a value (`data-detail`), checking one no longer moves its value: the check has its
  place before it shows.
- A tooltip that repeats its trigger's words shows when an ellipsis or a line clamp cuts them. It stayed hidden, as if
  they could be read whole.

**In apps:** Put the whole text in `data-tip` on what may be cut, and delete the code that measured it first. Delete
local margins that kept a menu's values in line.

## 0.31.1

Fixed:

- `x-file` takes the width of what holds it: with the larger text of 0.31.0, it pushed a 360 px screen sideways.

**In apps:** Nothing to change.

## 0.31.0

Changed:

- An interface reads at 16 px (`--x-text-md`), no longer 14: buttons, fields, labels, menus, tabs, tables, navigation,
  toasts. Hints, errors, tooltips, table heads and second lines go from 12 to 14 px (`sm`), the titles of cards,
  settings and empty states to 18 (`lg`). 12 px (`xs`) is left to badges, counts and live marks. A small button
  (`data-size="sm"`) keeps 14 px.
- The logo's gradient (`--x-fill`) marks what is active, beyond the primary button: the selected tab, the current page in
  `x-site-header`, a switch that is on, progress. Checkboxes, radios, ranges and counters keep one solid colour.
- Vixion's accent is its logo's orange (`#b14305` light, `#ffb08a` dark) in place of pink, its solid fill `#ffa574`.

Added:

- Lint `small-text`: 12 px outside the components that own it, and 14 px on text that is not a muted detail.

**In apps:** Delete `body { font-size: var(--x-text-sm) }`, then follow the lint: `text-sm` becomes `text-md` (or
nothing, once inherited) unless the text is a muted detail, and `text-xs` becomes `text-sm`. Look at every screen,
narrow ones first: buttons, menus and tables are wider. Delete local gradients drawn under a tab or a current link.

## 0.30.2

Changed:

- Scroll bars ([responsive.md](skills/xantoom-design/references/responsive.md)): on Windows, Chrome and Edge keep room
  for a page's bar beside it, and no CSS can lay it over the content. A frame with a side bar and a panel scrolls inside
  the panel, which keeps that room on its own surface; the page itself keeps none. Room kept on the root showed as a
  bare strip beside the panel, wider than its other margins.

**In apps:** An app with a side bar and a panel removes `scrollbar-gutter: stable` from `:root` / `html`, gives the
frame the window's height (`block-size: 100dvh`), and lets the panel's content scroll (`overflow-y: auto;
scrollbar-gutter: stable`). On a phone, where the frame is one column, the page scrolls again. A router that restores
the scroll position is pointed at that element. A page of one ground from edge to edge changes nothing.

## 0.30.1

Fixed:

- `xantoom-design lint` (and the audit) finds `Card`'s `flush`, gone since 0.24.0, wherever it stands in the tag, and a
  removed React part (`DurationField`, `Tree`, `ContextMenu`…) imported over several lines. Both broke an app's build
  after an update the audit had called clean.

**In apps:** Nothing to change. Run `bunx xantoom-design lint` after updating: what it now finds was already broken.

## 0.30.0

Changed:

- The primary button wears the logo's gradient again (`--x-fill`, `--x-fill-1..3`), the same in light and dark, so
  the interface carries each app's identity. Checked checkboxes, radios and switches, ranges, progress bars and
  counters wear one solid colour of the logo (`--x-fill-solid`, new). Reverses 0.24.0's "the gradient belongs to the
  logo alone".
  - xantoom.dev: `#ff5a2c → #ff7a21 → #ffae1a`, solid `#ff7a21`, dark ink.
  - Vixion: `#ffd36e → #ffa574 → #ff94bf`, solid `#ff94bf`, dark ink.
  - Vixely: `#2c66f5 → #5a4dff → #8f42ff` (the logo's ends a little deeper, so white reads at 4.5:1), solid `#5a4dff`,
    white ink in both themes.
  - Vexode: `#1aa38f`, solid (no ink reads along its navy-to-teal logo), dark ink.
- Tailwind: `bg-fill-solid`.

**In apps:** Update, then look at every screen: primary buttons are the logo's gradient and checked controls its
colour, in light and dark. A local style that painted a control with `--x-fill-2` or `--x-fill` can use
`--x-fill-solid`. A zone with `data-x-accent` stays flat. An app's own theme adds `--x-fill-solid`.

## 0.29.0

Changed:

- Long reading is larger: `--x-text-lg` (18 px, Tailwind `text-lg`) is back, and `x-prose` sets it, so an article,
  docs or a changelog read at 18 px. Interfaces stay at 14 px (`sm`) and text to read in them at 16 px (`md`).
- The root size is the user's own (`100%`): it no longer grows with the window past 1600 px. Every size follows the
  browser's zoom and text setting alone, in whole pixels at 100 % (12, 14, 16, 18, 20, 30, 52).
- Lint `removed` no longer flags `--x-text-lg` or `text-lg`.

**In apps:** Nothing to change. A text column in `x-prose` grows from 16 to 18 px: delete any local font size set on it
to make it larger. On a screen wider than 1600 px, every size is a little smaller than before (up to 7 % at 2560 px).

## 0.28.1

Fixed:

- The Vixeeny logo is back (`brand/vixeeny.svg`, `vixeeny` in `brands` and React `Brand`): xantoom.dev shows it on
  its project page from `xantoom-design/brand/`, and would have failed to build without it. Vixeeny's theme stays
  removed; only its logo lives here.

**In apps:** Nothing to change.

## 0.28.0

Removed:

- Vixeeny: a native Windows program that never used the design system. Its theme (`themes/vixeeny.css`,
  `data-x-theme="vixeeny"`), its logo (`brand/vixeeny.svg`, `vixeeny` in `brands` and React `Brand`), its row in the
  app registry and art direction, and its native exception in the skill are gone. Lavender is a free hue again.

**In apps:** Nothing to change: no app used the Vixeeny theme or logo from here.

## 0.27.0

Changed:

- Geist and Geist Mono are the signature's fonts again, in place of Google Sans Flex and Google Sans Code: compared
  side by side in the demo with Google Sans Flex, Inter, IBM Plex Sans, Figtree, Manrope, Atkinson Hyperlegible Next,
  the system's font and the browser's, Geist read best. Arial waits in its place, scaled to its metrics (`Geist
  Fallback`), so the text does not reflow when it arrives.
- Each app's own roundness of the letters goes with Google Sans Flex: `--x-round` and the themes' `shape.round` are
  removed. An app's theme is its hue and its radius.
- Lint `old-font` now finds Google Sans Flex and Google Sans Code (packages, file names, family names), `--x-round`
  and the `ROND` axis, as well as Inter and JetBrains Mono.

Fixed:

- A scrollbar's thumb vanished under the mouse: Chromium parses `::-webkit-scrollbar-thumb:is(:hover, :active)` but
  never matches it. Each state is its own selector, and a test forbids `:is()` and `:where()` after a scrollbar
  pseudo-element. The page's own bar stays while the mouse is on it or at the edge, and fades once it leaves.

Added:

- The demo's "Aa" menu compares fonts on every page: Geist, Google Sans Flex, Inter, IBM Plex Sans, Figtree, Manrope,
  Atkinson Hyperlegible Next, the system's font and the browser's.

**In apps:** Replace `@fontsource-variable/google-sans-flex` and `@fontsource-variable/google-sans-code` with
`@fontsource-variable/geist` and `@fontsource-variable/geist-mono` (`bun add -d --exact`), import
`@fontsource-variable/geist/wght.css` and `@fontsource-variable/geist-mono/wght.css`, and rename any preloaded or cached
file to `geist-latin-wght-normal` and `geist-mono-latin-wght-normal`. Delete any use of `--x-round` or the `ROND` axis.
`bunx xantoom-design lint` lists each place.

## 0.26.1

Fixed:

- A control with an `id` in the sticky bar (a select, a menu button) scrolled the page up a little every time it was
  pressed: focus coming back to it honoured the 64 px scroll margin every `[id]` has so a linked target lands clear of
  the bar. That margin is now off inside `x-site-header`, dialogs, popovers and anything marked `data-x-pinned`.

**In apps:** An app with its own sticky or fixed bar (not `x-site-header`) adds `data-x-pinned` to it.

## 0.26.0

Added:

- `x-chat` (data.css): a chat as people read one beside a video, newest last and one line per message. The time is
  quiet with figures that line up, badges (`x-chat-badge`) sit before the name, the name is bold in its person's colour
  through `x-readable`, and the words wrap under the time. Emotes are images in the words, a line and a half tall. No
  bubbles and no avatars. The app writes the colon after the name, as its language does.
- The demo's chat example uses it, with times, badges and real-looking messages.

**In apps:** Nothing to change. An app that shows a chat (Vixion's recordings) can replace its own list with
`<ol class="x-chat">` and delete the local styles for it.

## 0.25.1

Fixed:

- React `BackToTop` no longer hides the page's scrollbars in an app that never calls `enhance()`: the button waits on
  its own attribute (`data-x-wired`), set by the script or by React.
- A box that scrolls sideways shows it with its bar hidden: a wide table (`x-table-scroll`), like the tabs, fades the
  edge that has more beyond it.
- The page's own bar shows while the mouse nears the edge, so it can be found and dragged.
- `toast()` warns in the console when its close button has no name (`closeLabel` or `data-close-label`).

Changed:

- What is chosen looks the same everywhere: a pressed button, a pressed chip, a checked option, a selected table row and
  the current `x-navlink` take `--x-chosen` (and `--x-chosen-edge` where they have a border), their text in the text
  colour and their icon in the accent.
- Whatever cannot be used fades by `--x-disabled` (0.5), instead of five values from 0.35 to 0.55.
- `x-chip` is as tall as a small button and an option group, on the raised ground with the control edge, so they line
  up in one toolbar.
- Reduced motion shortens panels and view transitions to `--x-duration-fast`; tests hold transitions to the duration
  tokens and the disabled fade to `--x-disabled`.
- The demo lays out its React section like the rest, and says what the right-to-left preview shows.

**In apps:** Nothing to change. A local tint for a selected or current item can become `var(--x-chosen)`, and a local
disabled opacity `var(--x-disabled)`.

## 0.25.0

Shapes and quieter details, from a look at every component side by side.

Changed:

- Three radii by role, times the theme's radius: 8 px for controls (buttons, fields, lists, tabs, menu items, chips),
  12 for blocks (cards, menus, tables, code, callouts, toasts), 16 for windows (dialogs, sheets, the palette), and 4 for
  marks inside them (a checkbox, a key, a badge, a flag). `--x-radius-xs` is new; `--x-radius-xl` is gone. Themes tilt
  them from 0.85 (Vexode) to 1.15 (Vixion), no longer 0.7 to 1.2. A test holds `src/` to these.
- Buttons take the control radius instead of a pill, so a button and the field beside it match. A secondary button
  stands on the raised ground with a thin edge.
- Scrollbars show only when of use: while their box scrolls, under the pointer, or with the keyboard inside it. At rest
  the page has no bar beside it. The thumb stays inside the box's rounded corners. Without the script, or with more
  contrast asked, they always show.
- A select's list is the same list as every menu: smaller text, a hover ground instead of a ring, the check at the end
  in the accent. A search field at the top of a menu stays in view and keeps clear of its edges.
- Footer links are underlined under the pointer and the keyboard.

Added:

- `.x-to-top` (site.css) and React `<BackToTop label>`: the way back to the top of a long page, fixed in the end
  corner, shown once the page has scrolled two screens. A press goes up and gives the keyboard back to the top.
- Lint `old-radius`: `--x-radius-xl` and Tailwind's `rounded-xl` and larger.
- The demo catalogue is sorted by family, with a table of contents, a caption over each example, and the empty,
  loading and failed states side by side. The sign-in page is centred, and every page has the way back to the top.

**In apps:** Replace `--x-radius-xl` with `--x-radius-lg`, and Tailwind's `rounded-xl` / `rounded-2xl` with
`rounded-lg` (`bunx xantoom-design lint` lists them); a radius set by hand on a component goes. Remove any local
override that made buttons pills or gave them an outline. Long pages can add
`<a class="x-to-top" href="#" aria-label="…" data-tip="…"></a>` after their footer (React `<BackToTop label>`).
Scrollbars hide at rest once `enhance()` runs: delete local code that hid them.

## 0.24.1

Fixed:

- `x-site-footer[data-line]`: a row of many links wraps instead of running past the edge of a phone.

Added:

- The demo has a page for each kind of screen, each in the theme of the app it belongs to: a list and its detail
  (Vixion), settings (Vixely), an admin (Vexode), sign-in (Vixely), a changelog (xantoom.dev), pricing (Vexode),
  offline (Vixion) and page not found (xantoom.dev). The catalogue links to them.

**In apps:** Nothing to change.

## 0.24.0

A new signature, drawn from what the apps are and from fewer, quieter defaults.

Changed:

- Grounds, text and hues start from Catppuccin: Latte in light (`#e6e9ef`, text `#474a62`), Macchiato in dark
  (`#181926`, text `#cad3f5`). Dark stays a blue-grey and the text is never pure white, so reading leaves no glow in
  the eyes. Status colours and chart series take the Catppuccin hues, nudged to 4.5:1.
- Google Sans Flex and Google Sans Code replace Geist and Geist Mono. Each theme sets the roundness of the letters
  (`--x-round`, the font's `ROND` axis): xantoom.dev 100, Vixion 60, Vixeeny 40, Vixely 20, Vexode 0.
- Each theme takes one Catppuccin hue: peach (xantoom.dev), pink (Vixion), teal (Vexode), blue (Vixely), lavender
  (Vixeeny). The fill is that solid colour under the ink that reads on it; the gradient is the logo's alone.
- Every button is a pill. Secondary buttons are a tint of the text colour, without an edge; a pressed toggle takes a
  tint of the accent. Radii are 8, 12, 16 and 24 px, times the theme's radius (0.7 to 1.2).
- `x-empty` and `x-status-page` (React `StatusPage`, `ErrorPage`) align to the start, with a small icon; the error code
  is a quiet line, no longer spaced capitals in the accent.

Removed (no app used them, or one alone):

- `x-enter`, `x-stagger`: content no longer fades or rises in by itself.
- `x-stats`, `x-stat`, `x-delta` and React `Delta`: a figure is said in a sentence, a column or a chart's title.
- `x-card[data-flush]` and `Card`'s `flush`: a table is a section with an `x-card-head`, not a box with a title bar.
- React `Tree`, `ContextMenu`, `AvatarStack`, `DropZone`, `DurationField`, `FacetFilter`; `data-context-menu`;
  `x-tree`, `x-facet`, `x-avatars`, `x-chart-tip`, `x-banner`, `x-breadcrumb`, `x-pagination`, `x-button-group`,
  `x-scrubber`, `x-toc` and `contents()`, `x-lightbox`, and the media family (`components/media.css`: `x-player`,
  `x-volume`).

Added:

- Lint: `entrance` finds content that enters by itself (`staggerChildren`, `whileInView`, `slide-in-from-*`, delays
  counted per item); `retired` finds what this version removed; `old-font` now finds Geist too.

**In apps:**

- Fonts: remove `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`, add
  `@fontsource-variable/google-sans-flex` and `@fontsource-variable/google-sans-code`, import `google-sans-flex/rond.css`
  and `google-sans-code/wght.css`, and rename any preload or service worker entry to `google-sans-flex-latin-rond-normal`
  and `google-sans-code-latin-wght-normal`.
- Delete `x-enter`, `x-stagger` and any entrance of the app's own (the lint's `entrance` rule lists them).
- Replace `<Card … flush>` and `x-card data-flush` with `<section>`, its `<header class="x-card-head">` and the table.
- Replace `x-stats` tiles with a sentence above the table or a column (Vexode's admin). A trend becomes words in it.
- An app that used a removed part copies it from `v0.23.1` into its own layer, under its own prefix: React parts from
  `src/react/` (`data.tsx`: `Tree`, `FacetFilter`; `content.tsx`: `Delta`, `AvatarStack`; `controls.tsx`: `DropZone`,
  `DurationField`; `menu.tsx`: `ContextMenu`), classes from `src/components/` (`content.css`: `x-toc`, `x-lightbox`,
  `x-delta`, `x-avatars`; `data.css`: `x-tree`, `x-facet`, `x-chart-tip`; `extras.css`: `x-stats`, `x-scrubber`;
  `feedback.css`: `x-banner`; `navigation.css`: `x-breadcrumb`, `x-pagination`; `media.css`), `contents()` from
  `src/extras.js`. Vixely: `DurationField`. Vexode: `FacetFilter`, `Delta`. xantoom.dev: `x-toc`, `contents()`,
  `x-lightbox`.
- Delete colours, radii or outlines the app set to look like the old buttons, and check its own colours on the new
  grounds: `bunx xantoom-design contrast <themes.css> --theme <app>`.

## 0.23.1

- `xantoom-design lint <path>` lints every interface file under the path, even one git ignores (a scratch page, an
  excluded folder). It checked none of them and said `0 files`.

**In apps:** Nothing to change.

## 0.23.0

Fixes:

- React `Combobox`: a form received the label typed in the field instead of the chosen value; the hidden input now
  carries `name` and the value. A remote search (`onQuery`) no longer loses the chosen label when its options change.
  The arrow keys skip disabled options, Tab takes the active option only after something was typed, and `onClear` says
  the field was emptied and left.
- React `Select`: `required` now holds the form back with the browser's own message, and the field turns red once
  touched, like a native one. `placeholder` shows, muted, while nothing is chosen. The button is a `combobox` named by its
  label alone, with `aria-required` and `aria-controls`.
- React `NumberField` and `numbers()`: a percentage, a currency or a unit typed back (`12 %`, `1 284,50 €`) reads as its
  number again; it gave nothing. Every field, `Delta`, `FacetFilter` and `ColorPicker` now format in the page's language
  (`<html lang>`), not the browser's.
- React `Slider`: `onCommit` runs once, and only when the value moved.
- React `Button`: a busy button no longer runs its `onClick` a second time.
- React `Tabs` and the script no longer both wire the same tab list.
- Tooltips stay while the pointer is on them, so their text can be read and selected (WCAG 1.4.13).
- `x-readable`: at least 4.5:1 on every ground, light and dark (it fell to 2.9:1 in light).
- Small buttons (`data-size="sm"`) and the banner's close button get a 44 px target on touch screens.
- `.x-check` and a fieldset's legend take the `sm` step, like every other label.
- A menu with many items never runs off the screen.
- `x-stats`: the trend is a second `<dd data-trend>`; a `<span>` there broke the list for screen readers.

Added:

- Submenus: a `MenuItem` with `items` in React, or an item with `aria-haspopup="menu"` and `popovertarget` followed by
  its own `.x-menu`. A click, a short hover, Enter or the right arrow opens it beside its item; the left arrow goes back.
- Context menus: `data-context-menu="<menu id>"` opens that menu at the pointer on a right click or a long press;
  React `ContextMenu`.
- Typing in a menu moves to the item that starts with those letters; Tab closes the menu.
- `toast()` takes one `action` (`{ label, onSelect }`), such as "Undo". Toasts show their tone's icon.
- React `Tree`: renaming in place (F2, a double click, or `renaming` from a menu), moving rows by dragging or with Alt
  and the arrows (`onMove`), letters going to a name, open folders kept by the app (`expanded`), buttons at a row's end
  (`actions`), and only the rows near the screen drawn.
- Tailwind: `on-accent`, `series-1` to `series-6` and `on-series` colours.
- Lint: `stat-trend` finds a trend in a `<span>`; `removed` finds `x-reveal`, `x-pressable` and `x-cq`.

Removed:

- `x-reveal` (the arrival animation that `references/motion.md` already ruled out), `x-pressable` (buttons already answer a
  press) and `x-cq` (one declaration).

**In apps:**

- Replace `class="x-cq"` with `container-type: inline-size` (Tailwind: `@container`), and remove `x-reveal` and
  `x-pressable`. `bunx xantoom-design lint` finds them.
- In `x-stats`, turn `<span data-trend>` into `<dd data-trend>`.
- A `Combobox` inside a form: the server now receives the value, not the label. A `Select` that must be filled takes
  `required` (and `placeholder`), and loses the app's own check.
- Delete a local "undo" toast, submenu, context menu or tree renaming: use `toast({ action })`, `MenuItem items`,
  `ContextMenu` and `Tree onRename / onMove`.
- A number shown with `toLocaleString()` without a locale: pass the page's language.

## 0.22.0

- Weights: medium is 500 (it was 550, as thick as another font's semibold) and bold 600 (it was 680). The browser's own
  bold (`<b>`, `<strong>`) is the bold of the interface, no longer a fourth weight.
- Sizes: 12, 14, 16, 20, 30 and 52 px (they were 13, 15, 17, 22, 32 and 52). `md` is now exactly the size of text without
  a class, so no page shows two sizes a pixel apart.
- The root size is the user's own up to a 1600 px window, then grows as before (it already grew at 800 px).
- Lighter by default: navigation links other than the current one, column headings, trends and field errors are regular.
- `x-count`: its number takes the `xs` step.
- Tailwind: the weights outside the three are cleared (`font-semibold`, `font-normal`…); `font-regular`, `font-medium` and
  `font-bold` remain.
- Lint: `type-scale` also sees a size under 1 rem (`font-size: 0.875rem`), which it let through.
- Lint: `type-weight` refuses a weight outside the three, in classes and in CSS.

**In apps:**

- Replace `font-semibold` with `font-bold` on titles and key figures, with `font-medium` elsewhere, and `font-normal` with
  `font-regular`; a `font-weight` of its own takes a `--x-weight-*`.
- An app's interface sets `body { font-size: var(--x-text-sm) }`, and `md` on what is there to read.
- Delete the app's own root `font-size`.
- Look at every screen: text is about 6 % smaller, and what was bold everywhere may now be regular.

## 0.21.3

- React `Brand`, `Flag` and what draws them (`LanguageMenu`): real elements instead of `dangerouslySetInnerHTML`. On a page
  whose Content-Security-Policy has `require-trusted-types-for 'script'`, the browser refused them and the whole app
  failed with them. The drawing is the same.

**In apps:** Nothing to change. An app with that policy needs this version.

## 0.21.2

- React `Dialog`, `CommandPalette` and `useModal()`: in Chromium, the exit now plays in full. `onClose` came as it started,
  so the content, or the whole dialog when its parent mounts it on demand, vanished at once. It now comes once the exit
  has played, as it already did in the other browsers; a palette's item runs right after it.
- React `Popover`: the content stays through the exit too.
- `exited(element)` in the script: resolves once a closed element has finished its exit.
- A dialog, popover or menu on its way out takes no second press.
- `x-site-name`: the logo of React's `<Brand>` keeps its size and stays on the narrowest phones, like a plain `<svg>`.
- `x-site-footer`: two long links on two lines each no longer touch.

**In apps:**

- Delete what kept a dialog's content or mount alive by hand while it closed, where `onClose` alone led to the unmount.
- Delete the utilities that kept a `<Brand>` logo visible in `x-site-name`, and the app's own padding on footer links.

## 0.21.1

- Dialogs: what a long dialog holds for screen readers alone no longer makes the dialog itself scroll, its title with it.
- Dialogs: where the browser lacks `closedby`, a dialog that turns it to `closerequest` while open (a form with edits to
  lose) is no longer closed by a click outside.

**In apps:** Nothing to change.

## 0.21.0

- Dialogs: the title and the actions stay in place while long content scrolls between them, in every dialog and no longer
  in side sheets alone (`.x-dialog-body`, which React `Dialog` puts around its children).
- Dialogs: 16 px between a title and the content under it (8 px when a sentence follows), and a long title stops before
  the close button.
- `x-site-footer` in one line (`data-line`): its links wrap on the narrowest phones instead of running past the edge.

**In apps:**

- Move the submit button of a form in a `Dialog` from the form to `actions`, with `form={id}`: it stays in sight.
- In plain HTML, wrap what may outgrow the screen in `<div class="x-dialog-body">`.
- Pass `closedby="closerequest"` to a form dialog once something changed, so a click outside never loses the edits.
- Delete the app's own margins under a dialog's title, its own sticky dialog footers, and any `flex-shrink` added to the
  footer's links.

## 0.20.0

- `x-radios` and React `Radios`: one choice among a few that need a word each, a row per choice with what it does under
  its name and a short fact (a format, a size) at its end. A choice that cannot be picked shows a lock, and its line says
  why. `hideLegend` leaves the legend to assistive technology, under a title that already says it.
- Tailwind: `stage`, `sunken` and `sunken-strong` (`bg-stage`, `bg-sunken`…).
- Lint: `own-scale` finds an app's own text sizes (`--text-caption: 0.875rem`). `old-font` now finds the former fonts
  wherever they are named: a preload, a build script, a service worker, a config. `.mjs`, `.cjs` and `.mts` files are read.

**In apps:**

- Replace a hand-made list of radios with descriptions by `Radios` (`x-radios`), and delete it.
- Delete `--color-stage`, `--color-sunken` and `--color-sunken-strong` from the app's own `@theme`.
- Delete the app's own text scale and use the six steps; a page title takes `x-display`.
- Rename the former fonts in build scripts and service workers: a preload that names a missing file fails silently.

## 0.19.0

- Fonts: Geist and Geist Mono replace Inter and JetBrains Mono. The Latin file of the text font goes from 73 KB to 29 KB,
  the mono from 40 KB to 23 KB. Both are under the SIL Open Font License.
- The fallback (Arial, scaled) is measured again on Geist, so the text does not move when the font arrives. Titles are
  tightened by hand (`x-display` most), since Geist has no optical sizes.
- Greek now takes the system's font: Geist covers Latin, Vietnamese and Cyrillic.
- `x-site-header`: on a narrow phone with a worded action, the logo stands alone (its name kept for screen readers) instead
  of running under the menu button.
- Lint: `old-font` finds the packages of the former fonts.

**In apps:**

- Replace `@fontsource-variable/inter` and `@fontsource-variable/jetbrains-mono` by `@fontsource-variable/geist` and
  `@fontsource-variable/geist-mono`, import `wght.css` from each, and update any font preload and any `"Inter"` written in
  the app's own CSS.
- Drop what was tuned for Inter: its `font-feature-settings`, `opsz` settings, and letter spacing on titles.
- Look at buttons, tabs and table columns whose width was set by hand: Geist is slightly narrower in regular text.

## 0.18.0

- `xantoom-design lint`: checks an app's code against the rules a command can see (colours, sizes and spaces outside the
  tokens, side stripes, small capitals, gradient text, emojis, rows of dots, long dashes, slogan words, browser dialogs,
  removed names). Each message says what to write instead; `x-lint-ignore <rule>: <reason>` keeps an exception.
  `--json` and `--github` for tools and CI.
- `xantoom-design audit`: what a project has to change to follow the latest version, from the one it installs: the
  changes since, the rules it breaks, the files that redraw a component, the stylesheets it loads for nothing.
- `components/site.css` (new family): `x-site-header`, `x-site-name` and `x-site-footer`, the frame of every site. The
  links fold behind a menu button when the bar is short of room; the footer is in groups, or one line with `data-line`.
- `x-list`: ruled rows, for links or for terms and their text, in place of a grid of cards.
- Skill: rewritten around a three-line brief and a review on the rendered page. New references: the art direction and
  what each app decides, the voice in French and English, where to start for each kind of page, the review, and how to
  update a project. The component reference is split by family; the craft rules now sit in the lint, the art direction and
  the review.
- Removed: `--x-text-lg`, `-2xl`, `-4xl`, `--x-space-5`, `-8`, `-12`, `-24`, `data-gap="8"` and `"12"` on `x-stack`, and
  tooltips through `interestfor` (Chromium only; `data-tip` works everywhere). Tailwind's own sizes outside the six steps
  (`text-base`, `text-lg`, `text-2xl`…) no longer produce a class.

**In apps:**

- Add `xantoom-design lint` to the checks and fix its errors.
- Replace the removed names: space 5 by 4 or 6, 8 by 10, 12 and 24 by 16; text `base` and `lg` by `md`, `2xl` by `xl`, `4xl`
  by `5xl`; `interestfor` by `data-tip`.
- A site draws its bar and its foot with `x-site-header` and `x-site-footer`, and drops its own.
- A grid of identical cards that only holds links or facts becomes an `x-list`.
- Reread the home page, the empty states and the errors with the skill's voice and review.

## 0.17.0

- Text fields: `data-variant="inline"` on `.x-input` frames the field only on hover and focus, like the inline select,
  for rows of properties and inspectors. An invalid value still shows the danger border.
- Spinner: `data-size="sm"` (0.875rem), beside a line of small text; React `Spinner`'s `size="sm"` now has its style.

## 0.16.0

- React `LanguageMenu` (`label`, `languages`, `value`, `onChange`, `size?`): the one language switch of every app. The
  language icon on its button opens the languages (`{ code, name, flag }`), each with its flag and its own name in its
  own `lang`, the current one checked; the tooltip's second line names the current language. Without React, the same
  markup is in `references/components.md`.
- React `LanguagesIcon`: the language icon (a script sign over a Latin A), drawn like `SystemIcon`.
- Skill: the language switch is always this menu, never a flag or a globe on the button, nor a select.

## 0.15.1

- Menus: an item's second line (`.x-menu-text > small`) and its end value (`[data-detail]`) are now `--x-fg-muted`, as
  in the command palette. In faint grey they fell to 4.2:1 on the hover tint of the active or chosen item (a select's
  current option, dark mode). A test checks muted text on that tint on every surface.
- Command palette: the search field sets its placeholder to `--x-fg-faint`, like `.x-input`. Under Tailwind's
  preflight it took half the foreground instead (4.4:1 in dark mode).

## 0.15.0

- `.x-input` takes `data-size="sm"` (a dense toolbar or panel) and `data-size="lg"`, like a select's button.
- Answers in a description list (`dd`) wrap like paragraphs (`text-wrap: pretty`), so no word is left alone on the
  last line.
- `.x-badge`: the text is now 75 % of its tone and 25 % of the foreground. The tone alone fell under 4.5:1 on the
  badge's own tint (a series badge in dark mode reached 3.8:1). A test checks every tone and series on every surface.

## 0.14.0

- React `Combobox`: `onQuery(text)` lets the app do the search (a server, a database too large to hand over); it is
  called with each new text, and with an empty one when the search is left, and `options` are then shown as the app
  passes them, unfiltered. Options show their `icon`.
- React `Field` (and so `Combobox`): `hideLabel` keeps the label for screen readers only.

## 0.13.0

- React `ErrorPage` (`title`, `text?`, `code?`, `icon?`, `retryLabel`, `onRetry`, `children?`, `as?`): a `StatusPage`
  for error boundaries, with a primary retry button, a default warning triangle when `icon` is omitted, and optional
  secondary actions in `children`.
- Skill: craft and anti-AI-slop rules (`references/craft.md` and `SKILL.md`), covering decorative status dots, stacked
  eyebrows, middle-dot soup, filler card triplets, raw emojis as UI icons, ambient glows, hover theatrics on static
  elements, cookie-cutter icon grids and hollow microcopy.

## 0.12.1

- Side sheets: `.x-dialog-body` now shrinks and scrolls when the content is taller than the screen, so the actions
  stay in view (the sheet's `flex: none` on its children applied to the body too).

## 0.12.0

- React `Tabs` (`label`, `tabs: [{ id, label, panel }]`, optional `value` and `onChange`): `.x-tabs` with one tab
  stop, the arrow keys (mirrored right to left), Home and End; only the shown panel is drawn.
- React `Checks`: a few choices any of which may be ticked, `x-fieldset` with its legend, an `x-check` per option
  and a hint (what none ticked means).
- React `Delta` and `.x-delta`: a value against the period before as a signed percentage, up in success and down in
  danger (`invert` when less is better), in the app's words through `label`; inside `x-stat` it is the figure's line.
- `.x-badge[data-series]` takes its series colour without `data-tone`.
- React `VirtualRows`: `fit` makes the list as tall as its rows up to `--x-rows-max` (CSS `.x-rows[data-fit]`);
  `narrow: { columns, at }` rearranges a table under `at` pixels (640 by default) instead of scrolling sideways,
  `render` and `header` getting `true` to draw only those cells; `style` passes through.
- Side sheets (`data-variant="sheet"`) keep their title and actions in place and scroll `.x-dialog-body`; React's
  `Dialog` wraps a sheet's children in it.

## 0.11.0

- `xantoom-design/flags`: the languages' flags without React. `flag('fr')` returns the whole SVG (`x-flag`,
  decorative), `flags` lists the codes and `flagDrawing()` gives a flag's viewBox and drawing. React's `Flag` draws
  from it, so the drawings live in one place.
- `x-code-title`: a file's name, first in an `x-code` block, as a bar over the code that holds the copy button.
- `copies()` (extras.js): a section's anchor (`x-anchor`) with `data-copied` goes to its section and copies its
  address, then shows the copied state for two seconds (the success colour, and its second icon if it has two).

## 0.10.1

- React `SystemIcon`: the system theme’s icon (a circle half filled), so an app’s `ThemeCycle`, menu or setting
  no longer draws its own. The demo uses it.

## 0.10.0

- React `VirtualRows` draws a table too: `columns` (a `grid-template-columns`) makes each row a grid of cells that
  `render` returns (`role="gridcell"`, one `"rowheader"`), `header` adds the column headers, kept on top while the
  rows scroll and sideways with them, and `minWidth` makes it scroll sideways under that width. `rowKey` keeps a
  row's cells across a scroll. A control inside a row (a checkbox, a link) keeps its click and keys instead of
  running the row's action. CSS: `.x-rows[data-columns]` with `--x-columns`.
- React `FacetFilter`: `search` (`{ label, clearLabel, noMatch }`) adds a field that narrows a facet of more than six
  values, and `clearLabel` a button that unchecks them all.
- React `ThemeCycle`: with `value`, the app keeps the choice (its own palettes for light and dark): the button shows
  it and `onChange` gets the next one, without `theme.js` storing or applying anything.

## 0.9.9

- `tailwind.css`: the rule that makes an app's links inherit their colour sits in the design system's base layer
  instead of `components`, which came after the components: a link drawn as a primary button (or any component) had
  the surrounding text colour, dark on the dark gradient in a light theme. An app that copied that rule into its own
  CSS removes its copy.

## 0.9.8

- `xantoom-design/foundation` holds the layout classes (`x-container`, `x-stack`, `x-cluster`, `x-grid` and the rest
  of `layout.css`): a page built from the foundation and a few families had none of them. It weighs about 4 KB
  brotli (was 3.4).

## 0.9.7

- The public demo's first screen paints from the first round trip (about 14 KB): its HTML holds the rules that screen
  uses (about 9 KB brotli with the markup) and loads the full stylesheet without holding the paint; a French reader's
  paint still waits for it, so the page never shows in English first. The icons below the first screen move to the
  end of the page.
- new-app.md: why a first screen should fit in the first round trip, and how; the foundation's row no longer claims
  the layout classes, which only the full stylesheet has. No size budgets in the tests any more: the build prints
  each file's weight.

## 0.9.6

- `VirtualRows` renders again only when the first row in view changes, not on every scroll event.
- The tooltip's scroll listener does nothing while no tooltip is shown or pending, and the menus' placement fallback
  (browsers without anchor positioning) does its work once per frame and only while a menu is open.
- `contents()` (extras.js) writes `aria-current` only when the current section changes.
- `package.json` declares `sideEffects`: a bundler drops the React components and script functions an app does not
  import, and keeps the stylesheets and the theme head script.
- The demo loads its French only for French readers (preloaded early, so the page is French from its first paint),
  and builds its 2,000 lazy rows only when they come near: a third of the page's elements on load.

## 0.9.5

- Switching the colour scheme cross-fades the whole page over 420 ms (a view transition) instead of flipping from
  dark to light at once; even under reduced motion, since a fade moves nothing. The components' own colour
  transitions wait meanwhile, so the new page arrives whole. Browsers without view transitions switch at once.
- `themeCycle()` (and React `ThemeCycle`) does it; `switchTheme(choice)` in `theme.js` does it for an app's own
  control. `applyTheme()` stays for the first paint.

## 0.9.4

- `x-rows` (React `VirtualRows`) no longer stops the page scrolling: at its top or bottom the wheel passes to the
  page (it had `overscroll-behavior: contain`). A test keeps that setting to layers over the page.
- Motion where things changed abruptly: an opened folder's children come in (`x-tree`), the shown tab panel fades in
  and the selected tab's line spreads from its middle, the copy check pops in, and the hover of pagination, tree
  rows, facet values and long-list rows fades. New keyframes `x-pop` and `x-spread`; under reduced motion, a fade.
- The theme switch's system icon is a circle half filled (light or dark, as the device says), no longer a monitor.
  The reference gives its drawing.

## 0.9.3

- Menus, Select and Combobox lists and the command palette: a group's label is bold and muted (it was faint, like a
  disabled item), and a group stands further from the one before than an item from the next.
- The chosen item is marked by its check alone, no longer in bold, where it read as a heading.
- An item's second line sits tight under it (tight leading, no gap), so the two read as one item.

## 0.9.2

- `x-switch`: the knob sits exactly in the middle, with the same gap on every side, on or off. The track's edge is
  now an inset shadow instead of a 1.5px border, which browsers round to whole device pixels and which left the knob
  a fraction of a pixel low. Under forced colours the edge is an outline.

## 0.9.1

- A primary button, a checked checkbox, radio and switch: the gradient starts under the transparent border
  (`background-origin: border-box`). It used to repeat into the border, a 1px seam of its other end at each side.
  A test rejects a gradient fill over a transparent border without it.

## 0.9.0

- Tokens: `--x-stage` (behind a picture or a video), `--x-sunken` and `--x-sunken-strong` (code, insets),
  `--x-on-accent`, and six chart series `--x-series-1` to `-6` with `--x-on-series`, each 4.5:1 on every ground and
  under its ink (tested). `data-series="1"`–`"6"` gives a zone a series' colours, for a category badge or a tile;
  `data-x-scheme="dark"` or `"light"` holds a zone in one scheme.
- Three families outside the full stylesheet. `components/data.css`: `x-toolbar`, `x-facet` (a facet's values with
  their counts), `x-tree`, `x-rows`, `x-legend`, `x-chart-tip`. `components/media.css`: `x-player` with its bar,
  time and `x-volume`. `components/prose.css`: heading anchors, an arrow on links that leave the site, `x-code` with a
  copy button (`copies()` in `extras.js`).
- `x-avatars` (overlapping people), `x-loading` (shows after a beat), `.x-field[data-layout="row"]` (an inspector
  row), `x-tile` for any brand (`--x-tile`, `data-ink="dark"`) or category, and sign-in buttons documented.
- A busy button keeps its pointer events and shows the progress cursor; `enhance()` swallows a second press.
- Menus and popovers grow from their button.
- React: `Card`, `StatusPage`, `Loading`, `AvatarStack`, `ChoiceMenu`, `useConfirm()` (an alert dialog that resolves
  to true or false), `VirtualRows`, `Tree` (ARIA tree keys) and `FacetFilter`. The React budget is 13 KB.
- The skill: chart and category colours come from the series; a lasting choice asks through `useConfirm()`, never
  `confirm()`.

## 0.8.7

- Every clickable element shows a pointer: the reset restates it on a file input's own button and a colour swatch
  (browsers set their own arrow there), and adds labels around a file input, sliders, `popovertarget` and
  `commandfor`. A disabled file button, select option or number step shows `not-allowed` instead of the arrow.
- The skill makes it a rule without exception, and a test rejects `cursor: default` or `auto` in the components.

## 0.8.6

- `x-dropzone`: a pointer cursor, no text selection, and its file input stays hidden even pressed or focused (the
  native "Choose file" button no longer flashes in); the zone shows the focus ring. Write `<input type="file">` inside
  it, without `x-visually-hidden`.
- `dropzones()` in `extras.js`: a plain drop zone takes dropped files, filtered by the input's `accept` and
  `multiple`, and fires `input` and `change` as if they had been picked; `data-drag` holds while the file crosses the
  zone's children.
- React `DropZone`: the drag state no longer flickers over its text, a dragged text or link is ignored, and a dropped
  file its `accept` refuses is left out.

## 0.8.5

- `x-flag`: every flag has one shape, 3:2, so flags line up in a row or a list; a wider flag (the United Kingdom,
  Germany) loses a sliver at its ends. The outer `viewBox` from 0.8.4 is no longer needed, and a menu item with a flag
  is a plain row again.

## 0.8.4

- `x-flag`: every flag at its official proportions (France, Italy, Spain 2:3; Germany 3:5; the United Kingdom 1:2),
  one height and its own width. A flag in a button or a menu item is no longer squared by the icon size. Give the
  outer `svg` the symbol's `viewBox`; React `Flag` does it.
- A menu item with a flag keeps the names in one column whatever the flag's width.

## 0.8.3

- Every theme keeps density 1: Vixely (0.9) and Vixeeny (0.95) no longer shrink every space, so switching apps no
  longer looks like a zoom. A test holds every theme to it, and the registry's radii match the themes.

## 0.8.2

- `x-navlink`: the current page gets a quiet ground and its icon in the accent, without the accent stripe on its edge.
- `x-toc`: no rail and no stripe; the section being read is marked by its text at full strength.
- A test now rejects a side stripe drawn as an inset shadow or as an accent side border too.

## 0.8.1

- Fonts: Inter's optical-size cut (`@fontsource-variable/inter/opsz.css`) replaces the weight-only one in the skill,
  the README and the demo. With `font-optical-sizing: auto` from the base, small text gets Inter's open text design
  and titles its tighter display design, the way Apple's SF Text and SF Display split.

## 0.8.0

Restraint: fewer boxes, a smaller scale, more room.

- Six type sizes (13, 15, 17, 22, 32 and 52 px) and seven spaces (4, 8, 12, 16, 24, 40 and 64 px). `--x-text-lg`,
  `-2xl` and `-4xl` and `--x-space-5`, `-8`, `-12` and `-24` stay as deprecated aliases. `x-stack` and `x-cluster`
  take `data-gap="10|16"` (8 and 12 mean the same), and `x-grid` takes `data-gap` too.
- `x-grid` items keep their own height; `data-stretch` gives a row one height.
- `x-card`: a hairline edge without a shadow, more padding; `x-card-mark` is a faint figure without a box.
- `x-callout` and toasts: a faint tint of their tone instead of a side stripe and border; a callout is as tall as
  its text.
- `x-empty`, `x-dropzone` and the status page: more room, no dashed frame around the empty state, and the status
  icon is a glyph without a tile.
- `x-settings`: rows on the page, without a framed box. `x-dl`: terms and their text closer, the groups further apart.
- `x-avatar`: a quiet ground instead of a gradient.
- The skill asks for restraint: the scales, no card in a card, no side stripes, real content, phone first.

## 0.7.8

- React `Dialog`: while closed, it no longer names a title or description (`aria-labelledby`, `aria-describedby`)
  that it renders only when open.

## 0.7.7

- `x-password`: the show button keeps its own height, centred in the field, instead of stretching to it.

## 0.7.6

- `x-range` is drawn the same everywhere: a thin track filled from `--_low` to `--_high` (or `--x-range-track`, a
  gradient showing what the setting does) and a round thumb with a focus ring; the fill follows RTL.
- `x-slider` and React `Slider`: a label, the value, a button back to the neutral value, the range and a hint.
  `onChange` follows the drag and `onCommit` comes once, so a drag is one undo step.
- `x-password` and React `PasswordInput`: a password with a button that shows what was typed.

## 0.7.5

- React `ColorPicker`: ColorField's picker on its own, for a button of the app's (a swatch, a colour wheel) in a
  `Popover`. ColorField is built on it.
- A tooltip whose words are already on screen (a nav label hidden only when narrow) does not show.
- `x-number`: its input has no width of its own, so a fluid field (`w-full`) in a narrow grid cell no longer
  overflows.
- A Select's search shows its label as a placeholder.

## 0.7.4

- React `Dialog` stays open under StrictMode: the close its unmount cleanup makes on React's pretend unmount no longer
  reaches `onClose`, which made the parent drop the dialog as soon as it opened.
- The tooltip of a focused trigger shows after the frame, so focus that moves while another popover is being shown
  no longer throws `InvalidStateError`.

## 0.7.3

- React `NumberField`, `DurationField` and `Switch` work without `label`: the bare control, named by `id`,
  `aria-label`, `aria-labelledby` or `aria-describedby`, so a SettingRow can hold them.

## 0.7.2

- A field label with an icon before its words (`<label class="x-label"><svg>…</svg>Dark theme</label>`) keeps both
  on one line, the icon at the text's size.
- React components pass `popoverTarget`, the name React knows, so development builds no longer warn about
  `popovertarget`.

## 0.7.1

- React `Avatar decorative`: hidden from assistive technology when the name is written beside it, so it is not read
  twice.
- Demo: a tooltip with a picture (`data-tip-img`).

## 0.7.0

- Tooltip pictures: `data-tip-img` (a picture above the text, whole) and `data-tip-poster` (a 3:4 cover); React
  `Tooltip` takes `img` and `poster`. The tooltip is placed again once the picture has its size.
- Tooltips on touch: a tap on anything but a control shows the tooltip, a second tap or a tap elsewhere hides it. It
  also hides when the window loses focus.
- React `Select` is now a listbox of its own, the same in every browser: options with an icon or a picture, a second
  line, group headings, a lock and its reason in a tooltip, their own style; typeahead, Home, End, Enter, Space or
  Tab to pick; a search from 12 options; `variant` (`field`, `inline`, `ghost`), `size` (`sm`, `md`, `lg`), `icon`,
  `bare`, `name`. Without `label` it takes `aria-label`, `aria-labelledby` or a SettingRow's `id`. Breaking: it no
  longer renders a native `<select>` (plain HTML keeps `x-select` on one).
- Listbox options (Select, Combobox): `aria-selected` marks the choice with a check, `data-active` the active option;
  the pointer moves the active option. A Combobox now checks its chosen option.
- Field and SettingRow labels have an id (`<control id>-label`), so a control can be read as "label, value".
- New icon: `--x-icon-lock`.
- Budgets: the script 4.5 KB, the React components 10 KB (brotli).

## 0.6.1

- Skill: a rule against local copies. An app wraps a design-system component to adapt its props, never restyles or
  re-implements it, and proposes what is missing for the design system.

## 0.6.0

- Tooltips in every browser: `data-tip` (and `data-tip-sub`, a second line) on any element; `enhance()` shows one
  shared tooltip on mouse hover and keyboard focus, above or under its trigger, and names or describes the trigger
  (`aria-label`, `aria-description`). React `Tooltip` takes `content` and `sub` (strings) and sets them; `IconButton`'s
  `shortcut` is the second line. Breaking: `Tooltip` no longer renders an `interestfor` popover, and `describes` is
  gone.
- Settings: `x-settings` (rows in one frame: label, muted description, control at the end; under the label when
  narrow), React `Settings` and `SettingRow`.
- React `Select` (the native select in a field) and `Combobox` (a search picking one option: filters without accents
  or case, marks the match, arrows, Enter or Tab takes the active option, Escape closes), `ColorField` (plane, hue
  bar, hex code), `DurationField` (m:ss.cc on NumberField's grip and keys).
- Cards: a quiet `x-count` in the title, `x-card-actions` at the end of the head, `x-card[data-flush]` for content
  edge to edge.
- Avatars coloured by their person: `data-hue` with `--x-hue`; React `Avatar seed` and `hueOf()`.
- Long pages: `x-toc` (its current link marked by `contents()`) and `x-figure` with an `x-lightbox` dialog.
- Menus placed by `enhance()` without anchor positioning follow their button as the page or a box scrolls, and close
  once it is out of sight.
- A two-line menu row is computed from the sizes that draw it, not a fixed 3.375 rem.
- `x-dl`: the term sits right on its text (2 px), both at 14 px; pairs 12 px apart.
- `xantoom-design contrast` checks `[data-x-accent]` zones: ink on fill 4.5:1, the zone's accent on each ground 3:1,
  in every theme (light and dark when the file has none).
- Extras: the command palette, scrubber, error page and key figures moved to `components/extras.css` (out of
  `xantoom.css`, which stays under its budget); `xantoom-design/extras.js` holds `contents()` and `numbers()` (a plain
  `x-number` field's keys, steps and grip). Breaking: a page with one of those components imports
  `xantoom-design/components/extras.css`.

## 0.5.1

- The skill and the CSS install apart. `xantoom-design skill` installs the skill on the machine
  (`~/.claude/skills`, `~/.agents/skills`; a link to a checkout is left alone). `xantoom-design sync` is gone: a
  project no longer holds a copy of the skill, a postinstall or a generated pointer. Projects that ran it delete
  `.agents/skills/xantoom-design`, `.claude/skills/xantoom-design` and their `"postinstall": "xantoom-design sync"`.

## 0.5.0

- Toasts show during a modal: `toast()` moves the toaster into the open modal (the page behind is inert) and back
  when it closes, instead of waiting for it to close.
- Dialogs put focus on `[autofocus]`, else the first field, else the first action (`focusInitial()`, run by
  `enhance()` and `useModal()`).
- Alerts: `role="alertdialog"` is narrow, and `.x-dialog-head` sets an icon in its tone beside the title with the
  sentence under it. React `Dialog` takes `variant="alert"`, `icon`, `tone` and `description`, and passes other
  attributes through.
- Menus: a second line (`.x-menu-text` with `<small>`) and a value at the end (`[data-detail]`); `--rows` limits the
  height to N items and half the next. React `MenuItem` takes `description` and `detail`, `Menu` takes `rows`.
- Menus and popovers open under their button where anchor positioning is missing (`enhance()`), instead of centred.
- `x-options`: a disabled choice stays in place, faded; React `Option` takes `disabled`.
- New `x-number`: a number typed freely, dragged sideways from its grip, stepped with the arrow keys or two small
  arrows at its end. React `NumberField` drives it (limits, Shift ×10, Page Up and Down, Home and End, Intl format).
- New React components: `Switch`, `SearchField` (shortcut key, clear button, Escape), `FilePicker` and `DropZone`,
  `Brand`.
- New `x-card-head` and `x-card-mark` (a card's title row, its mark centred on the title) and `x-dl` (labelled text:
  bold term, muted text tight under it, groups apart; `data-layout="row"`).
- `data-x-accent` zones: three colours (`--x-scope`, `--x-scope-ink`, `--x-scope-text`) recolour the fill and the
  accent inside a part of an app.
- Theme: `xantoom-design/theme-head.js`, a classic script to inline in `<head>`; `applyTheme()` points the
  `theme-color` metas at the chosen scheme; `x-cycle` shows the right icon before `themeCycle()` runs.
- `xantoom-design/brand`: `brand(name, { size, label, id })` returns an app's logo as SVG with unique ids.
- `xantoom-design migrate <dir> --map old=new --radius old=new [--dry-run]` renames an app's colour and radius
  classes and variables for the Tailwind bridge.
- Docs: what each CSS family weighs and the lint's `themeImports` (new-app.md), the migration recipe and its pitfalls
  (migrating.md), zone colours (tokens.md).

## 0.4.2

- React: `Popover` (a panel anchored to its button, controlled or not, anchored even when opened from code) and
  `useClose()` to close a popover, menu or dialog from inside; `CommandPalette` on `x-command`, which keeps its active
  option in React so the list can change under it; `useModal()`, the native modal behind `Dialog`.
- `IconButton` takes a `shortcut`, shown in its tooltip; `MenuItem` takes a `target` (`_blank` adds `rel="noopener"`).
- A button with `aria-pressed="true"` shows as pressed (accent, sunk), whatever its variant.
- `x-command`: an option can hold a second line (`.x-command-detail`) and the list an empty state
  (`.x-command-empty`); the first option is active as soon as the palette opens.
- The reset gives `dialog` and `[popover]` back their `margin: auto`, which a reset loaded before it (Tailwind's
  preflight) removed, leaving them in a corner.
- Checkboxes stay square: their radius is capped at 0.25rem.
- `tailwind.css`: interface links inherit their colour, as with the preflight; prose keeps its links.

## 0.4.1

- `xantoom-design contrast` reads blocks for every theme (`[data-theme]`, with `:not([data-theme^="…"])` or
  `:not([data-theme="…"])` exclusions), and `--ground <name>` adds an app's own ground (`--<prefix>-<name>`) that
  text and interface colours must read on.

## 0.4.0

- `xantoom-design/react`: thin React components on native elements (Button, IconButton, Tooltip, Field, TextField,
  TextArea, Menu with its items, Dialog, Toaster and `toast`, Avatar, Flag, Spinner, Options, ThemeCycle). The CSS
  draws them; they add only behaviour, through `xantoom.js` where it has it. Types included.
- `xantoom-design/tailwind.css`: the tokens as a Tailwind 4 `@theme inline`, under the design system's names
  (`bg-surface`, `text-fg-muted`, `rounded-md`, `duration-fast`), with Tailwind's palette cleared. Tailwind apps
  declare `@layer theme, base, x, components, utilities;` so the preflight sits under the design system.
- `enhance(element)` also wires the element it is given, not only its descendants.
- A busy button keeps its width: the spinner sits over the label, which turns transparent.
- A menu item marks its current choice with `aria-checked="true"` (a `menuitemradio`) as well as `aria-current`.
- Types for `xantoom-design/js` and `xantoom-design/theme.js`.

## 0.3.0

- New components: `x-options` (a fieldset of radios, text or icons; replaces `x-segmented`), `x-search` (icon, clear
  button and shortcut hint, all CSS), `x-dropzone`, `x-count`, `x-banner` (narrow screens put its action under the
  text), `x-scrubber` (a media timeline with buffered range, hover time and RTL), `x-command` (a command palette on
  `x-dialog`, with filtering and keys in the script), `x-cycle` (one button cycling through icons),
  `x-stats` (tiles that stretch to fill the last row instead of leaving a hole), `x-state` and `x-live` (status
  lines), `x-flag`, `x-status-page` (404 and other error pages).
- `xantoom-design/theme.js`: the stored theme choice (`x-theme`), applied before paint, cycled by an `x-cycle` button
  whose labels and order come from its markup, and kept in sync across tabs.
- The script labels `kbd[data-mod]` as ⌘ on Apple systems and Ctrl elsewhere, with a spoken name; `x-kbd` stays
  left-to-right inside right-to-left text.
- Menus mark the current item (`aria-current`) with a check; chips give their remove button a 28 px hit area and
  tint the chip in danger while it is hovered.
- Less rounded: radii are 6, 8, 10 and 14 px (badges take the small one); the select picker's options follow the
  picker's curve. Vixely's and Vixion's radius knobs move to 0.9 and 1.1.
- A field in an `x-cluster` takes its content's width instead of the whole row.
- `xantoom-design contrast <file.css>`: checks an app's themes (by role, whatever it names its properties, through
  `var()`, `light-dark()`, hex, rgb() and oklch()) against WCAG 2.2 AA; exits 1 on a failure.
- `xantoom-design/brand/*`: the Vexode, Vixion, Vixely and Vixeeny logos.
- The skill: native elements first, reorganise rather than stack on narrow screens, favicons served with their type,
  theme contrast checked with the CLI.
- Fix: the shadow tokens rendered nothing. `light-dark()` takes colours only, so a whole shadow inside it was invalid
  and `box-shadow` fell back to `none`. Both modes now share one geometry and each layer switches its colour; the
  build refuses shadows whose light and dark geometry differ, and a test rejects `light-dark()` around anything but
  a colour.
- The reset gives `box-sizing: border-box` to every element (`:where(*, ::before, ::after)`), not to a hand-kept list
  that missed headings, `blockquote`, `legend`, `output` and others.
- An interactive card no longer rises and grows its shadow on hover: its edge firms up and its ground shifts a shade.
- One file per component family in `dist/components/`, each with the icons it uses, for sites that import the
  foundation plus what they use. The skip link moves to the foundation.
- `data-tone` is now a foundation rule setting `--x-tone` (not inherited), usable by any component.
- An `Inter Fallback` face (Arial or Liberation Sans scaled to Inter Variable's widths and metrics) right after Inter
  in `--x-font-sans`, so text does not reflow when Inter loads.
- Removed: `x-meter` (it drew nothing), `x-segmented` (use `x-options`), and the `cursor`, `font` and
  `touch-action` declarations the reset already makes.

## 0.2.2

- `xantoom-design/foundation`: tokens, reset, base, motion and utilities without the components (2.8 KB brotli), for
  apps that bring their own components.
- `sync` accepts its pointer re-wrapped by a Markdown formatter (`proseWrap: always`): only the words are compared.

## 0.2.1

- Scrollbars use the WebKit pseudo-elements wherever they exist (a rounded thumb that thickens under the pointer,
  without the arrow buttons Windows adds to standard scrollbars); the standard properties only where they are missing.
- `cursor: pointer` also on ARIA widgets (checkbox, radio, switch, option, menu items) and on labels wrapping a
  checkbox or radio, so apps no longer keep their own list.

## 0.2.0

- Custom scrollbars everywhere: thin, a thumb at 3:1 on every surface (`--x-scrollbar-thumb`, `--x-scrollbar-track`),
  the text colour under `prefers-contrast: more`, and a rounded WebKit fallback where `scrollbar-color` is missing.
- From Vixion: `x-touch-target` (44 px hit area on touch screens), `x-lazy` (long lists rendered near the screen),
  `x-readable` (someone else's colour, legible in both themes), `x-enter` and `x-stagger` (content and list items
  coming in, a beat apart, with `sibling-index()`), `x-scrollbar-none` and `x-scrollbar-stable`.

## 0.1.2

- `sync` also points `.claude/CLAUDE.md` to the skill (unless it imports AGENTS.md), and writes its AGENTS.md block
  the way Markdown formatters do, so a formatted project stays in sync.

## 0.1.1

- `--x-line-strong` for lines that must show (outlined tags, scrollbars), and `--x-accent-hover` for hovered accent
  text.
- The skill asks agents to propose moving reusable work from a project into the design system.

## 0.1.0

First release.

- Tokens in DTCG 2025.10: the Xantoom signature (xantoom.dev's grounds, Inter and JetBrains Mono, space, radius,
  motion, two-layer shadows) and themes for xantoom.dev, Vixion, Vixely, Vexode and Vixeeny.
- Pure-CSS components in cascade layers: layout primitives, buttons, fields, select (customizable where supported),
  checkbox, radio, switch, segmented control, range, file, card, badge, avatar, kbd, callout, table, accordion, empty
  state, progress, meter, spinner, skeleton, skip link, nav link, breadcrumb, pagination, tabs, dialog and sheets,
  popover, menu, tooltip and toaster.
- Optional script: exit animations outside Chromium, invoker command and `closedby` fallbacks, tooltip semantics,
  tab and menu keyboards, toasts.
- Cross-agent skill and `xantoom-design sync`.
- Tests: WCAG contrast for every theme in both modes, size budgets, source rules.
