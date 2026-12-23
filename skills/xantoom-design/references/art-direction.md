# Art direction

What every Xantoom screen has in common, then what each app decides for itself. Look before reading: the pages at
<https://xantoom-design.xantoom.workers.dev> are the reference, and [pages.md](pages.md) says which one to start from.
`gallery.html` follows the page of Vixion the user approved line by line: when a rule below leaves a doubt, do as it does.

**An app that exists comes first.** Start from its own page as it is, change what was asked, keep the rest: its layout, its
grounds, its words. A page of the showcase is for a page the app does not have yet, never a reason to redraw one it has.

## What makes one page better than another

Five models built the front page of the same notes app from the same sentence, most with the same idea (scraps of paper). The
user's favourite was not the boldest. What it did, and what every page here must do:

1. **It says what it is**, in the words one would use for it: "A second brain for your ideas". The others opened on a line
   one has to decode.
2. **The page stays a page everyone can read.** The idea lives in what is shown, never in the interface: the others turned
   the whole page into an index card, a metro map, a pile of papers.
3. **It shows the product at work at once**, at a size one reads, with things that agree with each other: the photo in the
   title is a note in the list. No picture that could go to any product.
4. **It holds back**: 65 words on the first screen where another had 247, four objects, one colour kept for what matters,
   then three sections and the end.
5. **It is finished**: letters, shadows, edges and pictures as careful as the idea, and a phone page composed again, not
   squeezed.

Test a page with one question for each: can someone say what it is after one look? Would it still work with the idea
removed? Is the thing itself on screen? What can go? What looks unfinished at full size?

## The signature

**What one sees first**

1. **The content is the only vivid thing.** Pictures, videos, maps carry the colour. The frame is quiet: soft grounds,
   never pure black or white, hairlines, muted secondary text.
2. **The first screen is the thing itself**, at work: the channels, the map, the file being edited. No slogan, no
   welcome, no summary of what is below. What only this subject has comes first: a hike opens on its map, not on a photo.
3. **One thing to look at, one thing to do.** One primary button per screen, or none when the object is the action. The
   rest waits behind a menu, a hover or its own page. When in doubt, remove.

**How things are laid out**

4. **What one knows by its picture is a card**, clearly delimited: its own ground, an edge, corners, the picture at the
   top (`x-picture-card`). **What one acts on in rows** (members, settings, a table) shares one card for the whole group,
   never one each. **What one reads** (a text, facts, a figure) gets space, never a box. A card never holds a card.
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

13. **No tabs or sections when the pages are enough.** Everything on the home page, then one page per thing. An app that
    does have several pages lists them on the side (`x-app`), and nowhere else.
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

Its content, its words, its layout: drawn from what it does, with the user. The design system gives it a theme, and a theme
sets four things: the hue, the logo's gradient, the corners and the shape of pictures. The grounds and the text are the
same in every app ([new-app.md](new-app.md)).

| Theme | Hue | Corners | Pictures |
| --- | --- | --- | --- |
| Vixion | Peach | The softest | 3:1 |
| Vixely | Blue | Sharp | 16:9 |
| Vexode | Teal | Sharp | 4:5 |
| xantoom.dev | Peach | As drawn | 16:10 |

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
