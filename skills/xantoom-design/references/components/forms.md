# Forms

```html
<!-- An inspector or properties row: the label at the start, the control at the end, the hint under both -->
<div class="x-field" data-layout="row"><label class="x-label" for="fps">Frame rate</label><input class="x-input" id="fps" …></div>
<div class="x-field">
  <label class="x-label" for="email">Email</label>
  <input class="x-input" id="email" name="email" type="email" autocomplete="email" required
         aria-describedby="email-hint" spellcheck="false" autocapitalize="none">
  <p class="x-hint" id="email-hint">…</p>
  <p class="x-error" id="email-error" hidden>…</p>   <!-- show it, set aria-invalid and aria-describedby -->
</div>
<input class="x-input" data-size="sm" …>             <!-- compact, for a dense toolbar or panel; data-size="lg" too -->
<input class="x-input" data-variant="inline" …>      <!-- in a row of properties: framed on hover and focus only -->
<textarea class="x-input" …></textarea>               <!-- grows with its content (field-sizing) -->
<select class="x-select" …><button><selectedcontent></selectedcontent></button><option>…</option></select>
<label class="x-check"><input type="checkbox" class="x-checkbox" name="…"> Label</label>
<label class="x-check"><input type="radio" class="x-radio" name="…"> Label</label>
<label class="x-check"><input type="checkbox" class="x-switch" switch role="switch"> Label</label>
<fieldset class="x-options"><legend>View</legend>
  <label><input type="radio" name="view" checked> List</label><label><input type="radio" name="view"> Grid</label>
</fieldset>                                           <!-- data-icons: icon-only, aria-label on each input -->
<fieldset class="x-radios"><legend>Encoding</legend>   <!-- a row per choice: its name, a fact at the end, what it does -->
  <label><input type="radio" class="x-radio" name="enc" checked><span>Original</span><small data-detail>MKV</small>
    <small>Nothing is encoded again.</small></label>
  <label data-locked><input type="radio" class="x-radio" name="enc" disabled><span>Sound only</span>
    <small>This video has no sound.</small></label>   <!-- data-locked: a lock, and the line says why -->
</fieldset>
<!-- data-fold on x-search: a magnifier until it is pressed, among the tools of a head (library.md) -->
<div class="x-search"><svg aria-hidden>…</svg><input class="x-input" type="search" placeholder=" " aria-label="…">
  <kbd class="x-kbd">/</kbd><button type="button" aria-label="Clear"><svg aria-hidden>…</svg></button></div>
<label class="x-dropzone"><svg aria-hidden>…</svg><strong>Drop files here</strong><span>or choose</span>
  <small>MP4, WebM · 4 GB</small><input type="file" accept="video/*"></label>   <!-- data-drag while dragging -->
<div class="x-slider"><div><label for="t">Warmth</label><output aria-hidden="true">+20</output></div>
  <input class="x-range" id="t" type="range" aria-valuetext="+20" style="--_low: 50%; --_high: 60%"><small>…</small></div>
  <!-- x-range: a thin track filled from --_low to --_high, or --x-range-track (a gradient) in its place -->
<div class="x-password"><input class="x-input" type="password"><button class="x-button" data-variant="ghost" data-icon
  data-size="sm" aria-pressed="false" aria-label="Show the password">…</button></div>
<input type="file" class="x-file">  <fieldset class="x-fieldset"><legend>…</legend>…</fieldset>
<div class="x-number" data-step="1"><span class="x-number-scrub" aria-hidden="true"><svg>…</svg></span>
  <input id="…" type="text" inputmode="decimal" role="spinbutton" aria-valuemin="1" aria-valuemax="500" aria-valuenow="20">
  <span class="x-number-unit">GB</span><span class="x-number-steps" aria-hidden="true">
  <button type="button" tabindex="-1" data-step="up"></button><button type="button" tabindex="-1" data-step="down"></button></span></div>
<section class="x-settings" aria-labelledby="rec"><h3 id="rec">Recording</h3><ul>
  <li><span class="x-setting-text"><label for="chat">Save the chat</label><small id="chat-d">…</small></span>
    <input type="checkbox" class="x-switch" switch role="switch" id="chat" aria-describedby="chat-d"></li>
  <li><span class="x-setting-text"><label for="q">Quality</label></span><select class="x-select" id="q">…</select></li>
</ul></section>
```

- A required field gets ` *` after its `.x-label` automatically.
- A label may start with an icon (`<label class="x-label"><svg aria-hidden>…</svg>Dark theme</label>`): it sits on the words' line, at their size.
- Invalid fields turn red on `:user-invalid` (after interaction) or `aria-invalid="true"`. On submit, move focus to
  the first error.
- `x-options` is for one choice among a few that stay visible (a view, an alignment). More than five, or a
  setting seldom changed: a select.
- `x-radios` is for choices that need a word each: what it does under the name, a format or a size at the end. The rows
  reach into the margins by `--x-space-2` so the radios line up with the text around them: leave that much at the sides.
  Plain names only: `x-options` side by side, or `x-check` radios.
- The search shows its shortcut while empty and its clear button once it is not: give it a placeholder (even `" "`).
- An option that cannot be picked now gets `disabled` on its radio: it stays in place, faded, and the arrow keys
  skip it. Say why next to the control, never only in a tooltip.
- A number is typed freely, dragged sideways from its grip (like a design tool's fields: one step per 4 px, Shift
  for ten), and stepped with the arrow keys or the two small arrows at its end (side by side on touch screens).
  Never − and + buttons on both sides. React: `NumberField`. Without React,
  `numbers()` from `xantoom-design/extras.js` gives it the same keys, steps and grip (limits from the input's
  `aria-valuemin` and `aria-valuemax`, the step from `data-step`).
- A drop zone is pressed to pick files or takes them dropped. Its file input stays hidden even pressed or focused (the
  zone shows the focus ring). Without React, `dropzones()` from `xantoom-design/extras.js` hands dropped files to the
  input, filtered by its `accept` and `multiple`, fires `input` and `change`, and sets `data-drag` while a file is over
  it.
- Settings: rows on the page, each a label, a muted line saying what it does, and the control at the end. The title
  reads like an `x-dl` term (never small grey capitals). When the frame is narrow, a control without room moves under
  its label; a select or a text field then takes the width, a number keeps its own.
- A combobox (a search picking one choice from a long list) and a colour field are React components (`Combobox`,
  `ColorField`); their CSS is `x-combobox` with an `x-menu[role="listbox"]`, and `x-color` with `x-swatch`.
- The select's `<button><selectedcontent>` is optional. Chromium and Safari 27 style the picker; elsewhere it is the
  native one.
