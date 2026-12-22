# Overlays

```html
<!-- Modal dialog (a bottom sheet on phones; data-variant="sheet" is a side sheet; data-size="lg") -->
<button class="x-button" command="show-modal" commandfor="confirm">Delete…</button>
<dialog class="x-dialog" id="confirm" aria-labelledby="confirm-title" closedby="any">
  <h1 id="confirm-title">…</h1><p>…</p>
  <form method="dialog" class="x-dialog-actions">
    <button class="x-button" value="cancel" autofocus>Cancel</button>
    <button class="x-button" data-variant="danger" value="delete">Delete</button>
  </form>
</dialog>

<!-- Alert: a narrow question; its icon in the tone, its sentence announced with it -->
<dialog class="x-dialog" role="alertdialog" id="drop" aria-labelledby="drop-title" aria-describedby="drop-text" closedby="closerequest">
  <header class="x-dialog-head" data-tone="danger"><svg aria-hidden>…</svg><h1 id="drop-title">Delete this recording?</h1>
    <p id="drop-text">…</p></header>
  <form method="dialog" class="x-dialog-actions"><button class="x-button">Cancel</button>
    <button class="x-button" data-variant="danger" value="delete">Delete</button></form>
</dialog>

<!-- Popover / menu (a group of buttons; add role="menu" + role="menuitem" only with enhance()) -->
<button class="x-button" popovertarget="actions" aria-label="More"><svg aria-hidden>…</svg></button>
<div class="x-menu" id="actions" popover>
  <p class="x-menu-label">…</p>
  <button class="x-menu-item" type="button"><svg aria-hidden>…</svg>Rename…<kbd class="x-kbd">F2</kbd></button>
  <button class="x-menu-item" type="button"><span class="x-menu-text"><span>English</span><small>298 lines</small></span><span data-detail>SRT</span></button>
  <button class="x-menu-item" type="button" aria-haspopup="menu" popovertarget="export">Export</button>
  <div class="x-menu" id="export" popover>…</div>
  <hr class="x-menu-separator">
  <button class="x-menu-item" type="button" data-tone="danger">Delete…</button>
</div>
<div class="x-popover" id="details" popover>…</div>
<!-- Three kinds of text, three looks: a group's label is small, bold and muted, with more room above it than between
     items; an item is plain text; its second line is small and muted, tight under it. The chosen item is marked by its
     check alone, never bold (bold would read as a heading). A disabled item fades whole, so it never passes for a label. -->

<!-- Language menu, the same in every app: the language icon (LanguagesIcon's drawing) opens the languages, each with its
     flag and its own name in its own lang, the current one marked; the tooltip names it on its second line. Never a flag
     or a globe on the button. React: <LanguageMenu>. -->
<button class="x-button" data-variant="ghost" data-icon popovertarget="lang" aria-label="Langue" data-tip="Langue" data-tip-sub="Français"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5h11M7.5 2v3M11 5c-.7 4.3-3.3 7.6-7.5 9.8M4.6 8.7c1.4 2.4 3.6 4.3 6.4 5.5M12 22l5-11 5 11M13.8 18.5h6.4"/></svg></button>
<div class="x-menu" id="lang" popover>
  <a class="x-menu-item" href="/fr/" hreflang="fr" lang="fr" aria-current="true"><svg class="x-flag" aria-hidden="true">…</svg>Français</a>
  <a class="x-menu-item" href="/en/" hreflang="en" lang="en"><svg class="x-flag" aria-hidden="true">…</svg>English</a>
</div>

<!-- Command palette (components/extras.css): a dialog with a search and a listbox; the app filters, enhance() adds the keys -->
<dialog class="x-dialog x-command" id="palette" aria-label="Commands" closedby="any">
  <label class="x-command-search"><svg aria-hidden>…</svg><input role="combobox" aria-expanded="true"
    aria-controls="palette-list" aria-autocomplete="list" aria-label="Search commands"></label>
  <div class="x-command-list" role="listbox" id="palette-list" aria-label="Results">
    <div role="group" aria-labelledby="g-pages"><span id="g-pages">Pages</span>
      <div role="option" id="o-1" aria-selected="true"><span>…</span><small>…</small></div></div>
  </div>
  <footer><span><kbd class="x-kbd">↑</kbd> <kbd class="x-kbd">↓</kbd> …</span></footer>
</dialog>

<!-- Tooltip, in every browser: enhance() shows one on mouse hover and keyboard focus -->
<button class="x-button" data-icon aria-label="Bold" data-tip="Bold" data-tip-sub="Ctrl B"><svg aria-hidden>…</svg></button>

<!-- Toasts: one region per page, filled by toast() -->
<section class="x-toaster" popover="manual" role="region" aria-label="Notifications" data-close-label="Dismiss"></section>
```

```js
import { enhance, toast, closeTopLayer } from 'xantoom-design/js';
enhance();
toast(t('saved'), { tone: 'success', timeout: 6000 });   // persistent without timeout
toast(t('trashed'), { tone: 'success', action: { label: t('undo'), onSelect: restore } });
```

- Content that may outgrow a phone's screen (a form, a list) goes in `<div class="x-dialog-body">`, between the title and
  `.x-dialog-actions`: it scrolls, they stay in sight. The submit button sits in the actions, tied by `form="<form id>"`.
- Dialogs: name them (`aria-labelledby`); `enhance()` puts focus on `[autofocus]`, else the first field, else the
  first action (the safe one: the main action is last). Close with
  `<form method="dialog">` or `command="close"`. No `role="dialog"`, `aria-modal`, focus trap or scroll lock: the
  browser does all of it. A form whose edits would be lost does not close on a click outside: `closedby="closerequest"` once something changed
  (Cancel, the close button and Escape still do). Use `command="request-close"` and a `cancel` handler to ask first.
- Menus and popovers anchor to their invoker where CSS anchor positioning exists, and flip at screen edges. Elsewhere
  `enhance()` places them under their button (above it when there is no room), keeps them there as the page or a box
  scrolls, and closes them once the button is out of sight.
- A long menu: `style="--rows: 6"` shows six items and half the seventh, then scrolls.
- A menu item with `aria-current` (a language, a sort order) gets a check at its end. After a value (`data-detail`),
  items that say `aria-checked="false"` or `aria-current="false"` keep the check's place, so the values stay in line.
- With `enhance()`, typing in a menu moves to the next item starting with those letters (accents and case aside).
- `data-hover` on a button that opens a popover: a mouse resting on it opens the panel too, a press keeps it. For the exact
  figures behind a gauge, never for something the press does not give.
- A submenu is an item with `aria-haspopup="menu"` and `popovertarget` followed by its own `.x-menu`: a chevron at
  its end, opened by a click, a short hover, Enter or the right arrow (the left one goes back; both flip right to
  left). It sits beside its item, or under it when there is no room. One level only: deeper menus are a dialog.
- The command palette keeps focus in its search; arrow keys, Home and End move the active option
  (`aria-activedescendant`), Enter clicks it, and the first visible option becomes active after each input.
- Tooltips: `data-tip` (and `data-tip-sub`, a quieter second line) on any element; `data-tip-img` puts a picture
  above the text (an icon, a flag: whole, 3.5 rem high) and `data-tip-poster` a 3:4 cover (10 rem high). One shared
  tooltip shows on mouse hover (after 450 ms; at once on a neighbour) and keyboard focus, above its trigger or under
  it, and hides on Escape, a press, a scroll or when the window loses focus. The pointer can move onto it to read it
  (WCAG 1.4.13): it stays while the pointer is on it. It names a trigger that has none and
  describes one whose name says something else (`aria-description`). One that repeats its trigger's words shows only
  when an ellipsis or a line clamp cuts them: a text that may be cut carries itself whole in `data-tip`. On touch, a tap on anything but a control (a
  link, a button, a field, a label, a switch, a slider, a tab) shows it, and a second tap or a tap elsewhere hides
  it; a control does what it does instead, so never put needed information only there.
- A toast sits on a faint tint of its tone, with no side stripe, its tone's icon first. Toasts are for supplemental
  news; keep their actions available elsewhere. One action at most (`action: { label, onSelect }`), the way back from
  what just happened ("Undo"): it closes the toast, and a toast with an action stays until it is used or dismissed
  unless `timeout` says otherwise. During a modal, `toast()` moves the
  region into the modal (the page behind is inert), so a toast shows over it, clickable, and moves back when it
  closes.
- An alert (`role="alertdialog"`) asks one question that needs an answer: no click outside
  (`closedby="closerequest"`), focus on the safe action.
