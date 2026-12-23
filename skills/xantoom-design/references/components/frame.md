# Navigation and the frame of a site

## Navigation

```html
<a class="x-skip-link" href="#main">Skip to content</a>            <!-- first element of <body> -->
<a class="x-navlink" href="/projects" aria-current="page"><svg aria-hidden>…</svg>Projects</a>
<div class="x-tabs">
  <div class="x-tablist" role="tablist" aria-label="…">
    <button class="x-tab" type="button" role="tab" id="t-a" aria-selected="true">A</button>
    <button class="x-tab" type="button" role="tab" id="t-b">B</button>
  </div>
  <div role="tabpanel" aria-labelledby="t-a" tabindex="0">…</div>
  <div role="tabpanel" aria-labelledby="t-b" hidden="until-found">…</div>
</div>
```

The current `x-navlink` gets the chosen ground (`--x-chosen`) and its icon in the accent, never a stripe on its edge.
Tabs show one of a few views of the same thing, and are rarely needed: pages and a title do more. They are not page
navigation: use links with `aria-current` for that. Write the initial state in the HTML.
`enhance()` adds selection, arrow keys, Home and End, find-in-page, and scrolls the selected tab into view. Put no
padding on the panel itself: put it on a child.

## The frame of an app

For an app with several pages one goes back and forth between: `xantoom-design/components/app.css`, with `navigation` and
`overlays`. Its pages stand on the side, the open one is a sheet laid on the ground. An app that is one home and a page
per thing does not need it: its bar with a field in the middle is enough (below). An app never takes it without being asked.

```html
<div class="x-app">
  <aside class="x-app-side" id="side" popover aria-label="Menu">
    <a class="x-site-name" href="/"><svg aria-hidden>…logo…</svg><span translate="no">Vexode</span></a>
    <nav aria-label="Main"><a class="x-navlink" href="/" aria-current="page"><svg aria-hidden>…</svg><span>Hikes</span></a>…</nav>
    <div data-end><a class="x-navlink" href="/settings">…</a>
      <button class="x-app-account" type="button" popovertarget="account" aria-haspopup="menu"><span class="x-avatar" data-size="sm">…</span><span translate="no">Ana Ferreira</span><svg aria-hidden>…</svg></button>
      <div class="x-menu" id="account" popover role="menu" aria-label="Account">…</div></div>
  </aside>
  <div class="x-app-panel">
    <div class="x-app-bar" data-x-pinned>
      <button class="x-button" data-variant="ghost" data-icon data-menu type="button" popovertarget="side" aria-label="Menu">…</button>
      <nav aria-label="You are here"><ol><li><a href="/">Hikes</a></li><li aria-current="page">Col du Loup</li></ol></nav>
      <div data-end>…language, theme…</div></div>
    <main id="main">…</main>
  </div>
</div>
```

- Three to six pages on the side, an icon and one word each; settings and the account at its foot. No groups, no counts.
- Under 60 rem the same element is a drawer: a native popover, opened by the button marked `data-menu`. In an app that
  changes page without loading, close it (`hidePopover()`) when a link is followed.
- The bar says where one is and leads back up; a phone keeps the way back alone. A field that adds or finds goes in its
  middle: `<div data-middle><div class="x-search">…</div></div>`, on a second line on a phone.
- The title is the page's own `<h1>`, under the bar. What stands on the sheet and is acted on is a card, on the raised ground.

## Header and footer

The same frame for every site, in its own family: `xantoom-design/components/site.css` (with `navigation`, and `overlays`
for the menu). It holds no size an app would fight: the column comes from `x-container`, whose width the app may change.

```html
<header class="x-site-header"><div class="x-container">
  <a class="x-site-name" href="/"><svg aria-hidden>…logo…</svg><span translate="no">Vixely</span></a>
  <nav aria-label="Main"><a class="x-navlink" href="/tools" aria-current="page">Tools</a>…</nav>
  <div data-end>…language… …theme…
    <button class="x-button" data-variant="ghost" data-icon data-menu popovertarget="nav" aria-label="Menu">…</button>
    <div class="x-menu" id="nav" popover>…the same links as x-menu-item…</div>
    <a class="x-button" data-variant="primary" href="/edit">Open the editor</a></div>
</div></header>

<footer class="x-site-footer"><div class="x-container">
  <div><strong translate="no">Vixely</strong><p>…one line…</p></div>
  <nav aria-label="Product"><h2>Product</h2><a href="…">…</a>…</nav>…
</div></footer>
<footer class="x-site-footer" data-line><div class="x-container"><p>…</p><nav aria-label="…"><a href="…">…</a></nav></div></footer>
```

- The bar stays at the top, solid, with a hairline. A link target elsewhere lands 64 px below the top so the bar does
  not cover it; inside the bar that margin is off. An app's own sticky or fixed bar takes `data-x-pinned` for the same
  reason, or each press on a control in it scrolls the page. Its links leave for the menu button when it has less than 48 rem (or
  64 rem with `data-fold="wide"`, for more than five links): the same links go in both, `data-menu` marks the button.
- The logo is an `<svg>`, an `x-tile` or React's `<Brand>`, at 30 px. The name goes in a `<span>` after it: under 24 rem, beside a worded action, only the logo shows.
- An app that has no sections (a home, then one page per thing) takes one field in place of the links:
  `<div data-middle><div class="x-search">…</div></div>`. It centres, and goes to a second line on a phone;
  `data-middle="wide"` hides it there. React: `<AppBar>`.
- At the end, always in this order: language, theme, menu, the one action.
- A footer of groups puts the name first, on a row of its own under 56 rem. `data-line` is for a small site: one row.
  Its links are underlined under the pointer and the keyboard.
- A long page (more than three screens) ends with `<a class="x-to-top" href="#" aria-label="Back to top" data-tip="Back
  to top"></a>` (shown by `enhance()`): fixed in the end corner, shown once the page has scrolled two screens. The
  arrow is drawn by the CSS; a press goes up and gives the keyboard back to the top. One per page, never on a short one.
  Content blockers with annoyance lists hide an element named exactly "Back to top": the person chose that, so do not
  work around it.
