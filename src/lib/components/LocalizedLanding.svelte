<script lang="ts">
	import { business } from '$lib/business';
	import { languagePages, pageUrl, type SiteLanguage } from '$lib/seo';
	import socialImage from '$lib/assets/logo-on-light.png';
	import Header from './Header.svelte';
	import Hero from './Hero.svelte';
	import Methods from './Methods.svelte';
	import Team from './Team.svelte';
	import Pricing from './Pricing.svelte';
	import Contacts from './Contacts.svelte';
	import Footer from './Footer.svelte';

	let { language }: { language: SiteLanguage } = $props();
	const content = {
		uk: {
			title: 'Реабілітація та фізична терапія у Львові | IN Balance',
			description:
				'IN Balance — реабілітація, фізична терапія та масаж у Львові для дорослих і дітей від 6 років. Індивідуальні заняття, консультація та пробне заняття у подарунок.',
			imageAlt: 'Логотип центру фізичної терапії IN Balance',
			eyebrow: 'Фізична терапія · Львів',
			heading: 'Шукаєте реабілітолога у Львові?',
			intro:
				'У IN Balance консультацію проводить фізичний терапевт. Фахівець оцінює ваш стан, обговорює цілі та підбирає індивідуальний план реабілітації. Ми проводимо заняття для дорослих і дітей від 6 років: працюємо з болем у спині, поставою та відновленням після травм і операцій.',
			book: 'Записатися на консультацію'
		},
		en: {
			title: 'Rehabilitation and Physical Therapy in Lviv | IN Balance',
			description:
				'IN Balance offers rehabilitation, physical therapy and massage in Lviv for adults and children aged 6+. Individual sessions, a consultation and a complimentary trial session.',
			imageAlt: 'IN Balance physical therapy centre logo',
			eyebrow: 'Physical therapy · Lviv',
			heading: 'Looking for a rehabilitation specialist in Lviv?',
			intro:
				'At IN Balance, your consultation is with a physical therapist. They assess your condition, discuss your goals and create an individual rehabilitation plan. We work with adults and children aged 6 and over on back pain, posture and recovery after injuries and surgery.',
			book: 'Book a consultation'
		}
	};
	let copy = $derived(content[language]);
	let url = $derived(pageUrl(language));
	const imageUrl = new URL(socialImage, business.website).href;
	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'LocalBusiness',
		'@id': `${business.website}#business`,
		name: 'IN Balance',
		url: business.website,
		image: imageUrl,
		telephone: business.phoneDisplay,
		email: business.email,
		address: {
			'@type': 'PostalAddress',
			...business.postalAddress
		},
		openingHoursSpecification: business.openingHours.map(({ dayOfWeek, opens, closes }) => ({
			'@type': 'OpeningHoursSpecification',
			dayOfWeek,
			opens,
			closes
		})),
		sameAs: Object.values(business.social)
	};
	const structuredDataScript =
		'<script type="application/ld+json">' +
		JSON.stringify(structuredData).replaceAll('<', '\\u003c') +
		'</' +
		'script>';
</script>

<svelte:head>
	<title>{copy.title}</title>
	<meta name="description" content={copy.description} />
	<meta name="google-site-verification" content="lg4-Bwl5nE_WBML1hwYbWFjpN96jtXtQ8d8zAleVfKM" />
	<link rel="canonical" href={url} />
	{#each languagePages as page (page.code)}
		<link rel="alternate" hreflang={page.code} href={page.url} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={business.website} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content={language === 'uk' ? 'uk_UA' : 'en_US'} />
	<meta property="og:site_name" content="IN Balance" />
	<meta property="og:title" content={copy.title} />
	<meta property="og:description" content={copy.description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:alt" content={copy.imageAlt} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={copy.title} />
	<meta name="twitter:description" content={copy.description} />
	<meta name="twitter:image" content={imageUrl} />
	<!-- Structured data is assembled from site-owned constants and escaped JSON. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html structuredDataScript}
</svelte:head>

<Header {language} />

<main>
	<Hero {language} />
	<section class="bg-white px-4 py-16 sm:px-8 lg:py-20" aria-labelledby="rehabilitation-heading">
		<div class="mx-auto max-w-4xl">
			<p class="mb-3 text-xs font-bold tracking-[0.22em] text-primary-dark uppercase">
				{copy.eyebrow}
			</p>
			<h2 id="rehabilitation-heading" class="text-3xl font-semibold text-dark sm:text-4xl">
				{copy.heading}
			</h2>
			<p class="mt-5 text-base leading-8 text-gray sm:text-lg">{copy.intro}</p>
			<a class="mt-6 inline-block font-semibold text-primary-dark underline" href="#contacts">
				{copy.book}
			</a>
		</div>
	</section>
	<Methods {language} />
	<Team {language} />
	<Pricing {language} />
	<Contacts {language} />
</main>

<Footer {language} />
