---
name: xantoom-design
description: The Xantoom design system and art direction, shared by every Xantoom app and site (Vixion, Vixely, Vexode, xantoom-admin, xantoom.dev). Use for any UI work: shadcn/ui (Base UI + Tailwind v4) setup, per-app themes, tokens, logos, accessibility, responsive layout, and i18n.
license: MIT
metadata:
  author: Xantoom
  version: 1.0.0
---

# Xantoom Design System

One family signature, one distinct identity per app.

- **React apps** (`Vexode`, `Vixely`, `Vixion`, `xantoom-admin`): **shadcn/ui** on **Base UI** (`@base-ui/react`) + **Tailwind CSS v4** + `xantoom-design` tokens, themes, logos, and shared registry.
- **Static / Astro sites** (`xantoom.dev`): `xantoom-design` tokens, themes, `theme-head.js`/`theme.js`, and `brand/` SVGs only — zero React runtime overhead.

## Setup in a React + Vite app

```sh
bun add github:Xantoom/xantoom-design#v1.0.0 @base-ui/react lucide-react class-variance-authority clsx tailwind-merge @fontsource-variable/geist @fontsource-variable/geist-mono
bun add -d tailwindcss @tailwindcss/vite tw-animate-css
```

```css
/* src/styles.css */
@import "tailwindcss";
@import "tw-animate-css";
@import "xantoom-design/base.css";
@import "xantoom-design/themes/xantoom.css"; /* or vixion.css, vixely.css, vexode.css */
@import "@fontsource-variable/geist/wght.css";
@import "@fontsource-variable/geist-mono/wght.css";
```

Inline `xantoom-design/theme-head.js` in `<head>` (after `<meta name="theme-color">`) to prevent light/dark flash.

Use standard shadcn/ui + Base UI components in `src/components/ui/`, and pull shared Xantoom pieces from the registry (`https://xantoom-design.xantoom.workers.dev/r/{name}.json`): `brand-mark`, `theme-toggle`, `status-page`, `confirm-dialog`, `toaster`.

## App identities (themes)

Every app shares the same **Catppuccin Latte (light) / Macchiato (dark)** grounds and **Geist** typography, and differentiates itself with its accent hue, corners, and picture ratio. See [references/themes.md](references/themes.md) for adding a new app.

| Theme | Hue | Radius | Pictures |
| --- | --- | --- | --- |
| `xantoom` | Peach | 1.0 (`0.625rem`) | 16:10 |
| `vixion` | Peach | Soft (`1.15`) | 3:1 |
| `vixely` | Blue | Sharp (`0.85`) | 16:9 |
| `vexode` | Teal | Sharp (`0.85`) | 4:5 |

## Core UI rules

Read [references/guidelines.md](references/guidelines.md) for full details. In short:

1. **Use shadcn/ui + Tailwind v4 tokens directly** (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`, `bg-sidebar`, `text-success`, `text-warning`, `text-destructive`). Never hardcode hex colors or duplicate shadcn layouts in big custom CSS files.
2. **Pages breathe**: one primary focal point, one primary button per screen, few facts at once. When in doubt, remove.
3. **Every state is handled**: empty, loading, error, long text (truncate + tooltip), destructive confirmation (`useConfirm()`).
4. **Accessible (WCAG 2.2 AA)** & **CSP-safe**: visible focus rings, `aria-label` on icon buttons, Lucide icons only, never color alone, prefer `@base-ui/react/toast` over runtime-injected `<style>` toasters.
5. **Responsive & i18n**: phone (360px) to wide desktop, light & dark, `Intl` for dates/numbers, plain words in French and English.
6. **Verify contrast** when adding custom theme tokens: `bunx xantoom-design contrast`.

## Growing the system

When a component or token is needed by two or more Xantoom apps, propose adding it to `xantoom-design` (tokens or `registry/`), and do it only once the user agrees.
