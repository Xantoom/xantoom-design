# Pages

Where to start for the pages every project needs, taken from the apps that already work. They give the order of things
and the components, not the look: the app's object ([art-direction.md](art-direction.md)) is what makes the page its own.
Leave a model as soon as the content asks for it, and drop any part the app has nothing real to put in.

The frame of a site is always `x-site-header`, `<main id="main">` and `x-site-footer` ([components/frame.md](components/frame.md)).
A section is `<section class="x-container x-stack">`, its `<h2>` first, 64 px from the next.

## Home of a site

1. **The object**, working: drop a file, move the map, play the stream. One `<h1>` that names the product, close to it.
   One primary action, or none when the object is the action.
2. **What it does**, as the list of real tasks (`x-list`, one link per task), or one large capture with the few views
   worth showing. Not a grid of features with icons.
3. **The facts people look for**: formats, limits, platforms, prices (`<dl class="x-list">`).
4. **Questions** people really ask (`x-accordion`), five or six at most.
5. The foot. No closing call to action that repeats the first.

## Tool or editor

Full window, no page scroll: `x-shell`, or the app's own grid. The content in the middle on `--x-stage` or the ground; a
bar over it with the file's name and the export (the only primary button); the panels at the sides as rows
(`x-field data-layout="row"`, `x-slider`, `x-number`), under headings without boxes. Before a file is
open, the whole window is the drop zone (`x-dropzone`). On a phone: the content on top at full width, the tools at the
bottom, one panel at a time.

## List and its detail

`x-toolbar` (search, facets, view at the end), then `x-table` or `x-rows` when the things are compared, `x-grid` of
`x-card data-interactive` only when their picture is how one recognises them. The count sits in the title (`x-count`). An
empty result says which filter to remove. A detail opens as its own page with an address, or beside the
list (`x-split`) when one goes through them in a row; a dialog is for a question, not for a page.

## Settings

One column of `x-settings` groups, at most 44 rem (`x-container data-width="narrow"`), in the order people look for them,
the destructive ones last in their own group. Each change applies at once, without a save button; what cannot
(a password, an e-mail) has its own small form. Over about six groups, `x-navlink` links at the side.

## Admin

What needs an answer first (`x-callout` with its action), then the tables or rows where the work happens. A figure is
said where it is read: a sentence above its table ("38 recordings this week, 6 % of the disk left"), a column, a
chart's title. Never a row of tiles with a big number and a small label: that is the screen every generated admin
shows, and it answers no question. A chart only for something that moves over time, large enough to read, with its
`x-legend`. No greeting.

## Pricing

The plans side by side with the same rows in the same order, the price in `--x-text-3xl`, the differences first. One
primary button: the plan most people need, said plainly. Then what is the same for all, how to leave, and the
questions about money. Below about three plans and five rows, a table beats columns.

## Sign in

`x-container data-width="narrow"`, the logo and name, one `<h1>`, the providers as `x-button data-block`, then the e-mail
field. Nothing beside it: no picture, no quote. Sign-up says what is asked and why in one line. Errors stay by their
field (`x-error`).

## Text: help, legal, changelog

`x-prose`, a date at the top when it matters, `x-anchor` on headings.
A changelog is one `<section>` per version, newest first, without tags or colours.

## Not found, offline, broken

`x-status-page` (or React's `ErrorPage`): what happened, and one way out that works.
