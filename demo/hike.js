// The map of a hike and its profile, tied together: the same place on both, by pointer, finger or keyboard.
// Shared by every page that shows a hike, with hike.css.

import { currentLang, onLang } from './i18n.js';
import { routes } from './routes.js';

const WIDTH = 1200;
const HEIGHT = 800;

const line = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join('');

export function hikeMap(figure) {
	const map = figure.querySelector('.hike-map > svg');
	const whole = figure.querySelectorAll('.hike-casing, .hike-route');
	const walked = figure.querySelector('.hike-walked');
	const here = figure.querySelector('.hike-here');
	const pins = [...figure.querySelectorAll('.hike-pin')];
	const profile = figure.querySelector('.hike-profile');
	const [ground, edge] = profile.querySelectorAll('path');
	const range = profile.querySelector('input');
	const said = profile.querySelector('output');
	let hike = routes[figure.dataset.route];
	let view = [0, 0, WIDTH, HEIGHT];
	let frame = 0;

	const number = (value, digits = 0) => new Intl.NumberFormat(currentLang(), { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(value);
	const place = (element, [x, y]) => {
		element.style.insetInlineStart = `${((x - view[0]) / view[2]) * 100}%`;
		element.style.insetBlockStart = `${((y - view[1]) / view[3]) * 100}%`;
	};
	const pointAt = (km) => hike.points[Math.round((km / hike.km) * (hike.points.length - 1))];

	// The part of the map that holds the whole route, at the shape of its box, with room above for the photos.
	function target() {
		const xs = hike.points.map(([x]) => x);
		const ys = hike.points.map(([, y]) => y);
		const box = map.getBoundingClientRect();
		const shape = box.width / Math.max(1, box.height);
		const [left, top] = [Math.min(...xs), Math.min(...ys)];
		const middle = [(left + Math.max(...xs)) / 2, (top + Math.max(...ys)) / 2];
		let width = Math.max((Math.max(...xs) - left) * 1.25, (Math.max(...ys) - top) * 1.55 * shape);
		width = Math.min(width, WIDTH, HEIGHT * shape);
		const height = width / shape;
		return [Math.max(0, Math.min(WIDTH - width, middle[0] - width / 2)), Math.max(0, Math.min(HEIGHT - height, middle[1] - height * 0.55)), width, height];
	}

	function look(next) {
		view = next;
		map.setAttribute('viewBox', view.map((v) => Math.round(v * 10) / 10).join(' '));
		for (const pin of pins) if (!pin.hidden) place(pin, pointAt(Number(pin.dataset.km)));
		place(here, hike.points[Number(range.value)]);
	}

	function glide() {
		cancelAnimationFrame(frame);
		const from = view;
		const to = target();
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return look(to);
		const start = performance.now();
		const step = (now) => {
			const t = Math.min(1, (now - start) / 420);
			const eased = 1 - (1 - t) ** 4;
			look(from.map((v, i) => v + (to[i] - v) * eased));
			if (t < 1) frame = requestAnimationFrame(step);
		};
		frame = requestAnimationFrame(step);
	}

	function show(index) {
		range.value = index;
		const at = hike.points[index];
		const last = hike.points.length - 1;
		walked.setAttribute('d', index ? line(hike.points.slice(0, index + 1)) : '');
		place(here, at);
		const km = number((index / last) * hike.km, 1);
		const [first, second] = said.children;
		first.textContent = `${number(at[2])} m`;
		second.textContent = `${km} km`;
		range.setAttribute('aria-valuetext', `${km} km, ${number(at[2])} m`);
		profile.style.setProperty('--at', index / last);
		profile.style.setProperty('--high', height(at[2]));
	}

	const height = (z) => {
		const all = hike.points.map(([, , h]) => h);
		return (z - Math.min(...all)) / (Math.max(...all) - Math.min(...all));
	};

	function draw() {
		const last = hike.points.length - 1;
		const top = hike.points.map(([, , z], i) => `${i ? 'L' : 'M'}${(i / last) * 100} ${100 - height(z) * 100}`).join('');
		for (const path of whole) path.setAttribute('d', line(hike.points));
		edge.setAttribute('d', top);
		ground.setAttribute('d', `${top}L100 100L0 100Z`);
		range.max = last;
		// Until someone points at a place, the highest one.
		show(hike.points.reduce((best, [, , z], i, all) => (z > all[best][2] ? i : best), 0));
		for (const pin of pins) pin.hidden = pin.dataset.on !== figure.dataset.route;
	}

	range.addEventListener('input', () => show(Number(range.value)));
	profile.addEventListener('pointermove', ({ clientX }) => {
		const box = range.getBoundingClientRect();
		show(Math.round(Math.max(0, Math.min(1, (clientX - box.left) / box.width)) * (hike.points.length - 1)));
	});
	new ResizeObserver(() => {
		cancelAnimationFrame(frame);
		look(target());
	}).observe(map);
	onLang(() => show(Number(range.value)));
	draw();

	return {
		/** Shows another route, the map gliding to it. */
		open(name) {
			figure.dataset.route = name;
			hike = routes[name];
			draw();
			glide();
		},
		/** Goes to a place of the route, in kilometres from its start. */
		go: (km) => show(Math.round((km / hike.km) * (hike.points.length - 1))),
	};
}
