// The 0.13 additions: ErrorPage built on StatusPage with a primary retry action and default warning icon.
import { describe, expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { ErrorPage } from '../src/react';

const html = (node: React.ReactElement): string => renderToStaticMarkup(node);
const noop = (): void => undefined;

describe('error page', () => {
	test('error page: status layout, default warning icon, primary retry button and optional secondary actions', () => {
		const out = html(
			<ErrorPage
				as="div"
				code="500"
				title="Something went wrong"
				text="An unexpected error occurred."
				retryLabel="Try again"
				onRetry={noop}
			>
				<a className="x-button" data-variant="secondary" href="/">
					Back home
				</a>
			</ErrorPage>,
		);
		expect(out).toStartWith('<div class="x-status-page">');
		expect(out).toContain('<span class="x-status-icon"><svg ');
		expect(out).toContain('<p data-code="">500</p>');
		expect(out).toContain('<h1>Something went wrong</h1>');
		expect(out).toContain('<p>An unexpected error occurred.</p>');
		expect(out).toContain('<button class="x-button" data-variant="primary" type="button">Try again</button>');
		expect(out).toContain('Back home</a>');
	});

	test('error page: defaults to main landmark and accepts a custom icon', () => {
		const out = html(
			<ErrorPage title="Oops" icon={<span data-custom-icon="" />} retryLabel="Reload" onRetry={noop} />,
		);
		expect(out).toStartWith('<main class="x-status-page">');
		expect(out).toContain('<span class="x-status-icon"><span data-custom-icon=""></span></span>');
		expect(out).not.toContain('data-code');
	});
});
