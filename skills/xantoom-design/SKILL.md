---
name: xantoom-design
description: The Xantoom design system and art direction, shared by every Xantoom app and site (Vixion, Vixely, Vexode, Vixeeny, xantoom.dev and later ones). Use it for any UI work in such a project (pages, components, styles, themes, motion, icons, logos, interface wording, accessibility, responsive layout, translations), when a new app or site needs its own variant, and when asked to update, audit or align a project with the latest design system.
license: MIT
metadata:
  author: Xantoom
  version: 0.25.0
---

# Xantoom design system

Every Xantoom interface shares one signature and is its own app: the frame, type, spacing, components and words are
common; the object on screen, what is vivid and the theme are not. The package is `xantoom-design`
(github.com/Xantoom/xantoom-design): pure CSS over native HTML, an optional script, React components, a Tailwind bridge.

## What to do first

| Asked to | Start with |
| --- | --- |
| Build or change a page or a component | The brief below, then [components.md](references/components.md) and [pages.md](references/pages.md) |
| Update a project to the latest design system, or audit it | [updating.md](references/updating.md): an audit first, changes after a yes |
| Start an app or a site | [new-app.md](references/new-app.md), with its row in [art-direction.md](references/art-direction.md) |
| Move an app that has its own components | [migrating.md](references/migrating.md) |
| Work on Vixeeny (native Windows) | [art-direction.md](references/art-direction.md), its exception: no web CSS there |

## The brief

Before a new page, or a change to how one is laid out, read [art-direction.md](references/art-direction.md) and write
three lines in the message:

1. **Object**: the one thing this screen is about, and that no other app has.
2. **Action**: the one thing the person came to do. It gets the only primary button.
3. **Different because**: what its content asks for that the usual page would miss.

If line 3 could be said of any product, the layout is not decided yet. Layout and art direction are the user's call:
when the three lines leave a real choice, ask, with a reference rather than a list of styles. A fix inside an existing
page needs no brief: follow what is there.

## Rules

- **Use what exists.** A component of the design system before any new CSS, native HTML before any script, and no
  second version of either in the app. A local wrapper adapts data, never looks. When content needs something else, write
  it in the app's own layer with the tokens: the design system is a default, not a cage.
- **Tokens only** ([tokens.md](references/tokens.md)): six type sizes, three weights, seven spaces, one accent. `--x-fill` with
  `--x-on-fill` for the primary action and checked controls, `--x-accent` for text, links and focus, `--x-brand` for the
  logo alone. Only those pairs are contrast-tested.
- **Space before lines, lines before boxes.** 4 px between a label and its text, 24 between groups, 40 to 64 between
  sections. A card holds one object a person acts on, and never another card. A label is medium in the text's colour,
  its text regular and muted under it.
- **Icons over words** when the meaning is clear (Lucide), always with an accessible name and a `data-tip`.
- **Everything that can be pressed shows a pointer** (a disabled one `not-allowed`); everything else stays still under it.
- **Reorganise, do not stack.** When room runs out, secondary actions fold behind one button and the main one becomes
  an icon. Key it to the container (`@container`), from 320 px to 8K ([responsive.md](references/responsive.md)).
- **Every state is designed**: empty, loading, error, too long, too many. A destructive choice asks through
  `useConfirm()` or an alert dialog.
- **Real words** ([voice.md](references/voice.md)) in French and English, through the app's translations, dates and
  numbers through `Intl`, right-to-left safe ([i18n.md](references/i18n.md)).
- **WCAG 2.2 AA** ([accessibility.md](references/accessibility.md)): visible focus, 24 px targets (44 on touch), never
  colour alone.
- **Motion** ([motion.md](references/motion.md)): only opacity and transforms, only to answer a gesture, spatial motion
  only under `prefers-reduced-motion: no-preference`.
- **Light.** Import only the families a page uses, no interface library for what the platform or this package does, no
  blur on large surfaces, `x-lazy` or `VirtualRows` for long lists.
  A newer browser feature needs a fallback ([browsers.md](references/browsers.md)).

## Before saying it is done

1. `bunx xantoom-design lint` in the project: no error left. Each message says what to write instead. An exception carries
   its reason: `x-lint-ignore <rule>: <reason>` on the line or the one above.
2. The rendered page, looked at with [review.md](references/review.md): phone and wide, light and dark, French and English,
   hover and focus.
3. An app with its own themes: `bunx xantoom-design contrast <themes.css> --theme <app>`.

## Adding it to a project

```sh
bun add github:Xantoom/xantoom-design#v0.25.0
```

```css
/* Without Tailwind. The app's layer always wins, without !important. */
@layer x, app;
@import "xantoom-design/css";                        /* or /foundation and only the families used */
@import "xantoom-design/themes/vexode.css";
```

```css
/* With Tailwind: its preflight under the design system, its utilities over it. */
@layer theme, base, x, components, utilities;
@import 'tailwindcss';
@import 'xantoom-design/foundation';
@import 'xantoom-design/components/overlays.css';    /* and the other families the app uses */
@import 'xantoom-design/themes/vexode.css';
@import 'xantoom-design/tailwind.css';               /* bg-surface, text-fg-muted, rounded-md, duration-fast… */
```

```html
<meta name="color-scheme" content="light dark">
<script type="module">import { enhance } from 'xantoom-design/js'; enhance();</script>
```

React: `import { Button, Dialog, Menu, TextField } from 'xantoom-design/react'`. Fonts, self-hosted:
`@fontsource-variable/google-sans-flex/rond.css` (weight and roundness) and `@fontsource-variable/google-sans-code/wght.css`
(OFL: free to use in what is sold). Add `xantoom-design lint` to the
project's checks, so the rules hold without anyone remembering them. The skill stays on the machine
(`bunx github:Xantoom/xantoom-design skill` installs or updates it): a project never holds a copy.

## Growing it

When a project makes something a second one could use (a component, a token, a rule, a browser fix), propose moving it
here, and do it only once the user agrees. What belongs to one subject stays in its app.
