# Voice

The words are part of the interface. They sound like someone who made the tool and explains it plainly: precise, calm,
never selling, never chatty. French and English are written side by side, each as it is spoken, not one translated
from the other.

## Who speaks to whom

- **French: "vous"**, in an app and on its site, and only when the reader has to do something ("Essayez un autre
  format."). Otherwise the sentence is about the thing: "La vidéo est enregistrée", not "Votre vidéo a bien été
  enregistrée".
- **English: "you"**, as rarely.
- xantoom.dev never addresses the reader; its author says "je" and "I".
- The app never says "we" or "nous", and never speaks as a person ("Oups", "Let's go").

## Writing it

- **Say the fact**, with its number: "Files up to 4 GB" rather than "Large files supported". A claim without a fact
  (simple, fast, powerful, modern, all-in-one) is removed, not softened.
- **One idea per sentence.** Cut the second sentence when it repeats the first.
- **The user's words, not the code's**: "hors ligne", not "synchronisation CRDT". A technical name stays when the user
  knows it (codec, SRT, 4:2:0).
- **The same word for the same thing** everywhere: if a recording is an "enregistrement", it is never a "vidéo
  capturée" elsewhere.
- **No filler structure**: "not X, but Y", three adjectives in a row, a rhetorical question, a closing line that sums
  up.
- **Punctuation.** Sentence case in both languages. No long dash, no exclamation mark, no row of dots between words. A
  full stop after a sentence, none after a label, a title or a button. French: `’`, `« »`, a non-breaking space before
  `:`, `;`, `?` and `%`. English: `’`, `“ ”`.

## By place

| Place | Rule | Yes | No |
| --- | --- | --- | --- |
| Button | A verb and, if needed, its object. The verb returns in what follows (Delete, Deleted) | Supprimer l’enregistrement, Export | OK, Valider, Submit, Get started |
| Button opening a question or a window | Ends with `…` | Renommer… | Renommer |
| Title | Names what is there | Enregistrements | Vos enregistrements en un coup d’œil |
| Home title | What it does, for whom if it helps, in under ten words | Modifiez vidéos, images et sons dans le navigateur | La création, réinventée |
| Subtitle | Only a fact the title lacks | Rien n’est envoyé : tout reste sur l’appareil. | Tout ce dont vous avez besoin |
| Error | What happened, then the way out. No blame, no code alone | L’export a échoué. Essayez une taille plus petite. | Une erreur est survenue |
| Empty | What will be here, and the button that starts it | Aucun enregistrement. Ajouter une chaîne | C’est bien vide ici |
| Destructive question | The act, its object, what is lost | Supprimer « Aster » ? Ses 12 cartes partent aussi. | Êtes-vous sûr ? |
| Progress | The act, then the number | Export, 40 % | Veuillez patienter |
| Success | One word or nothing: the result is visible | Enregistré | Votre fichier a été enregistré avec succès |
| Tooltip | What the icon does, and its shortcut | Muet, M | Cliquez ici pour couper le son |
| Setting | What changes when it is on, and its cost | Garde une copie de l’original. Double la place prise. | Activez cette option pour… |

## Release notes

What changed for the person, under short headings, one line each, starting with what they can now do or what no longer
goes wrong. "Subtitles no longer drift after a cut", not "Fixed timestamp rounding in muxer".
