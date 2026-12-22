# Xantoom design system

One signature, one theme per app. The design language of every Xantoom web project (Vixion,
[Vixely](https://vixely.app), Vexode, [xantoom.dev](https://xantoom.dev)): tokens, pure-CSS components, an optional
script, React components, a Tailwind bridge and an agent skill.

**[See every component live](https://xantoom-design.xantoom.workers.dev)**, in each app's theme, light and dark, French
and English, left to right and right to left.

- **Pure CSS over native HTML**: `<dialog>`, `popover`, `<details>`, `<select>`, invoker commands. The browser handles
  focus, top layer, Esc and form semantics. Cascade layers let an app's own CSS always win.
- **Accessible**: WCAG 2.2 AA. Every colour pair is contrast-tested in both modes, focus is always visible, targets are
  24 px (44 px on touch), and it works in forced colours and with reduced motion.
- **Every screen and language**: logical properties, RTL and CJK typography, container-driven layouts from 320 px to 8K.
- **Motion that answers a gesture**, compositor-only, spatial only under `prefers-reduced-motion: no-preference`.
- **Optional script** (`xantoom-design/js`): exit animations outside Chromium, tooltips, menu, tab and palette keyboards,
  platform shortcuts, toasts, and fallbacks for invoker commands and `closedby`. `theme.js` applies the light or dark
  choice before the first paint.
- **Families for few pages**, imported one by one: `site` (a site's header and footer), `data`, `prose` and `extras`
  (command palette, error pages), plus `extras.js` (contents that follow the reading, number fields without React).
- **React and Tailwind**: `xantoom-design/react` (thin components that put the classes on native elements; apps bundle
  what they import) and `xantoom-design/tailwind.css` (the tokens under Tailwind's names, its palette cleared).
- **The family's logos** in [`brand/`](brand).
- **Commands**: `contrast` checks an app's own themes, `lint` finds what breaks the rules in an app's code and says what
  to write instead, `audit` lists what a project changes to follow the latest version.
- **Agent skill**: [`skills/xantoom-design`](skills/xantoom-design/SKILL.md), in the Agent Skills format, so any coding
  agent knows the rules, the art direction and the voice.

`bun run build` prints the weight of each file.

## Use it

The CSS and the skill install apart; either works without the other.

```sh
bun add github:Xantoom/xantoom-design#v0.31.2    # CSS, script, React components and tokens, in a project
bunx github:Xantoom/xantoom-design skill          # the agent skill, once per machine (~/.claude/skills, ~/.agents/skills)
```

Run the second again to update the skill. On a machine with a checkout of this repository, link the skill instead
(`ln -s <checkout>/skills/xantoom-design ~/.claude/skills/xantoom-design`): `skill` leaves a link alone.

```css
@layer x, app;
@import "xantoom-design/css";                       /* or /foundation plus the families a page uses */
@import "xantoom-design/themes/vexode.css";
```

```css
/* With Tailwind: its preflight under the design system, its utilities over it. */
@layer theme, base, x, components, utilities;
@import 'tailwindcss';
@import 'xantoom-design/foundation';
@import 'xantoom-design/components/overlays.css';   /* and the other families the app uses */
@import 'xantoom-design/themes/vexode.css';
@import 'xantoom-design/tailwind.css';
```

```html
<meta name="color-scheme" content="light dark">
<button class="x-button" data-variant="primary" command="show-modal" commandfor="confirm">Delete…</button>
<dialog class="x-dialog" id="confirm" aria-labelledby="confirm-title" closedby="any">…</dialog>
<script type="module">import { enhance } from 'xantoom-design/js'; enhance();</script>
```

Fonts: [Geist and Geist Mono](https://vercel.com/font) (SIL Open Font License), self-hosted from
`@fontsource-variable/geist/wght.css` and `@fontsource-variable/geist-mono/wght.css`. The grounds, text and hues start
from [Catppuccin](https://catppuccin.com): Latte in light, Macchiato in dark.

## Themes

| Theme | Hue | Corners |
| --- | --- | --- |
| `xantoom` | peach | as drawn (1) |
| `vixion` | peach | the softest (1.15) |
| `vixely` | blue | sharp (0.85) |
| `vexode` | teal | sharp (0.85) |

The primary button and what is active wear the app's logo gradient. A new app takes a free hue from the registry in
[`new-app.md`](skills/xantoom-design/references/new-app.md), adds `tokens/themes/<app>.tokens.json`, and passes the
contrast tests.

## Develop

```sh
bun install
bun run demo      # http://localhost:4318/demo/
bun run check     # build, lint, tests, and dist/ up to date
```

The tokens (`tokens/`, [DTCG 2025.10](https://www.designtokens.org/tr/2025.10/format/)) are the source of truth;
`bun run build` writes `src/tokens.css` and `dist/`, both committed so a git dependency needs no build.

## Licence

MIT © Xantoom. Geist and Geist Mono are not included (SIL Open Font License 1.1). The palette starts from Catppuccin,
MIT © Catppuccin.
