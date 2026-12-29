# Xantoom UI & Art Direction Guidelines

## Layout & restraint

- **Open on the product itself**: show the data, table, editor, or media immediately. No marketing slogan or decorative hero inside an app.
- **One primary action per screen**: secondary actions live in ghost/outline buttons, dropdown menus, or row actions.
- **No nested boxes**: use cards for clearly grouped panels or visual items, not boxes inside boxes. Rows in a table or settings list share one container.
- **One fact per line**: avoid dot-separated metadata soup (`A · B · C`). Use columns, a second muted line, or remove unnecessary facts.
- **Brand gradient in small doses**: logo marks and primary focal points only — never on titles, card backgrounds, or borders.

## Interaction & performance

- **Fast & CSP-safe**: prefer Tailwind v4 utilities + Base UI headless primitives (`@base-ui/react`). Avoid runtime CSS-in-JS or libraries that inject inline `<style>` tags.
- **Zero FOUC**: inline `xantoom-design/theme-head.js` in `<head>` and pair with `xantoom-design/theme.js`.
- **Gesture-driven motion only**: fast (150–200ms) transitions on state changes, never idle pulsing/floating animations. Always respect `prefers-reduced-motion`.
- **Pointer feedback**: every interactive control shows `cursor-pointer` and a clear hover/focus state.

## Accessibility & i18n

- **WCAG 2.2 AA**: 4.5:1 text contrast, 3:1 UI borders, visible focus rings (`focus-visible:outline-ring`), minimum 24px targets (44px on touch).
- **Icons**: Lucide only. Decorative icons get `aria-hidden="true"`; icon-only buttons always have `aria-label` and a tooltip/title.
- **Plain words**: sentence case, active verbs ("Supprimer", "Enregistrer"), no filler. Format dates and numbers via `Intl`.
