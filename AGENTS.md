# Xantoom Design System: Agent Guide

This repository is the shared design layer for all Xantoom web projects. Its rules for apps live in [skills/xantoom-design/SKILL.md](skills/xantoom-design/SKILL.md).

## Layout

- `tokens/`: DTCG 2025.10 tokens (source of truth). `xantoom.tokens.json` holds the shared Catppuccin + Geist signature; `tokens/themes/*.tokens.json` holds one file per app.
- `brand/`: SVG app logos (`vexode`, `vixely`, `vixion`, `vixeeny`).
- `src/`: tiny zero-dependency browser modules (`theme.js`, `theme-head.js`, `brand.js`, `flags.js`). `src/brand-data.js` is generated.
- `registry/` & `registry.json`: shared Xantoom React components built on `@base-ui/react` + Tailwind v4, compiled to `dist/r/*.json` and published at `https://xantoom-design.xantoom.workers.dev/r/{name}.json`.
- `dist/`: committed build output (tokens -> shadcn/ui Tailwind v4 CSS, minified JS modules, registry JSON) so git installs need no build step.
- `scripts/`: `build.ts`, `site.ts`, `cli.ts` (`skill`, `contrast`, `visual`), `tokens.ts`, `contrast.ts`, `visual.ts`.
- `skills/xantoom-design/`: cross-agent skill (symlinked or installed to `~/.claude/skills/xantoom-design` and `~/.agents/skills/xantoom-design`).

## Rules

- Bun only, exact versions. `bun run check` must pass before every commit.
- Never edit `dist/` or `src/brand-data.js` by hand: edit `tokens/`, `brand/`, `src/`, or `registry/` and run `bun run build`.
- Every app keeps the shared Catppuccin Latte/Macchiato grounds; themes only customize accent/brand hue, radius scale, and picture ratio.
- Keep `theme-head.js` tiny (< 1 KB) and CSP-safe (no dynamic styles or eval).
- Release: bump `version` in `package.json` and `skills/xantoom-design/SKILL.md`, update `CHANGELOG.md`, run `bun run check`, tag `vX.Y.Z`, push, and create a GitHub release.
