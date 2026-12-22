# Art direction

What every Xantoom screen has in common, then what each app decides for itself. Look before reading: the pages at
<https://xantoom-design.xantoom.workers.dev> are the reference, and [pages.md](pages.md) says which one to start from.
The page of Vixion (`library.html`) is the one the user approved line by line: when a rule below leaves a doubt, do as it
does.

## The signature

**What one sees first**

1. **The content is the only vivid thing.** Pictures, videos, maps carry the colour. The frame is quiet: soft grounds,
   never pure black or white, hairlines, muted secondary text.
2. **The first screen is the thing itself**, at work: the channels, the map, the file being edited. No slogan, no
   welcome, no summary of what is below.
3. **One thing to look at, one thing to do.** One primary button per screen, or none when the object is the action. The
   rest waits behind a menu, a hover or its own page. When in doubt, remove.

**How things are laid out**

4. **What one knows by its picture is a card**, clearly delimited: its own ground, an edge, corners, the picture at the
   top (`x-picture-card`). **Everything else is a row or plain text**: settings, facts, figures and paragraphs get space
   and a hairline, never a box. A card never holds a card.
5. **The same facts at the same place on every card**: a name, one line under it, no more. A line that means one thing
   here and another there is removed.
6. **One fact per line.** No dots, bars or dashes stringing facts together: a second line, a column, or nothing.
7. **It breathes.** 40 to 64 px between sections, 24 between groups, 4 between a label and its text. A tool may be
   compact; it never looks full.
8. **It uses the screen it is given.** Pictures fill the window (`data-width="wall"`), text stops at 65 characters.

**How it says things**

9. **A mark means something is out of the ordinary**: recording, failing, not followed. The usual state shows nothing.
   One mark per card, on its picture; no badge that repeats the title, a count nobody asked for, or a colour.
10. **What is off loses all its colours**: picture, texts, marks. It gets them back under the pointer.
11. **A quantity is seen, then read.** Disk space, quota, progress: a bar (`x-meter`), the exact figures on hover and on
    a press.
12. **What is cut shows whole on hover** (`data-tip`), always.

**How one moves around**

13. **No tabs or sections when the pages are enough.** Everything on the home page, then one page per thing.
14. **Tools are quiet and at the end of the title's line** (`x-list-head`): a magnifier, a filter menu, a sort menu. What
    is active becomes a chip one can remove. Never a bar of filters.
15. **The field in the middle of the bar does one thing** (adding a channel, searching a world), and says which.

**How it feels**

16. **The logo's gradient, in small doses**: the primary button, the play button, the used part of a gauge, a switch that
    is on. Never on a title, a ground, an edge or a card.
17. **Rounded, not round**: 8 px for controls, 12 for blocks, 16 for windows and picture cards, tilted by the theme. No
    pills.
18. **Motion answers a gesture**: a card comes forward under the pointer, cards glide to their new place when sorted.
    Nothing appears, floats or pulses by itself.
19. **Text at 16 px**, mostly regular; bold for a title or a name; 14 and muted for the line under it.
20. **Plain words** ([voice.md](voice.md)). A title names what is there: "12 streamers", not "Your library".

## What each app decides

Written with the user before the first page. Two apps that share more than one of these look like the same app.

| App | Object | Vivid | Rhythm | Material | Theme |
| --- | --- | --- | --- | --- | --- |
| Vixion | The channels one records, by face and banner | The banners. Red is on air and nothing else | A wall of cards, then one page per channel | Banners on a blue night | Peach, the softest corners, wide pictures (3:1) |
| Vixely | The file being edited | The picture or the video | A tool: the whole window, no scroll | A blurred copy of the picture around it | Blue, nearly grey grounds that leave the colours true, sharp corners, 16:9 |
| Vexode | The map of the world | The map and the author's pictures | A book: the map beside a calm page | An atlas: relief, contour lines, a coast | Teal, grounds tinted by the sea, sharp corners, tall covers (4:5) |
| xantoom.dev | The avatar with the apps in orbit | The apps' logos | A page to read, one column | The ground itself | Peach, corners as drawn, 16:10 |

A theme sets the hue, the gradient, the nine neutrals, the corners and the shape of pictures ([new-app.md](new-app.md)). A
new app adds its row here in the same change.

## Pictures

Real ones: the user's content, or a capture of the app in the page's theme and language. Never a stock photo, a drawn
mock-up, a 3D blob or a generated picture. Missing? The neighbour's colours blurred (`data-stand-in`), an initial, or
words: never an empty frame.

## What gives an interface away

`xantoom-design lint` finds what a command can see (labels above titles, dots, stripes, gradients in text, pure grounds,
halos, slogans, entrances). These need an eye:

- **The page that fits any product**: a big title, a subtitle, two buttons, three cards with icons, a row of figures.
- **Everything at the same weight**: every section as tall, every block as bold, everything centred.
- **Boxes by reflex**: around a text, a setting, a figure, another box.
- **What says nothing or something false**: a subtitle repeating the title, a "New" on what is not, a made-up figure.
- **The happy path only**: no empty, loading, failing, 60-character or missing-picture state.

## When an app needs something else

The design system is the default, not a cage. What the content asks for (a timeline, a map's tools) is written in the
app's own layer with the tokens, following the rules above. What it never does is redraw what exists. A second app needs
it too? Propose it here.
