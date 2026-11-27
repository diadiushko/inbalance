import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pages = [
	{
		language: 'uk',
		path: 'build/index.html',
		url: 'https://inbalance.rehab/',
		heading: 'Реабілітація та фізична терапія у Львові',
		service: 'Масаж',
		booking: 'Записатись'
	},
	{
		language: 'ru',
		path: 'build/ru/index.html',
		url: 'https://inbalance.rehab/ru/',
		heading: 'Реабилитация и физическая терапия во Львове',
		service: 'Массаж',
		booking: 'Записаться'
	},
	{
		language: 'en',
		path: 'build/en/index.html',
		url: 'https://inbalance.rehab/en/',
		heading: 'Rehabilitation and physical therapy in Lviv',
		service: 'Massage',
		booking: 'Book a consultation'
	}
];

const htmlPages = pages.map((page) => ({ ...page, html: readFileSync(page.path, 'utf8') }));
const sitemap = readFileSync('build/sitemap.xml', 'utf8');
const mode = process.argv[2] ?? 'all';

if (mode === 'content' || mode === 'all') {
	for (const page of htmlPages) {
		assert.match(
			page.html,
			new RegExp(`<html lang="${page.language}"`),
			`${page.language} html lang`
		);
		assert.ok(page.html.includes(page.heading), `${page.language} heading`);
		assert.ok(page.html.includes(page.service), `${page.language} service`);
		assert.ok(page.html.includes(page.booking), `${page.language} booking`);
		assert.ok(
			page.html.includes('Kotsiubynskoho') ||
				page.html.includes('Коцюбинського') ||
				page.html.includes('Коцюбинского'),
			`${page.language} address`
		);
		assert.ok(page.html.includes('tel:+380969387688'), `${page.language} phone`);
		assert.ok(page.html.includes('name="description"'), `${page.language} description`);
	}
	console.log('localized content verified');
}

if (mode === 'links' || mode === 'all') {
	for (const page of htmlPages) {
		assert.ok(
			page.html.includes(`rel="canonical" href="${page.url}"`),
			`${page.language} canonical`
		);
		for (const alternate of pages) {
			assert.ok(
				page.html.includes(
					`rel="alternate" hreflang="${alternate.language}" href="${alternate.url}"`
				),
				`${page.language} to ${alternate.language}`
			);
		}
		assert.ok(
			page.html.includes('hreflang="x-default" href="https://inbalance.rehab/"'),
			`${page.language} default`
		);
		assert.ok(sitemap.includes(`<loc>${page.url}</loc>`), `${page.language} sitemap`);
	}
	console.log('localized links verified');
}
