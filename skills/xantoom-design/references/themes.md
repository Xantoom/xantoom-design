# App Themes & Hue Registry

All Xantoom apps share the same Catppuccin Latte (light) / Macchiato (dark) grounds (`tokens/xantoom.tokens.json`) and Geist typography. A theme only customizes:

- **Brand & primary fill** (`--primary`, `--primary-foreground`, `--brand-gradient`, `--fill-gradient`)
- **Text accent & focus ring** (`--accent-text`, `--ring` — must pass 4.5:1 WCAG AA on every surface)
- **Corner softness** (`--radius` multiplier)
- **Picture ratio** (`--picture-ratio`)

## Assigned hues

| App | Theme file | Hue | Radius scale | Picture ratio |
| --- | --- | --- | --- | --- |
| `xantoom.dev`, `xantoom-admin` | `xantoom.css` | Peach | `1.0` | `1.6` (16:10) |
| `Vixion` | `vixion.css` | Peach | `1.15` | `3.0` (3:1) |
| `Vixely` | `vixely.css` | Blue | `0.85` | `1.778` (16:9) |
| `Vexode` | `vexode.css` | Teal | `0.85` | `0.8` (4:5) |

Free hues for future apps: **green**, **violet/mauve**, **rose/pink**, **amber/gold**.

## Adding a new app theme

1. Add `tokens/themes/<app>.tokens.json` (copy an existing theme file and adjust `brand`, `fill`, `on-fill`, `accent`, `shape`).
2. Add the app SVG logo to `brand/<app>.svg`.
3. Run `bun run check` in `xantoom-design` to verify WCAG AA contrast in both light and dark modes and regenerate `dist/`.
