# Xantoom Design System

Shared design tokens, per-app **shadcn/ui + Tailwind CSS v4** themes, brand SVGs, a **Base UI** shadcn registry, and an agent skill for every Xantoom web project (`Vixion`, `Vixely`, `Vexode`, `xantoom-admin`, `xantoom.dev`).

- **Shared signature**: Catppuccin Latte (light) & Macchiato (dark) grounds + Geist / Geist Mono typography, mapped directly onto standard shadcn/ui CSS variables (`--background`, `--card`, `--primary`, `--sidebar`, `--border`, `--radius`, etc.) with native `light-dark()`.
- **Per-app identity**: `dist/themes/{xantoom,vixion,vixely,vexode}.css` overrides only accent hue, corners, and picture ratio.
- **React apps**: standard shadcn/ui components built on `@base-ui/react` + Tailwind v4, plus shared Xantoom registry items hosted at `https://xantoom-design.xantoom.workers.dev/r/{name}.json` (`brand-mark`, `theme-toggle`, `status-page`, `confirm-dialog`, `toaster`).
- **Astro / static sites** (`xantoom.dev`): import only `base.css`, `themes/<app>.css`, `theme-head.js`/`theme.js`, and `brand/` SVGs — zero React runtime.
- **WCAG 2.2 AA tested**: `bun test` and `xantoom-design contrast` verify every color pair in light and dark mode.

## Usage

```sh
bun add github:Xantoom/xantoom-design#v1.0.0
bunx github:Xantoom/xantoom-design skill   # install or update the agent skill
```

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "xantoom-design/base.css";
@import "xantoom-design/themes/xantoom.css";
```

## Themes

| Theme | Hue | Corners | Pictures |
| --- | --- | --- | --- |
| `xantoom` | Peach | 1.0 | 16:10 |
| `vixion` | Peach | Soft (1.15) | 3:1 |
| `vixely` | Blue | Sharp (0.85) | 16:9 |
| `vexode` | Teal | Sharp (0.85) | 4:5 |

## Develop

```sh
bun install
bun run check   # build, lint, types, tests, and dist/ up to date
bun run site    # build site/ (registry JSON + theme showcase)
```

## License

MIT © Xantoom. Palette derived from Catppuccin (MIT). Fonts: Geist & Geist Mono (SIL OFL 1.1).
