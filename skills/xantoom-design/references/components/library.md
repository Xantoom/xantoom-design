# Library

Things known by their picture, all on one page: `xantoom-design/components/library.css` (not in the full sheet; with
`forms` for the field and `content` for avatars and chips). Whole pages: `demo/library.html`, `demo/streamer.html`.

```html
<header class="x-list-head"><div class="x-list-row">
  <h1>12 streamers</h1>
  <div data-chips><button class="x-live-count" type="button">5 live</button>…<span class="x-chip">…</span></div>
  <div data-end>
    <div class="x-search" data-fold><svg aria-hidden>…</svg><input type="search" placeholder="Name" aria-label="…"></div>
    <button class="x-button" data-variant="ghost" popovertarget="filters" aria-label="Filter"><svg>…</svg><span>Filter</span></button>
  </div>
</div></header>

<ul class="x-gallery">
  <li class="x-picture-card">
    <div class="x-picture"><img src="…" alt="" loading="lazy"></div>
    <span class="x-mark" data-tone="live">Recording 2:31</span>
    <span class="x-on-air"><span class="x-avatar"><img src="…" alt=""></span><span>Live</span></span>
    <div class="x-picture-words"><h2><a href="…">Name</a></h2><p>Last stream yesterday</p></div>
    <a class="x-picture-act" href="…" aria-label="Watch" data-tip="Watch"><svg aria-hidden>…</svg></a>
  </li>…
</ul>
```

| Part | Notes |
| --- | --- |
| `x-list-head` | How many there are is the title. At the end, ghost buttons: narrow, they keep their icon alone, so each has an `aria-label`. An active filter is a removable `x-chip` in `data-chips` |
| `x-live-count` | How many are on air, a press shows them alone |
| `x-search[data-fold]` | A magnifier that turns into the field once pressed, and back when left empty. No script. It needs a `placeholder` |
| `x-gallery` | As many cards as fit, larger on a very wide window. `data-min="sm"` for tall pictures, `"lg"` for large ones. Put it in `x-container data-width="wall"` |
| `x-picture-card` | The whole card opens the title's link. `data-off`: grey until pointed at. The avatar, optional, sits across the picture's edge |
| `x-picture` | The theme's shape (`--x-picture-ratio`; set it on a gallery that needs another). `data-stand-in` on a borrowed picture blurs it |
| `x-mark` | Out of the ordinary only. `data-tone="live"` or `"warning"`; without, a plain fact. `data-corner="end"` inside `x-picture`: a length |
| `x-picture-act` | The one thing to do without opening it, on the picture |
| `x-picture-words p > a[data-tip][tabindex="-1"]` | A line that may be cut, whole on hover |
| `x-on-air` | In `content`: the ring and the word. `data-ring` for a picture under 48 px |

**Sorting and filtering** go through `glide(update)` from `xantoom-design/extras.js`: the cards travel to their new place
(the page cross-fades where the browser cannot follow them). In React, `glide(() => flushSync(() => setSort(next)))`.

**A quantity**: `x-meter-button` holds an `x-meter` and opens its exact figures (`x-shares` in an `x-popover`) under the
pointer with `data-hover`, or with a press. React: `<Popover hover>`, `<Meter shares>`, `<Shares>`.
