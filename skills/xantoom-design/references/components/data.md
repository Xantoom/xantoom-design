# Data and prose

Two families outside the full stylesheet, each imported where a page needs it: `components/data.css` and
`components/prose.css`.

| Markup | Notes |
| --- | --- |
| `<div class="x-toolbar"><div class="x-search">…</div><button class="x-button" popovertarget="f" aria-haspopup="true">Status <span class="x-count">2</span></button><div data-end>…</div></div>` | Above a table or a list: the search takes the room, `data-end` goes to the end. Data family |
| `<div class="x-rows" role="grid" tabindex="0">` | A long list drawn by the window: React's `VirtualRows` places its rows. Give it a height, or `data-fit`: as tall as its rows up to `--x-rows-max`. `data-columns` with `--x-columns` makes it a table: grid rows, a line between them, the `data-head` row kept on top |
| `<ol class="x-chat" aria-label="Chat"><li><time datetime="…">17:44</time><img class="x-chat-badge" src="…" alt="Moderator"><b class="x-readable" style="--x-color: #ff4500">Teo</b>: Adding the river next.</li></ol>` | A chat, newest last, one line per message: a quiet time, the badges, the name bold in its person's colour (`x-readable`), the words wrapping under the time. The colon is the app's, as its language writes it. An emote is an `<img>` in the words, a line and a half tall. No bubbles, no avatars |
| `<ul class="x-legend"><li data-series="1">Signups</li>…</ul>` | A chart's legend: each series a square of its colour and its name |
| `<article class="x-prose"><h2 id="setup">Setup <a class="x-anchor" href="#setup" aria-label="Link to this section" data-copied="Link copied">#</a></h2>…</article>` | Headings keep clear of a sticky bar when linked; their anchor shows on hover and focus. With `data-copied`, `copies()` also copies the section's address and shows the copied state (in the success colour; a second icon, a check, replaces the first if it has two). A link with `target="_blank"` or `rel="external"` ends with a small arrow. Prose family |
| `<div class="x-code"><pre><code>…</code></pre><button class="x-button x-code-copy" data-variant="ghost" data-size="sm" data-icon type="button" aria-label="Copy" data-copied="Copied"><svg>copy</svg><svg>check</svg></button></div>` | A code block on the sunken ground; `copies()` from `xantoom-design/extras.js` copies it and shows the check for two seconds. A file's name: `<p class="x-code-title">example.ts</p>` first in the block, a bar over the code that holds the button (always shown there) |

Chart series use `--x-series-1` to `--x-series-6` (blue, orange, green, magenta, violet, teal), each 4.5:1 on every
ground and under `--x-on-series`, in this order so neighbours differ in hue and lightness. Past six, group the rest
as "Other". `data-series="1"`–`"6"` on any element sets `--x-scope` (and `--x-scope-ink`) to that series, and the
accent inside it: a category badge, a tag, a tile.
