# Xantoom design system: agent guide

This repository is the design system itself. Its rules for apps are in
[skills/xantoom-design/SKILL.md](skills/xantoom-design/SKILL.md); read them first, since the design system follows
them too.

## Layout

- `tokens/`: DTCG 2025.10 tokens, the source of truth. `xantoom.tokens.json` is the signature; `themes/` holds one
  file per app.
- `src/`: CSS by layer (`reset`, `base`, `layout`, `components/*`, `motion`, `utilities`), plus `xantoom.js`.
  `src/tokens.css` is generated.
- `dist/`: built output (committed: projects install this repository as a git dependency, with no build step).
- `scripts/build.ts`: tokens to CSS, then the lightningcss bundle and the minified script. `scripts/cli.ts` is the
  `xantoom-design` command (`skill`, `contrast`, `migrate`, `lint`, `audit`, `visual`). `scripts/lint.ts` holds the rules a command can
  see, checked here too; `scripts/audit.ts` compares a project with the latest version, from `CHANGELOG.md`; `scripts/visual.ts` captures a local phone/wide × light/dark matrix and checks overflow/images/errors via `agent-browser`.
- `skills/xantoom-design/`: the cross-agent skill (Agent Skills format), installed on each machine by
  `xantoom-design skill`, never into projects. It ships apart from the CSS: either installs without the other.
- `demo/` (`bun run demo`): the showcase, and what the skill's `pages.md` sends agents to read. Neutral page types (sign in,
  gallery, table, settings, pricing…), all for one made-up hiking journal, "Sentier": never an app's own page or name.
  `index.html` shows each in miniature (live iframes) and picks the app whose theme they wear (`xantoom-demo-app`). Each
  page holds its own CSS and script in the one file, and shares `pages.js` (theme, language); `home.html` and
  `detail.html` share `hike.js` and `hike.css` (the map of a hike and its profile) and `routes.js`, whose heights are
  those of `pictures/relief.svg`. `components.html` is the
  catalogue: each component once, a row each, by what it is for; `react.tsx` draws only what the CSS cannot, in the rows'
  `data-react` slots (bundled by `bundle.ts`). `i18n.js` switches the language, `fr.js` holds the French. A new page type
  joins `index.html` and the table of `pages.md`.
- `demo/pictures/`: landscapes and faces computed by a script, no one's work and nobody's face. Never a real channel's
  picture, a private app's asset or a generated image.
- Public demo: `bun run site` (`scripts/site.ts`) builds `site/` (ignored): every page of `demo/` with its stylesheet, the
  fonts, modules and pictures hashed under `/files/` (shown from the cache, checked behind: `_headers`), the theme script inline and React loaded
  near its section. CI deploys it from main to the `xantoom-design` Worker (`wrangler.jsonc`), at
  https://xantoom-design.xantoom.workers.dev, with the `CLOUDFLARE_API_TOKEN` secret.

## Rules

- Bun only, exact versions. `bun run check` must pass before every commit (build, lint, types, tests, `dist/` up to date).
- Types go through `bun check`, never `tsc`: the type checks in `lint` and the React declarations in `scripts/build.ts`.
- Change a token in `tokens/`, never in `src/tokens.css` or `dist/`.
- Every component change updates its family in `references/components/` and the demo. A new rule for apps goes in the
  lint when a command can see it (with a case in `test/lint.test.ts`), else once in the skill: in the reference it belongs
  to, never in two places.
  `test/demo.test.ts` fails when the catalogue misses a class of the reference or the current version, `react.md` a React
  export, or `fr.js` the French of an English text (React strings go through `t()`).
- `demo/gallery.html` follows the page of Vixion the user approved: it is the measure of the art direction. Change how it
  is laid out only when they ask.
- Keep to the tests' guards: logical properties, no `transition: all`, no raw colours in `src/`, `!important` only for
  `hidden`. No size budgets: the build prints each file's weight, and what a page does not need goes in an optional
  family or module.
- Before using a newer CSS or HTML feature, check its coverage against
  [references/browsers.md](skills/xantoom-design/references/browsers.md) and give it a fallback that leaves the page
  usable.
- Every changelog entry ends with `**In apps:**`: what an app changes to follow it, and the local copies it can delete
  ("Nothing to change." when so). The update audit reads that part, and a test holds it.
- No text in components: every label comes from the app.
- Every app keeps the signature's grounds: a theme never changes the background or text colours (tried in 0.32.0, rejected).
- Rejected designs, never propose them again: an `x-options` / segmented control variant where the chosen option is a
  raised or floating "pill" bubble (the joined cells with a thin divider and an accent-tinted choice stay).
- Release: bump `version` in `package.json`, the skill's metadata, the README and the demo (`id="version"`), update `CHANGELOG.md`,
  tag `vX.Y.Z`, push the tag, then `gh release create vX.Y.Z --title X.Y.Z` with that version's CHANGELOG entry as notes.
