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
| Plans | `pricing.html` | The same facts in the same order for each, one put forward |
| An article, a guide, a legal page | `article.html` | One column of `x-prose`, the contents beside it only when there is room |
| News, a changelog | `changelog.html` | The date stays beside its text. No tags, no colours |
| Sign in | `sign-in.html` | One narrow column: the quick ways, then an email and its code. Nothing beside it |
| The first day | `first-use.html` | No empty list and no tour: the page is the one thing to do |
| Everything one has, by picture | `gallery.html` | One field in the bar, `x-list-head`, `x-gallery`. No tabs, no filter bar |
| Things one compares | `table.html` | The same head; heads that sort; what a selection can do takes the head's place |
| One thing and all it holds | `detail.html` | What only this thing has comes first (here its map and its profile, tied together), its facts and notes beside it, then what it holds |
| Create or edit | `form.html` | Few fields, in the order one thinks of them. The error under its field, the first one focused |
| An overview, an admin home | `dashboard.html` | The title is the figure that matters, the chart proves it against last year, then two short cards. No tiles of big numbers |
| Members, users | `members.html` | A row for each, what they may do at its end, those invited apart. Removing can be undone |
| Settings | `settings.html` | One narrow column of `x-settings`, applied at once, what cannot be undone last |
| Not found, offline, broken | `404.html`, `offline.html` | What happened, what still works, one way out |

## In every page

- `x-site-header`, `<main id="main">`, and `x-site-footer` on a site; an app that fills its window has no footer.
- A list to compare rather than recognise is an `x-table` or `x-list`, under the same `x-list-head`.
- A detail is a page with an address. A dialog asks a question; it is not a page.
- An empty result says which filter to remove, and has the button that does it. Before the first item, the page shows how
  to add one.
