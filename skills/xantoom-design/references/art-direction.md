# Art direction

What makes a screen recognisably Xantoom, and what makes each app itself. The tokens and components carry the first
half; the second half is decided for each app, and is where a generic result comes from when nobody decides it.

## The signature (the same in every app)

1. **The content is the only vivid thing.** The frame is neutral, flat and quiet: blue-grey grounds and soft text from
   Catppuccin (Latte in light, Macchiato in dark), hairlines. Never black, never pure white text. Colour means something or is not there. A video, a map, a photo, a live stream is what the eye
   lands on.
2. **The first screen shows the product, not a claim about it.** A drop zone that works, the map that moves, the
   streams being watched. A title names the thing; the object proves it.
3. **Lines and space, not boxes.** A hairline between rows (`x-list`, `x-settings`, `x-table`), space between groups.
   A card only for an object someone opens, moves or deletes.
4. **Type does the hierarchy.** Google Sans Flex in every app, each with its own roundness of the letters. Few sizes, far apart, most of the text regular, bold and tight titles, aligned to the start. Text stops at about
   65 characters (`x-prose`).
5. **Dense where one works, open where one reads.** An editor fills its window, edge to edge, with compact controls. A
   site breathes: 40 to 64 px between sections.
6. **One colour for the main action.** The theme's fill is solid and marks the main action of the screen; if two
   things wear it, one of them is not the main action. The gradient belongs to the logo alone.
7. **Motion answers a gesture.** Something opened, moved, saved. Nothing floats, pulses or shimmers by itself, except
   a state that is live right now.
8. **The same frame.** The tile with the V and the app's name at the start of a 4 rem bar; language, theme, then the
   action at its end (`x-site-header`). Lucide icons, 2 px strokes, never two icon sets.
9. **Shapes by role.** Three radii: 8 px for what is pressed or typed in, 12 for blocks, 16 for windows, tilted by the
   theme's radius. Neither pills nor square corners: a button and the field beside it share their corners. A secondary
   button stands on the raised ground with a thin edge.

## What each app decides

Five things, written down before the first page. Two apps that share more than one of them look like the same app.

- **Its object**: the one thing on screen that belongs to no other app. It opens the home page and sets the layout
  around it. Not an illustration of the product: the product, or a real piece of it.
- **What is vivid**: what may carry strong colour, and what each colour means there.
- **Its density and rhythm**: a tool, a library, a page to read.
- **Its material**: what surrounds the object (a blurred copy of the picture, relief lines, the dark of a stage).
  Drawn from the app's subject, never from a trend.
- **Its theme**: its hue, the roundness of its letters, its radius ([new-app.md](new-app.md)).

| App | Object | Vivid | Rhythm | Material |
| --- | --- | --- | --- | --- |
| xantoom.dev | The avatar with the apps in orbit | The apps' tiles | A page to read, one column | The ground itself, links and hairlines |
| Vixely | The drop zone, then the file | The media, and one colour per kind of media | A tool: full window, compact | A blurred copy of the picture behind it |
| Vixion | The wall of live streams | The streams. Red is live and nothing else, amber is about to expire | A wall, then rows of recordings | A dark stage around each picture |
| Vexode | The map of the world, with its relief | The map and the covers the author chose | A book: calm pages, a tree at the side | An atlas: contour lines, a compass |
| Vixeeny | The capture itself | The capture | Small native windows | Windows 11 Mica (below) |

A new app adds its row here, in the same change as its theme.

### Vixeeny, the native exception

Vixeeny is a Windows program written in Rust, without web CSS. It follows Windows 11: Mica behind the window, the
system's font, controls, corners and dark mode, the user's own accent where Windows uses it. From this design system it
takes the logo, the words ([voice.md](voice.md)), signature rules 1, 5, 6 and 7, and nothing else. Never draw a web
component there, and never imitate Mica in a web app.

## Pictures

- Real captures of the app, with believable content, in the theme and language of the page. Never a drawn mock-up of an
  interface, a stock photo, a 3D blob or a generated picture.
- A capture has a hairline and the app's radius, without a fake browser or phone around it. Cropped to the part being
  discussed rather than shrunk whole.
- No picture available? Say it in words. An empty decorative frame is worse than nothing.

## What gives an interface away

Most of these patterns exist on good sites too. What reads as generated is their accumulation, and the same page for
every subject. The lint (`xantoom-design lint`) finds the ones a command can see; these need an eye:

- **The page that fits any product**: badge, big title, subtitle, two buttons, three cards with icons, a row of
  figures, a closing call to action. Build from the object instead ([pages.md](pages.md)).
- **Equal weight everywhere**: every section as tall, every block as bold, everything centred. Decide what comes first
  and let the rest be small.
- **Cards by reflex**: a text, a setting or a figure in a box; a box in a box; three items because three look balanced.
  Show the number of things that exist.
- **Ornament that says something false**: a status dot on what has no state, a "New" badge on what is not, invented
  figures, logos or testimonials.
- **A line above the title, a line under it**: an eyebrow that repeats the section, a subtitle that repeats the title.
  Delete one; if nothing is lost, delete the other.
- **Theatre**: a lift or a glow on what cannot be clicked, everything sliding in on scroll, coloured halos behind a dark
  page.
- **The happy path only**: no empty, loading, error, long-name or missing-picture state.

## When the app needs something else

The design system is the default, not a cage. An app leaves it when its content asks for it: a timeline, a map's tools,
a special page. It then writes its own CSS in its own layer, with the tokens, and keeps the signature above. What it
does not do is redraw what already exists, or fork a component to change its look. If a second app needs the same
thing, it belongs here: propose it.
