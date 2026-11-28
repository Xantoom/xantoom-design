// The demo in French and English. The design system holds no words: this catalogue stands for an app's own.
// English is the source; `fr` maps each English string (whitespace collapsed) to its French.

const NB = ' ';

/** @type {Record<string, string>} */
export const fr = {
	'Xantoom design system': 'Design system Xantoom',
	'Skip to content': 'Aller au contenu',
	'Version 0.7.8: a closed Dialog no longer points at a title it has not rendered; every React component is live below.': `Version 0.7.8${NB}: un Dialog fermé ne renvoie plus à un titre qu’il n’a pas affiché${NB}; tous les composants React sont en direct plus bas.`,
	'Try the palette': 'Essayer la palette',
	Close: 'Fermer',
	Theme: 'Thème',
	'Colour scheme: system. Switch to light': `Couleurs${NB}: système. Passer en clair`,
	'Colour scheme: light. Switch to dark': `Couleurs${NB}: clair. Passer en sombre`,
	'Colour scheme: dark. Switch to system': `Couleurs${NB}: sombre. Revenir au système`,
	'Colour scheme: system': `Couleurs${NB}: système`,
	'Colour scheme: light': `Couleurs${NB}: clair`,
	'Colour scheme: dark': `Couleurs${NB}: sombre`,
	Direction: 'Sens',
	'Theme and direction': 'Thème et sens',
	Language: 'Langue',
	'Language: English': `Langue${NB}: English`,
	'Language: Français': `Langue${NB}: Français`,
	'One signature, one theme per app.': 'Une signature, un thème par app.',
	'Pure CSS components with tokens, motion and accessibility built in. Switch the theme, the colour scheme and the direction above; resize the window from a phone to an ultra-wide screen.':
		`Des composants en CSS pur, avec tokens, animations et accessibilité intégrés. Changez le thème, les couleurs, la langue et le sens en haut${NB}; redimensionnez la fenêtre, du téléphone à l’écran ultra-large.`,
	'Open a dialog': 'Ouvrir un dialogue',
	'Show a toast': 'Afficher une notification',
	Colours: 'Couleurs',
	Buttons: 'Boutons',
	'Save changes': 'Enregistrer',
	Cancel: 'Annuler',
	Ghost: 'Discret',
	'Delete…': 'Supprimer…',
	'Saving…': 'Enregistrement…',
	Disabled: 'Désactivé',
	Settings: 'Réglages',
	Next: 'Suivant',
	Day: 'Jour',
	Week: 'Semaine',
	Month: 'Mois',
	Forms: 'Formulaires',
	Email: 'E-mail',
	'ada@example.com…': 'ada@exemple.fr…',
	'Used to sign in.': 'Sert à se connecter.',
	Bio: 'Bio',
	'A few words…': 'Quelques mots…',
	Role: 'Rôle',
	Editor: 'Éditeur',
	Viewer: 'Lecteur',
	Owner: 'Propriétaire',
	Name: 'Nom',
	'Use at least 2 characters.': 'Au moins 2 caractères.',
	Notifications: 'Notifications',
	Mentions: 'Mentions',
	'All activity': 'Toute l’activité',
	'Weekly digest': 'Résumé hebdomadaire',
	Sounds: 'Sons',
	Plan: 'Offre',
	Free: 'Gratuite',
	Pro: 'Pro',
	Volume: 'Volume',
	Warmth: 'Chaleur',
	'From the neutral value to the thumb.': 'De la valeur neutre jusqu’au curseur.',
	Password: 'Mot de passe',
	'Show the password': 'Afficher le mot de passe',
	'Hide the password': 'Masquer le mot de passe',
	View: 'Vue',
	List: 'Liste',
	Grid: 'Grille',
	Board: 'Tableau',
	Timeline: 'Chronologie',
	'Warn under': 'Alerter sous',
	GB: 'Go',
	'Between 1 and 500 GB. Drag the grip, or use the arrow keys.': 'Entre 1 et 500 Go. Faites glisser la poignée, ou utilisez les flèches.',
	Content: 'Contenu',
	'Theme head script': 'Script de thème dans le head',
	Recommended: 'Recommandé',
	Today: 'Aujourd’hui',
	'Each site applies the theme before the first paint and syncs the browser bar by hand.': 'Chaque site applique le thème avant le premier affichage et synchronise la barre du navigateur à la main.',
	Proposed: 'Proposé',
	'A short script to inline in the head, and a theme switch that keeps the bar in step.': 'Un court script à mettre dans le head, et un sélecteur de thème qui garde la barre à jour.',
	'Northern reaches': 'Confins du nord',
	'A whole-card link with one focus ring.': 'Toute la carte est un lien, avec un seul contour de focus.',
	Published: 'Publié',
	'12 chapters': '12 chapitres',
	'Sync paused.': 'Synchronisation en pause.',
	'Changes are kept on this device until you are back online.': 'Les modifications restent sur cet appareil jusqu’au retour de la connexion.',
	'No projects yet': 'Aucun projet',
	'Create one to start.': 'Créez-en un pour commencer.',
	'New project…': 'Nouveau projet…',
	Press: 'Appuyez sur',
	'to search.': 'pour chercher.',
	'Settings, sections and reading': 'Réglages, sections et lecture',
	Recording: 'Enregistrement',
	'Save the chat': 'Garder le chat',
	'Messages show beside the video.': 'Les messages s’affichent à côté de la vidéo.',
	Quality: 'Qualité',
	'The best the channel streams, at most.': 'Au plus, le meilleur que diffuse la chaîne.',
	Auto: 'Auto',
	Keep: 'Garder',
	'The oldest go first.': 'Les plus anciens partent en premier.',
	days: 'jours',
	Recordings: 'Enregistrements',
	Filter: 'Filtrer',
	Export: 'Exporter',
	Channel: 'Chaîne',
	Length: 'Durée',
	Size: 'Taille',
	'Night radio': 'Radio de nuit',
	'2.4 GB': `2,4${NB}Go`,
	'City council': 'Conseil municipal',
	'1.6 GB': `1,6${NB}Go`,
	'Speedrun cup': 'Coupe de speedrun',
	'4.1 GB': `4,1${NB}Go`,
	'Picture above the text: data-tip-img': `Image au-dessus du texte${NB}: data-tip-img`,
	Contents: 'Sommaire',
	Coasts: 'Côtes',
	Tides: 'Marées',
	'The lighthouse': 'Le phare',
	'The northern coast loses a few steps of cliff every winter; the atlas maps are three seasons old.': `La côte nord perd quelques mètres de falaise chaque hiver${NB}; les cartes de l’atlas ont trois saisons.`,
	'Two moons pull at the sea: the spring tides come back every eleven days and uncover the fords.': `Deux lunes tirent sur la mer${NB}: les grandes marées reviennent tous les onze jours et découvrent les gués.`,
	'Enlarge: the bay at low tide': `Agrandir${NB}: la baie à marée basse`,
	'The bay at low tide.': 'La baie à marée basse.',
	'The bay at low tide': 'La baie à marée basse',
	'More components': 'Autres composants',
	'Search places': 'Chercher un lieu',
	Clear: 'Effacer',
	Characters: 'Personnages',
	Places: 'Lieux',
	'Remove Aster': 'Retirer Aster',
	Layout: 'Disposition',
	Beta: 'Bêta',
	Inbox: 'Boîte de réception',
	'Open the palette': 'Ouvrir la palette',
	Live: 'En direct',
	Syncing: 'Synchronisation',
	'Up to date': 'À jour',
	'Command palette': 'Palette de commandes',
	Position: 'Position',
	'+38 this week': '+38 cette semaine',
	'Space used': 'Espace utilisé',
	'412 GB': `412${NB}Go`,
	'6 % left': `6${NB}% restants`,
	Channels: 'Chaînes',
	steady: 'stable',
	'Drop files here': 'Déposez des fichiers ici',
	'or click to choose': 'ou cliquez pour choisir',
	'MP4, MKV, WebM · 4 GB max.': `MP4, MKV, WebM · 4${NB}Go max.`,
	'Page not found · Xantoom design system': 'Page introuvable · Design system Xantoom',
	'This page does not exist': 'Cette page n’existe pas',
	'The link may be old, or the page has moved.': 'Le lien est peut-être ancien, ou la page a changé d’adresse.',
	'Back home': 'Retour à l’accueil',
	Table: 'Tableau',
	Exports: 'Exports',
	File: 'Fichier',
	Status: 'État',
	Duration: 'Durée',
	Done: 'Terminé',
	Queued: 'En attente',
	Failed: 'Échec',
	'48.2 MB': `48,2${NB}Mo`,
	'312.0 MB': `312,0${NB}Mo`,
	'0.1 MB': `0,1${NB}Mo`,
	Navigation: 'Navigation',
	Breadcrumb: 'Fil d’Ariane',
	Worlds: 'Mondes',
	Cities: 'Villes',
	Project: 'Projet',
	Overview: 'Aperçu',
	Maps: 'Cartes',
	'Overview panel.': 'Panneau Aperçu.',
	'Characters panel.': 'Panneau Personnages.',
	'Places panel.': 'Panneau Lieux.',
	'Timeline panel.': 'Panneau Chronologie.',
	'Maps panel.': 'Panneau Cartes.',
	'Settings panel.': 'Panneau Réglages.',
	Sections: 'Sections',
	Projects: 'Projets',
	Library: 'Bibliothèque',
	Pages: 'Pages',
	'Overlays and feedback': 'Calques et retours',
	Actions: 'Actions',
	'Rename…': 'Renommer…',
	Duplicate: 'Dupliquer',
	Subtitles: 'Sous-titres',
	'Default · 312 lines': 'Par défaut · 312 lignes',
	English: 'Anglais',
	'298 lines': '298 lignes',
	'English (SDH)': 'Anglais (SME)',
	'Hard of hearing · 340 lines': 'Malentendants · 340 lignes',
	'301 lines': '301 lignes',
	'305 lines': '305 lignes',
	None: 'Aucun',
	Details: 'Détails',
	'An anchored panel that flips at the screen edges.': 'Un panneau ancré qui se retourne au bord de l’écran.',
	'Open a sheet': 'Ouvrir un panneau latéral',
	'Delete a recording…': 'Supprimer un enregistrement…',
	'Export video': 'Exporter la vidéo',
	'Keep audio': 'Garder le son',
	'Loading…': 'Chargement…',
	Upload: 'Envoi',
	Processing: 'Traitement',
	'Can I use it commercially?': `Puis-je l’utiliser dans un produit commercial${NB}?`,
	'Yes: MIT, and both fonts are under the OFL.': `Oui${NB}: licence MIT, et les deux polices sont sous OFL.`,
	'Does it need JavaScript?': `Faut-il du JavaScript${NB}?`,
	'No. The optional script adds keyboards, exits and toasts.': 'Non. Le script facultatif ajoute le clavier, les sorties et les notifications.',
	Languages: 'Langues',
	'Lists and scrollbars': 'Listes et barres de défilement',
	Chat: 'Chat',
	'First light over the ridge.': 'Premières lueurs sur la crête.',
	'The map is finally done.': 'La carte est enfin finie.',
	'Who drew the northern coast?': `Qui a dessiné la côte nord${NB}?`,
	'Me, from the old charts.': 'Moi, d’après les vieilles cartes.',
	'It matches the timeline.': 'Ça colle à la chronologie.',
	'Adding the river next.': 'J’ajoute la rivière ensuite.',
	'Keep the old names.': 'Gardez les anciens noms.',
	'Done, saved as a draft.': 'Fait, enregistré en brouillon.',
	'Layout and utilities': 'Mise en page et utilitaires',
	header: 'en-tête',
	'Shell sample': 'Exemple de cadre',
	'The nav moves above main under 48 rem. This main is an': 'La navigation passe au-dessus du contenu sous 48 rem. Ce contenu est un conteneur de taille',
	'size container.': '.',
	'x-split: side': `x-split${NB}: côté`,
	'x-split: main, the side stacks once main would drop under 60 %': `x-split${NB}: principal, le côté passe dessous quand le principal descendrait sous 60${NB}%`,
	'Text utilities': 'Utilitaires de texte',
	'x-tabular: 1 111 · 8 888 · 4 044': `x-tabular${NB}: 1 111 · 8 888 · 4 044`,
	"x-truncate: a long title that stops at the end of its box with an ellipsis": `x-truncate${NB}: un long titre qui s’arrête au bout de sa boîte par des points de suspension`,
	'x-muted: quieter text': `x-muted${NB}: texte plus discret`,
	'Motion and touch': 'Mouvement et tactile',
	'x-enter (press to replay)': 'x-enter (appuyez pour rejouer)',
	'44 px hit area on touch screens': `Zone de 44${NB}px sur écran tactile`,
	'Native file input': 'Champ fichier natif',
	Cover: 'Couverture',
	': this list scrolls without a bar.': `${NB}: cette liste défile sans barre.`,
	Second: 'Deuxième',
	Third: 'Troisième',
	Fourth: 'Quatrième',
	Fifth: 'Cinquième',
	Sixth: 'Sixième',
	Seventh: 'Septième',
	Eighth: 'Huitième',
	'x-lazy: 2,000 rows': `x-lazy${NB}: 2 000 lignes`,
	'Every component of': 'Tous les composants de',
	', live.': ', en direct.',
	'Scroll reveal': 'Apparition au défilement',
	'This section rises in as it scrolls into view (not under reduced motion).': 'Cette section apparaît en montant quand elle entre à l’écran (sauf en mouvement réduit).',
	'Delete this world?': `Supprimer ce monde${NB}?`,
	'Its maps, characters and timeline go too. You can restore it for 30 days.': 'Ses cartes, personnages et chronologie partent aussi. Vous pouvez le restaurer pendant 30 jours.',
	Delete: 'Supprimer',
	'Delete this recording?': `Supprimer cet enregistrement${NB}?`,
	'“Northern coast, 26 November” and its 2.4 GB leave the disk for good.': `«${NB}Côte nord, 26 novembre${NB}» et ses 2,4${NB}Go quittent le disque pour de bon.`,
	Filters: 'Filtres',
	'Save these filters': 'Enregistrer ces filtres',
	Commands: 'Commandes',
	'Search commands': 'Chercher une commande',
	Results: 'Résultats',
	'Map of Aster': 'Carte d’Aster',
	'The continent, its coasts and the old trade roads.': 'Le continent, ses côtes et les anciennes routes marchandes.',
	'Tide charts': 'Tables des marées',
	Notes: 'Notes',
	'Northern coast': 'Côte nord',
	'Import a map': 'Importer une carte',
	'New character': 'Nouveau personnage',
	'No command matches.': 'Aucune commande ne correspond.',
	move: 'se déplacer',
	open: 'ouvrir',
	close: 'fermer',
	Dismiss: 'Fermer',
	// Script messages (index.html).
	'Changes saved.': 'Modifications enregistrées.',
	'Filters saved.': 'Filtres enregistrés.',
	'Opened “{name}”.': `«${NB}{name}${NB}» ouvert.`,
	// React (react.tsx).
	React: 'React',
	'Fields and pickers': 'Champs et sélecteurs',
	'World name': 'Nom du monde',
	'Shown on the cover.': 'Affiché sur la couverture.',
	'Pick a longer name.': 'Choisissez un nom plus long.',
	'At least 12 characters.': 'Au moins 12 caractères.',
	Font: 'Police',
	Sans: 'Sans empattement',
	Serif: 'Avec empattement',
	Mono: 'Chasse fixe',
	'Brand font': 'Police de la marque',
	'Built in': 'Intégrées',
	Custom: 'Personnalisées',
	Default: 'Par défaut',
	'Upload a font first': 'Importez d’abord une police',
	'Search languages': 'Chercher une langue',
	'No language matches.': 'Aucune langue ne correspond.',
	Place: 'Lieu',
	'No place matches.': 'Aucun lieu ne correspond.',
	'Type a name': 'Tapez un nom',
	'Numbers, sliders and colours': 'Nombres, curseurs et couleurs',
	Storage: 'Stockage',
	'Start at': 'Commencer à',
	'Warmth saved.': 'Chaleur enregistrée.',
	'Back to neutral': 'Revenir au neutre',
	'Double-click the thumb to reset.': 'Double-cliquez sur le curseur pour le remettre au neutre.',
	Accent: 'Accent',
	'Saturation and brightness': 'Saturation et luminosité',
	Hue: 'Teinte',
	'Hex code': 'Code hexadécimal',
	Tint: 'Teinte',
	'ColorPicker in a Popover:': `ColorPicker dans un Popover${NB}:`,
	'Choices and settings': 'Choix et réglages',
	Alignment: 'Alignement',
	Start: 'Début',
	Centre: 'Centre',
	End: 'Fin',
	'Search recordings': 'Chercher un enregistrement',
	'Keeps the messages next to the video.': 'Garde les messages à côté de la vidéo.',
	Bitrate: 'Débit',
	'Higher looks better and takes more room.': 'Plus haut, c’est plus beau et plus lourd.',
	'Filters applied.': 'Filtres appliqués.',
	Apply: 'Appliquer',
	'Buttons, menus and overlays': 'Boutons, menus et calques',
	Save: 'Enregistrer',
	Dialog: 'Dialogue',
	Sheet: 'Panneau latéral',
	'A link as a button': 'Un lien en bouton',
	Bold: 'Gras',
	More: 'Plus',
	Source: 'Code source',
	'Ctrl B': 'Ctrl B',
	'Last sync 2 min ago': 'Dernière synchro il y a 2 min',
	'Choose pictures': 'Choisir des images',
	'Drop a video here': 'Déposez une vidéo ici',
	'MP4, WebM · 4 GB': `MP4, WebM · 4${NB}Go`,
	'Rename the world': 'Renommer le monde',
	Rename: 'Renommer',
	'Recording deleted.': 'Enregistrement supprimé.',
	'Brand tile, large': 'Tuile de la marque, en grand',
	'New character.': 'Nouveau personnage.',
	'Rename.': 'Renommer.',
	'Brands, people and flags': 'Marques, personnes et drapeaux',
	'Mila (hueOf)': 'Mila (hueOf)',
	Français: 'Français',
};

/** @type {'en' | 'fr'} */
let lang = 'en';
const listeners = new Set();

/** The current language. */
export const currentLang = () => lang;

/** English text in the current language; `{name}` placeholders are filled from `vars`. */
export function t(text, vars) {
	const key = text.replace(/\s+/g, ' ').trim();
	let out = lang === 'fr' ? (fr[key] ?? text) : text;
	for (const [k, v] of Object.entries(vars ?? {})) out = out.replace(`{${k}}`, String(v));
	return out;
}

/** Calls `fn` on each language change; returns the unsubscribe function. */
export function onLang(fn) {
	listeners.add(fn);
	return () => listeners.delete(fn);
}

const ATTRS = ['aria-label', 'placeholder', 'data-tip', 'data-tip-sub', 'data-label-system', 'data-label-light', 'data-label-dark', 'data-close-label', 'title', 'alt', 'aria-valuetext'];
const SKIP = 'script, style, code, kbd, [translate="no"], #react';
const texts = new WeakMap();
const attrs = new WeakMap();
const titles = new WeakMap();

/** Translates the static page (the React part translates itself). */
function translatePage() {
	const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
	for (let node = walker.currentNode; node; node = walker.nextNode()) {
		if (node instanceof Element) {
			// A sample in its own language (the Languages section) stays as it is.
			if (node.closest(SKIP) || (node.hasAttribute('lang') && node !== document.documentElement)) continue;
			let saved = attrs.get(node);
			for (const name of ATTRS) {
				if (!node.hasAttribute(name)) continue;
				if (!saved) attrs.set(node, (saved = {}));
				saved[name] ??= node.getAttribute(name);
				node.setAttribute(name, t(saved[name]));
			}
		} else if (node.parentElement && !node.parentElement.closest(`${SKIP}, [lang]:not(html)`) && /\S/.test(node.data)) {
			if (!texts.has(node)) texts.set(node, node.data);
			const source = texts.get(node);
			const [, lead, , trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(source) ?? [];
			const out = t(source);
			if (out !== source) node.data = `${lead ?? ''}${out}${trail ?? ''}`;
			else node.data = source;
		}
	}
}

/** Switches the page to `next`, remembers it, and tells the listeners. */
export function setLang(next) {
	lang = next;
	document.documentElement.lang = next;
	try {
		localStorage.setItem('xantoom-demo-lang', next);
	} catch {
		// Private window: the choice lasts for this visit.
	}
	translatePage();
	document.title = t(titles.get(document) ?? (titles.set(document, document.title), document.title));
	for (const fn of listeners) fn(next);
}

/** The stored choice, else the browser's languages. */
export function initialLang() {
	let stored = null;
	try {
		stored = localStorage.getItem('xantoom-demo-lang');
	} catch {
		// Private window.
	}
	if (stored === 'fr' || stored === 'en') return stored;
	return navigator.languages.some((l) => l.toLowerCase().startsWith('fr')) ? 'fr' : 'en';
}
