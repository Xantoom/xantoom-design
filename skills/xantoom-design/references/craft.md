# Craft and anti-slop

AI-generated interfaces converge on the same visual and copywriting clichés because they copy statistical averages
instead of making decisions. Every rule below names a specific tell and what to do instead.

## Visual tells

- **No coloured side stripe on a box.** Never put a thick `border-inline-start` (or inset side shadow) on a rounded
  card, callout, quote, toast or list item — it tapers awkwardly around `border-radius` and turns every block into a
  fake alert. Use a faint tone tint (`x-callout`) or an icon to signal tone.
- **No decorative status dots.** A coloured dot belongs only to a real, live, changing state (online, recording, active
  job, server health), always paired with text (never colour alone). Never put a dot in a static badge, category pill,
  announcement or heading (`● New`, `● Beta`, `● AI-powered`). Only pulse a dot while something is actively running.
- **No stacked eyebrows or decorative kickers.** Do not place small uppercase tracked-out labels above headings or
  quotes, and never stack two or three layers of them. If deleting a label above a heading loses no meaning, delete it.
  When a section genuinely needs a label over its content, use `x-dl` or `x-card-head`: bold in the text colour, value
  muted beneath.
- **No raw emojis or sparkles as UI chrome.** Never use system emojis (`✨`, `🚀`, `⚡`, `🔥`, `🧠`) as icons in
  buttons, headings, badges or feature lists, and never use `✨` as a shorthand for "AI" or "new". Use consistent vector
  icons or plain words.
- **No ambient glow blobs, heavy glassmorphism or gradient text.** Do not float neon purple/indigo/cyan radial glows
  behind dark pages, blur large frosted cards over busy backgrounds, or fill isolated words in a heading with a
  gradient. `--x-brand` is for logos only and never sits under text.
- **No hover theatrics on static elements.** Non-interactive cards, stats and sections never lift, scale, glow or shift
  border colour on hover. Only clickable elements react on hover (and show `cursor: pointer`).

## Structure and layout tells

- **No cookie-cutter icon-card grids.** Do not default every section to three or six identical cards (`icon tile +
  heading + two lines of muted text`), and never invent filler items to make a grid symmetric. Pick the structure the
  content actually needs: a plain list, `x-dl`, a table, prose or an asymmetric split.
- **No middle-dot (`·`) soup.** Do not string unlabelled specs (`4 · 15.6 GiB ·`) or marketing buzzwords
  (`Fast · Secure · Free`) together with interpuncts. Reserve `·` for at most two closely related secondary details
  (such as `MP4, WebM · 4 GB` or `<title>Page · App</title>`), and never render a leading or trailing `·` when a value
  is empty. For three or more values, or values that need labels, use `x-dl`, table columns or clear spacing.
- **No kitchen-sink viewports.** Do not cram every metric, chart, avatar and duplicate filter into one screen. Use
  progressive disclosure and let empty space breathe.
- **No unrequested floating widgets.** Never drop a floating corner chat or "Ask AI" orb onto a page unless the product
  explicitly calls for one.

## Copy and state tells

- **Every line earns its pixels.** Avoid the cliché card triplet of a generic label, a rambling heading and a filler
  subtitle that merely restates the heading. If a subtitle adds no concrete information, omit it.
- **Consistent heading case.** Keep casing uniform across the app: sentence case in French; pick sentence case or title
  case in English and hold it everywhere, never mixing them within the same screen.
- **No hollow buzzwords.** Cut puffery ("Supercharge your workflow", "Unlock the power of…", "Seamless",
  "Next-generation", "Revolutionary"). State what the thing does in direct, concrete words.
- **No fabricated proof or happy-path-only screens.** Never invent vanity metrics ("99.99% uptime", "10,000+ teams"),
  placeholder names ("Item 1") or fake upward charts. Design empty, loading, error and long-or-missing-text states with
  real domain content.

## Quick review before finishing

Ask four questions on the rendered page:

1. If you remove every badge, dot, eyebrow and subtitle, what actually loses meaning? Leave the rest deleted.
2. Does every interactive element look clickable, and every static element stay still on hover?
3. Are empty, loading, error and narrow-screen states handled with real content?
4. Would a human designer recognise a deliberate choice here, or a default template?
