---
name: xantoom-design
description: The Xantoom design system and art direction, shared by every Xantoom app and site (Vixion, Vixely, Vexode, xantoom.dev and later ones). Use it for any UI work in such a project (pages, components, styles, themes, motion, icons, logos, interface wording, accessibility, responsive layout, translations), when a new app or site needs its own variant, and when asked to update, audit or align a project with the latest design system.
license: MIT
metadata:
  author: Xantoom
  version: 0.33.0
---

# Xantoom design system

Every Xantoom interface shares one signature and is its own app. The package `xantoom-design`
(github.com/Xantoom/xantoom-design) is CSS over native HTML, an optional script, React components and a Tailwind bridge.
Its pages, live: <https://xantoom-design.xantoom.workers.dev>.

## Building or changing a page

1. **Look at what is there.** An app's existing page is the start: change what was asked, never redraw the rest unasked.
   For a page it does not have, [pages.md](references/pages.md) says which whole page to start from: read its source.
2. **Read [art-direction.md](references/art-direction.md)**: twenty short rules. They hold every choice
   below; the user approved a page made of them.
3. **Say three lines before a new page**, or a new layout: its *object* (the one thing on screen no other app has), its
   *action* (the only primary button), and *what its content asks for that the model does not give*. When a real choice of
   layout remains, it is the user's: ask, with one reference rather than a list of styles. A fix inside a page needs none.
4. **Build with what exists** ([components.md](references/components.md)): a component before any new CSS, native HTML
   before any script. Tokens only ([tokens.md](references/tokens.md)). What is missing goes in the app's own layer.
5. **Remove.** Each badge, icon, subtitle, line and box has to be missed once gone.
6. **`bunx xantoom-design lint`**, no error left: each message says what to write instead. An exception carries its reason,
   `x-lint-ignore <rule>: <reason>`, on the line or the one above.
7. **Look at it** with [review.md](references/review.md), beside what it was or its model, before saying it is done.

## Always

- **Everything that can be pressed shows a pointer** and answers under it; everything else stays still.
- **An icon has a name** (`aria-label`) and a tooltip (`data-tip`); Lucide only.
- **Every state is drawn**: empty, loading, failing, too long, too many. A destructive choice asks (`useConfirm()`, an alert
  dialog).
- **When room runs out, reorganise**: secondary actions fold into one menu, buttons keep their icon. Keyed to the container,
  from 320 px to 8K ([responsive.md](references/responsive.md)).
- **French and English**, through the app's translations, dates and numbers through `Intl`, right-to-left safe
  ([i18n.md](references/i18n.md)), in plain words ([voice.md](references/voice.md)).
- **WCAG 2.2 AA** ([accessibility.md](references/accessibility.md)): visible focus, 24 px targets (44 on touch), never colour
  alone.
- **Light**: only the families a page uses, no other interface library, `x-lazy` or `VirtualRows` for long lists. Motion as
  in [motion.md](references/motion.md); a newer browser feature needs a fallback ([browsers.md](references/browsers.md)).

## Other requests

| Asked to | Read |
| --- | --- |
| Update a project to the latest version, or audit it | [updating.md](references/updating.md): an audit first, changes after a yes |
| Start an app or a site | [new-app.md](references/new-app.md) |
| Move an app that has its own components | [migrating.md](references/migrating.md) |

## Adding it to a project

```sh
bun add github:Xantoom/xantoom-design#v0.33.0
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
`@fontsource-variable/geist/wght.css` and `@fontsource-variable/geist-mono/wght.css` (OFL: free to use in what is
sold). Add `xantoom-design lint` to the
project's checks, so the rules hold without anyone remembering them. The skill stays on the machine
(`bunx github:Xantoom/xantoom-design skill` installs or updates it): a project never holds a copy.

## Growing it

When a project makes something a second one could use (a component, a token, a rule, a browser fix), propose moving it
here, and do it only once the user agrees. What belongs to one subject stays in its app.
