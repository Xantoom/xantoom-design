# Pages

Whole pages to start from, live at <https://xantoom-design.xantoom.workers.dev/> and in `demo/` of the repository. Open the
closest one, then read its source (from a checkout, or
`https://raw.githubusercontent.com/Xantoom/xantoom-design/main/demo/<file>`): the markup, the page's own CSS and its script
are all in the one file. Keep the order and the restraint, replace the object: a page that only changed words is a copy.

| To make | Start from | What to keep |
| --- | --- | --- |
| Everything one has, by picture (channels, projects, films) | `library.html`, approved | `x-site-header` with one field in its middle, `x-list-head`, `x-gallery`. No tabs, no filter bar |
| One of them, and what it holds | `streamer.html` | Its banner and face, its name as the title, one primary action, the rest in one menu, then a gallery |
| A tool | `editor.html` | The whole window, no page scroll. The file in the middle, one panel of settings in rows, export as the only primary button. On a phone the file on top, the panel under it |
| A text and its object (codex, article, documentation) | `codex.html` | The object beside the text and still while it scrolls, above it on a phone. Facts as `x-dl data-layout="row"` |
| Settings | `settings.html` | One narrow column of `x-settings`, each change applied at once, the destructive ones last |
| Admin | `admin.html` | What needs an answer first, figures inside a sentence, then tables. No tiles of big numbers |
| Pricing | `pricing.html` | The same rows in the same order for each plan, one primary button |
| Sign in | `sign-in.html` | Providers, then the e-mail. Nothing beside it |
| Changelog, help, legal | `changelog.html` | `x-prose`, no tags or colours |
| Not found, offline, broken | `404.html`, `offline.html` | What happened and one way out |

## A site's home

No model yet: draw it from the app's object. The object works on the first screen (drop a file, move the map), with an `<h1>`
naming the product. Then what it does as a list of real tasks or one large capture, the facts people look for (formats,
limits, prices), the questions really asked, the foot. No grid of features, no closing call to action.

## In every page

- `x-site-header`, `<main id="main">`, and `x-site-footer` on a site; an app that fills its window has no footer.
- A list to compare rather than recognise is an `x-table` or `x-list`, under the same `x-list-head`.
- A detail is a page with an address. A dialog asks a question; it is not a page.
- An empty result says which filter to remove, and has the button that does it. Before the first item, the page shows how
  to add one.
