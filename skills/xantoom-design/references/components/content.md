# Content and feedback

## Content

| Markup | Notes |
| --- | --- |
| `<article class="x-card">` | A hairline edge, no shadow. `data-variant="flat"` drops the raised ground; `data-interactive` with one `<a class="x-card-link">` makes the whole card clickable. A card holds one object you can act on; text, settings and samples sit on the page without one, and a card never holds another |
| `<header class="x-card-head"><span class="x-card-mark">12</span><h3>…</h3>…</header>` | A card's heading row: the mark (a number, an icon, faint and without a box) centred on the title, anything after it at the end. A total in the title: `<h3>Recordings <span class="x-count">24</span></h3>` (quiet there). Actions: `<div class="x-card-actions">` |
| `<section class="x-card" data-flush><header class="x-card-head">…</header><div class="x-table-scroll">…</div></section>` | Content edge to edge (a table, a console, a list): the head keeps its padding and a line under it, a table loses its own frame |
| `<dl class="x-dl"><div><dt>Today</dt><dd>…</dd></div>…</dl>` | Labelled text: each term a small bold heading, its text muted and tight under it, the groups well apart. `data-layout="row"`: the term beside its text once the list is 32 rem wide. Never small uppercase grey labels over brighter text: the label must not look quieter than what it labels while weighing more |
| `<ul class="x-list"><li><a href="…">Compress a video</a></li>…</ul>` or `<dl class="x-list"><div><dt>Audio</dt><dd>MP3, FLAC</dd></div>…</dl>` | Ruled rows, the answer to a grid of cards: a hairline between, the ground left alone. A row that is one link is pressed anywhere; in a `<dl>`, the text goes under its term when narrow |
| `<span class="x-badge" data-tone="accent|success|warning|danger|info">` | Always with text, never colour alone. `data-tone` sets `--x-tone` (not inherited) for any component, the app's own included; without it, muted. `data-series="1"` to `"6"`: a category's badge, in its series colour |
| `<span class="x-delta" data-trend="up|down">+12.5 %</span>` | A change against the period before: up in success, down in danger (the app says which way is good); the sign says it too. React: `Delta` |
| `<span class="x-count">12</span>` | A number that grows (unread, results): a pill. A word goes in a badge |
| `<span class="x-avatar">AB</span>` or with an `<img alt>` | `data-size="sm|lg"`, `data-shape="tile"` (app-icon corner). A quiet ground by default; `data-hue style="--x-hue: 212"`: a colour of the person's own (React `seed`, `hueOf(id)`), readable in both themes |
| `<div class="x-avatars" role="group" aria-label="4 people here"><span class="x-avatar">…</span>…<span class="x-avatar" aria-hidden="true">+3</span></div>` | People together, overlapping, each ringed in the ground (`--_ring` on another ground). Past four, the rest as "+N". React: `AvatarStack` |
| `<nav class="x-toc" aria-label="…"><a href="#coasts">Coasts</a><a href="#light" data-level="2">…</a></nav>` | Contents of a long page; `contents()` from `xantoom-design/extras.js` marks the section being read (`aria-current="true"`): its text turns full strength, with no rail or stripe |
| `<figure class="x-figure"><button type="button" command="show-modal" commandfor="big" aria-label="Enlarge: …"><img …></button><figcaption>…</figcaption></figure>` and `<dialog class="x-dialog x-lightbox" id="big" aria-label="…" closedby="any">…<img …></dialog>` | A captioned picture that opens large |
| `<kbd class="x-kbd" data-mod>K</kbd>` | `data-mod`: `enhance()` adds ⌘ on Apple devices, Ctrl elsewhere (and says it to screen readers). Join keys with `&nbsp;` |
| `<button class="x-chip" type="button" aria-pressed="false">Places</button>` | A filter. A removable value: `<span class="x-chip">…<button type="button" aria-label="Remove …">×</button></span>` |
| `<span class="x-state" data-tone="danger"><svg aria-hidden>…</svg>Recording</span>` | A state is an icon and a word; `data-tone` only where it needs attention. `<span class="x-live">Live</span>` for live media. Nothing pulses |
| `<dl class="x-stats"><div class="x-stat"><dt>…</dt><dd>1 284</dd><span data-trend="up">+38 this week</span></div></dl>` | Key figures; the trend says it in words too. In `components/extras.css` |
| `<svg class="x-flag" aria-hidden="true"><use href="#flag-fr"/></svg>` | Every flag has one shape, 3:2, so flags line up in a row or a list; each symbol keeps its own drawing (`preserveAspectRatio="xMidYMid slice"`), a wider flag losing a sliver at its ends. Never a square, and always next to the language's name. Without React, `flag('fr')` from `xantoom-design/flags` returns the whole SVG (`flags` lists the codes, `flagDrawing()` gives the viewBox and drawing): no app draws its own |
| `<main class="x-status-page"><span class="x-status-icon"><svg aria-hidden>…</svg></span><p data-code>404</p><h1>…</h1><p>…</p><div class="x-cluster">…</div></main>` | 404, errors, offline: one layout everywhere, always with a way out. The icon is a faint glyph, never in a tile. In `components/extras.css` |
| `<div class="x-callout" data-tone="…" role="status"><svg aria-hidden>…</svg><p>…</p></div>` | Messages in the page, on a faint tint of their tone: no border and no side stripe. As tall as its text. Prefer them to toasts |
| `<div class="x-table-scroll" role="region" aria-label="…" tabindex="0"><table class="x-table">` | Sticky headers. `data-numeric` on number cells. `<tbody data-long>` renders only rows on screen |
| `<details class="x-accordion" name="group"><summary>…</summary><div>…</div></details>` | `name` makes the group exclusive |
| `<div class="x-empty"><svg aria-hidden>…</svg><h3>…</h3><p>…</p><a class="x-button">…</a></div>` | Every empty or error state offers a next step. No frame: space sets it apart |

## Feedback

```html
<progress class="x-progress" value="40" max="100" aria-label="Upload"></progress>   <!-- no value: indeterminate -->
<span class="x-spinner" role="status" aria-label="Loading…"></span>   <!-- data-size="sm" beside small text -->
<div class="x-loading" role="status" aria-label="Loading…"><span class="x-spinner" data-size="lg" aria-hidden="true"></span></div>
<!-- a page or a panel that waits: it fills its box and shows only after 400 ms, so a quick answer never flashes it -->
<span class="x-skeleton"></span>   <!-- size it (in the app layer) exactly like the content it stands for -->
<div class="x-banner" data-tone="warning" role="status"><svg aria-hidden>…</svg><p>…</p>
  <button class="x-button" data-size="sm">…</button><button class="x-banner-close" type="button" aria-label="…">…</button></div>
<!-- Scrubber, a media timeline (components/extras.css) -->
<div class="x-scrubber" role="slider" tabindex="0" aria-label="…" aria-valuemin="0" aria-valuemax="…" aria-valuenow="…"
  aria-valuetext="1:12:40" style="--value: 35%; --buffered: 62%"><div class="x-scrubber-track"></div>
  <div class="x-scrubber-thumb"></div><output aria-hidden="true">…</output></div>
```

The banner is about the app (an announcement, maintenance, an update): it stays until closed, across the top. The
scrubber is drawn by the CSS; the app sets `--value`, `--buffered`, `--hover` and the hovered time, and owns the
keyboard (arrow keys, `aria-valuetext` with the time).

Show a spinner or skeleton only after about 200 ms, and for at least about 400 ms once shown.
