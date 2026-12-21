# Review

Run before calling a page done, and on each main page of a project being updated. `xantoom-design lint` first: it finds
what a command can see. Then open the page and answer these by looking at it, never from the code alone. Each answer
points at something on the screen.

## Look at it

Phone (360 px) then a wide screen, light and dark, French and English, hover and keyboard focus, the menus open. Also
the states with nothing, with one item, with far too many, with a 60-character name, and while something fails.

When `agent-browser` is installed locally, run `bunx xantoom-design visual <url>` (or `bunx github:Xantoom/xantoom-design visual <url>`)
to capture the phone (360 px) and wide (1440 px) × light and dark screenshots in one pass (with `prefers-reduced-motion: reduce`)
and check horizontal overflow, loaded fonts, broken images and page errors, then inspect every generated PNG before
calling the page done. Pass `--baseline <dir>` to diff against captures taken before an edit.

## Is it this app?

1. Cover the logo and the name. What on this screen says which app it is? (Its object.)
2. Is the content the most vivid thing on it?
3. Could the same layout hold a bank, a gym and a music player by changing the words? Then nothing was decided yet:
   back to the brief.
4. Which one thing does the eye reach first, and is it what the person came for?

## Is there too much?

5. Remove in turn each badge, dot, icon, subtitle, line and box. Which ones are missed? Only those come back.
6. Is the fill used once? Is every card an object one can act on?
7. Is each number, name and claim real?

## Does it hold?

8. Does everything that can be pressed look like it, and everything else stay still?
9. Does anything wrap badly, overflow, jump or leave a hole, at any width between the two?
10. Does each empty and error state give a way out?
11. Read every word aloud ([voice.md](voice.md)). Which one would nobody say?

Fix what fails, look again, and stop when a pass finds nothing. Say what was checked and what was not.
