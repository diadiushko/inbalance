import { business } from '$lib/business';

export const languagePages = [
	{ code: 'uk', label: 'УКР', url: business.website },
	{ code: 'ru', label: 'РУС', url: `${business.website}ru/` },
	{ code: 'en', label: 'ENG', url: `${business.website}en/` }
] as const;

export type SiteLanguage = (typeof languagePages)[number]['code'];

export const pageUrl = (language: SiteLanguage) =>
	languagePages.find((page) => page.code === language)!.url;
