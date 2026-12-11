# Data, media and prose

Three families outside the full stylesheet, each imported where a page needs it: `components/data.css`,
`components/media.css`, `components/prose.css`.

| Markup | Notes |
| --- | --- |
| `<div class="x-toolbar"><div class="x-search">…</div><button class="x-button" popovertarget="f" aria-haspopup="true">Status <span class="x-count">2</span></button><div data-end>…</div></div>` | Above a table or a list: the search takes the room, `data-end` goes to the end. Data family |
| `<div class="x-popover" id="f" popover><div class="x-facet"><label><input type="checkbox" class="x-checkbox">Done<small>12</small></label>…</div></div>` | A facet's values, each with how many records have it. React: `FacetFilter` |
| `<ul class="x-tree" role="tree" aria-label="…"><li role="treeitem" aria-expanded="true" aria-selected="false" tabindex="0"><span class="x-tree-row">…<span>Label</span></span><ul role="group">…</ul></li></ul>` | A folder has `aria-expanded` and a chevron, a leaf neither; the keys, renaming and moving come with React's `Tree`. A row's own buttons go in `<span class="x-tree-actions">` at its end, shown on hover and focus where there is a pointer. While moving, `data-dragged` fades the row and `data-drop="before|into|after"` marks where it lands |
| `<div class="x-rows" role="grid" tabindex="0">` | A long list drawn by the window: React's `VirtualRows` places its rows. Give it a height, or `data-fit`: as tall as its rows up to `--x-rows-max`. `data-columns` with `--x-columns` makes it a table: grid rows, a line between them, the `data-head` row kept on top |
| `<ul class="x-legend"><li data-series="1">Signups</li>…</ul>` | A chart's legend: each series a square of its colour and its name |
| `<div class="x-chart-tip"><p>Nov 28</p><dl><div data-series="1"><dt>Signups</dt><dd>128</dd></div></dl></div>` | What sits under the pointer in a chart; the app places it |
| `<div class="x-player" data-x-scheme="dark"><video …></video><div class="x-player-bar">…play… <div class="x-scrubber">…</div><span class="x-player-time">0:43 / 2:04</span><div class="x-volume">…mute… <input class="x-range" type="range" aria-label="Volume"></div></div></div>` | A player: the picture on the stage ground, the bar on a scrim while the pointer or focus is on it, and always while paused (`data-paused`) or on a touch screen. The level folds away under 28 rem. Media family, with the scrubber from extras |
| `<article class="x-prose"><h2 id="setup">Setup <a class="x-anchor" href="#setup" aria-label="Link to this section" data-copied="Link copied">#</a></h2>…</article>` | Headings keep clear of a sticky bar when linked; their anchor shows on hover and focus. With `data-copied`, `copies()` also copies the section's address and shows the copied state (in the success colour; a second icon, a check, replaces the first if it has two). A link with `target="_blank"` or `rel="external"` ends with a small arrow. Prose family |
| `<div class="x-code"><pre><code>…</code></pre><button class="x-button x-code-copy" data-variant="ghost" data-size="sm" data-icon type="button" aria-label="Copy" data-copied="Copied"><svg>copy</svg><svg>check</svg></button></div>` | A code block on the sunken ground; `copies()` from `xantoom-design/extras.js` copies it and shows the check for two seconds. A file's name: `<p class="x-code-title">example.ts</p>` first in the block, a bar over the code that holds the button (always shown there) |

Chart series use `--x-series-1` to `--x-series-6` (blue, orange, green, magenta, violet, teal), each 4.5:1 on every
ground and under `--x-on-series`, in this order so neighbours differ in hue and lightness. Past six, group the rest
as "Other". `data-series="1"`–`"6"` on any element sets `--x-scope` (and `--x-scope-ink`) to that series, and the
accent inside it: a category badge, a tag, a tile.
