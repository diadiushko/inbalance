<script lang="ts">
	import { business } from '$lib/business';
	import { languagePages } from '$lib/seo';
	import socialImage from '$lib/assets/logo-on-light.png';
	import Header from '$lib/components/Header.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Methods from '$lib/components/Methods.svelte';
	import Team from '$lib/components/Team.svelte';
	import Pricing from '$lib/components/Pricing.svelte';
	import Contacts from '$lib/components/Contacts.svelte';
	import Footer from '$lib/components/Footer.svelte';

	const title = 'Реабілітація та фізична терапія у Львові | IN Balance';
	const description =
		'IN Balance — реабілітація, фізична терапія та масаж у Львові для дорослих і дітей від 6 років. Індивідуальні заняття, консультація та пробне заняття у подарунок.';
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
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="google-site-verification" content="lg4-Bwl5nE_WBML1hwYbWFjpN96jtXtQ8d8zAleVfKM" />
	<link rel="canonical" href={business.website} />
	{#each languagePages as page (page.code)}
		<link rel="alternate" hreflang={page.code} href={page.url} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={business.website} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="uk_UA" />
	<meta property="og:site_name" content="IN Balance" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={business.website} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:alt" content="Логотип центру фізичної терапії IN Balance" />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
	<!-- Structured data is assembled from site-owned constants and escaped JSON. -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html structuredDataScript}
</svelte:head>

<Header />

<main>
	<Hero />
	<section class="bg-white px-4 py-16 sm:px-8 lg:py-20" aria-labelledby="rehabilitation-heading">
		<div class="mx-auto max-w-4xl">
			<p class="mb-3 text-xs font-bold tracking-[0.22em] text-primary-dark uppercase">
				Фізична терапія · Львів
			</p>
			<h2 id="rehabilitation-heading" class="text-3xl font-semibold text-dark sm:text-4xl">
				Шукаєте реабілітолога у Львові?
			</h2>
			<p class="mt-5 text-base leading-8 text-gray sm:text-lg">
				У IN Balance консультацію проводить фізичний терапевт. Фахівець оцінює ваш стан, обговорює
				цілі та підбирає індивідуальний план реабілітації. Ми проводимо заняття для дорослих і дітей
				від 6 років: працюємо з болем у спині, поставою та відновленням після травм і операцій.
			</p>
			<a class="mt-6 inline-block font-semibold text-primary-dark underline" href="#contacts">
				Записатися на консультацію
			</a>
		</div>
	</section>
	<Methods />
	<Team />
	<Pricing />
	<Contacts />
</main>

<Footer />
