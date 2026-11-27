import type { Handle } from '@sveltejs/kit';

export const handle: Handle = ({ event, resolve }) => {
	const language = /^\/en(?:\/|$)/.test(event.url.pathname) ? 'en' : 'uk';

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('<html lang="uk">', `<html lang="${language}">`)
	});
};
