// Xantoom design system: the languages' flags as inline SVG strings, ready for innerHTML, set:html or a server
// template (React's Flag draws the same). Each is drawn at its own ratio and shown 3:2 by .x-flag.

const FLAGS = {
	de: ['0 0 5 3', '<rect width="5" height="1" fill="#000"/><rect y="1" width="5" height="1" fill="#dd0000"/><rect y="2" width="5" height="1" fill="#ffce00"/>'],
	es: ['0 0 3 2', '<rect width="3" height="2" fill="#aa151b"/><rect y="0.5" width="3" height="1" fill="#f1bf00"/>'],
	fr: ['0 0 3 2', '<rect width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce1126"/>'],
	gb: [
		'0 0 60 30',
		'<rect width="60" height="30" fill="#012169"/><path d="M0 0L60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0L60 30M60 0L0 30" stroke="#c8102e" stroke-width="2.4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/>',
	],
	it: ['0 0 3 2', '<rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ce2b37"/>'],
};

/** The countries with a flag. */
export const flags = Object.keys(FLAGS);

/** A flag's `viewBox` and its drawing (the SVG's content), for a renderer that builds its own element. */
export function flagDrawing(code) {
	const flag = FLAGS[code];
	if (!flag) throw new Error(`xantoom: no flag "${code}" (${flags.join(', ')})`);
	return { viewBox: flag[0], body: flag[1] };
}

/**
 * A flag as an SVG string with the `x-flag` class: decorative (aria-hidden), since it always sits next to the
 * language's name. `className` adds classes.
 */
export function flag(code, { className } = {}) {
	const { viewBox, body } = flagDrawing(code);
	const classes = className ? `x-flag ${className}` : 'x-flag';
	return `<svg class="${classes}" viewBox="${viewBox}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
}
