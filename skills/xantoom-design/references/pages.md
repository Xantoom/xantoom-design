# Pages

The pages most apps end up needing, whole, for one made-up hiking journal: live at
<https://xantoom-design.xantoom.workers.dev/> and in `demo/` of the repository. Open the closest one, then read its source
(from a checkout, or `https://raw.githubusercontent.com/Xantoom/xantoom-design/main/demo/<file>`): the markup, the page's own
CSS and its script are all in the one file.

They are for a page an app does not have yet. A page it has is changed from what it is, never replaced by one of these. Keep
the order and the restraint, put the app's content in: what does not suit it goes.

| To make | Start from | What to keep |
| --- | --- | --- |
| A product's front page | `home.html` | What it is, the product at work right under it (one can use it), then the doubts one has before starting. Nothing else |
| Plans | `pricing.html` | The title says what is free. A card for each, the same facts in the same order, one put forward |
| An article, a guide, a legal page | `article.html` | One column of `x-prose`, the contents beside it only when there is room. What the text speaks of is there, at work |
| News, a changelog | `changelog.html` | The date stays beside its text; each entry shows what changed, then says it. No tags, no colours |
| Sign in | `sign-in.html` | The quick ways, then an email and its code. Beside them, what one comes back to; a phone keeps the form alone |
| The first day | `first-use.html` | No empty list and no tour: the page is the one thing to do, and an example for who has nothing at hand |
| Everything one has, by picture | `gallery.html` | One field in the middle of the bar, `x-list-head`, `x-gallery`. No tabs, no filter bar |
| Things one compares | `table.html` | The same head; heads that sort; a small drawing where shapes compare better than figures; what a selection can do takes the head's place |
| One thing and all it holds | `detail.html` | What only this thing has comes first (here its map and its profile, tied together), its facts and notes beside it, then what it holds |
| Create or edit | `form.html` | What is known already is shown, only the rest is asked. The error under its field, the first one focused |
| An overview, an admin home | `dashboard.html` | The title is the figure that matters, the chart proves it against last year, then two short cards. No tiles of big numbers |
| Members, users | `members.html` | One card of rows, what each may do at its end, those invited apart. Removing can be undone |
| Settings | `settings.html` | The names of the groups on one side, their `x-settings` on a card beside them, applied at once, what cannot be undone last |
| Not found, offline, broken | `404.html`, `offline.html` | What happened, what still works, one way out |

## In every page

- A site has `x-site-header` and `x-site-footer`. An app with several pages has the `x-app` frame, one with a single home a
  bar with its field ([frame.md](components/frame.md)); neither has a footer.
- A list to compare rather than recognise is an `x-table` or `x-list`, under the same `x-list-head`.
- A detail is a page with an address. A dialog asks a question; it is not a page.
- An empty result says which filter to remove, and has the button that does it. Before the first item, the page shows how
  to add one.
