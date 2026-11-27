<script lang="ts">
	import { business } from '$lib/business';
	import { languagePages, pageUrl } from '$lib/seo';
	import logoHeader from '$lib/assets/logo-header.png';
	import heroImage from '$lib/assets/team/anna.webp';
	import socialImage from '$lib/assets/logo-on-light.png';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import BookingForm from './BookingForm.svelte';

	let { language }: { language: 'ru' | 'en' } = $props();
	const content = {
		ru: {
			title: 'Реабилитация и физическая терапия во Львове | IN Balance',
			description:
				'IN Balance — реабилитация, физическая терапия и массаж во Львове для взрослых и детей от 6 лет. Индивидуальные занятия, консультация и пробное занятие в подарок.',
			location: 'Львов · ул. Коцюбинского, 27',
			h1: 'Реабилитация и физическая терапия во Львове',
			intro:
				'IN Balance помогает взрослым и детям от 6 лет восстановить движение после травм и операций, работать с болью в спине и осанкой. Физический терапевт подбирает занятия индивидуально после консультации.',
			book: 'Записаться на консультацию',
			services: 'Чем мы можем помочь',
			serviceItems: [
				{
					title: 'Физическая терапия и реабилитация',
					text: 'Индивидуальные занятия для восстановления движения после травм и операций. Используем упражнения и мануальные техники по результатам оценки.'
				},
				{
					title: 'Спина, осанка и сколиоз',
					text: 'Работаем с болью в спине, нарушениями осанки и сколиозом. Подбираем нагрузку и план занятий под вашу ситуацию.'
				},
				{
					title: 'Занятия для детей от 6 лет',
					text: 'Физическая терапия и занятия для осанки с учётом возраста ребёнка. Есть детский массаж для детей 6–12 лет.'
				},
				{
					title: 'Массаж',
					text: 'Массаж всего тела, спины, лимфодренажный и антицеллюлитный массаж. Формат и длительность обсуждаем перед записью.'
				}
			],
			methodsTitle: 'Как проходят занятия',
			methodsText:
				'После консультации составляем индивидуальный план. В работе применяем терапевтические упражнения, PNF, постизометрическую релаксацию, мануальную терапию суставов, кинезиотейпирование, TRX и доску Евминова. Метод выбирает специалист по вашим потребностям.',
			priceTitle: 'Консультация и стоимость',
			priceText: `Первичная консультация — ${business.consultationPrice} грн. Пробное занятие на 60 минут — в подарок; им можно воспользоваться в течение двух недель после консультации. Стоимость курса и массажа зависит от выбранной услуги.`,
			contactTitle: 'Свяжитесь с нами',
			address: 'Львов, ул. Коцюбинского, 27',
			hours: 'Пн–Сб, 8:00–20:00',
			formTitle: 'Оставить заявку',
			map: 'Показать на карте',
			imageAlt: 'Физический терапевт IN Balance во Львове'
		},
		en: {
			title: 'Rehabilitation and Physical Therapy in Lviv | IN Balance',
			description:
				'IN Balance offers rehabilitation, physical therapy and massage in Lviv for adults and children aged 6+. Individual sessions, an initial consultation and a complimentary trial session.',
			location: 'Lviv · 27 Kotsiubynskoho Street',
			h1: 'Rehabilitation and physical therapy in Lviv',
			intro:
				'IN Balance provides individual physical therapy for adults and children aged 6 and over. We help with movement recovery after injuries and surgery, back pain and posture. A physical therapist recommends a plan after an initial consultation.',
			book: 'Book a consultation',
			services: 'How we can help',
			serviceItems: [
				{
					title: 'Physical therapy and rehabilitation',
					text: 'Individual sessions to support movement recovery after injuries and surgery. We combine exercises and hands-on techniques based on an assessment.'
				},
				{
					title: 'Back pain, posture and scoliosis',
					text: 'Sessions for back pain, posture concerns and scoliosis, with exercises adapted to your needs and abilities.'
				},
				{
					title: 'Sessions for children aged 6+',
					text: 'Age-appropriate physical therapy and posture work. Massage is available for children aged 6–12.'
				},
				{
					title: 'Massage',
					text: 'Full-body, back, lymphatic drainage and anti-cellulite massage. We can help you choose a suitable session and duration.'
				}
			],
			methodsTitle: 'What to expect',
			methodsText:
				'We start with a consultation and create an individual plan. Depending on your needs, sessions may include therapeutic exercise, PNF, post-isometric relaxation, manual joint therapy, kinesiology taping, TRX or the Evminov board.',
			priceTitle: 'Consultation and pricing',
			priceText: `An initial consultation costs UAH ${business.consultationPrice}. A 60-minute trial session is complimentary and can be used within two weeks of the consultation. Course and massage prices depend on the service.`,
			contactTitle: 'Contact us',
			address: '27 Kotsiubynskoho Street, Lviv',
			hours: 'Mon–Sat, 8:00–20:00',
			formTitle: 'Send a booking request',
			map: 'Open map',
			imageAlt: 'IN Balance physical therapist in Lviv'
		}
	};
	let copy = $derived(content[language]);
	let url = $derived(pageUrl(language));
	const imageUrl = new URL(socialImage, business.website).href;
</script>

<svelte:head>
	<title>{copy.title}</title>
	<meta name="description" content={copy.description} />
	<link rel="canonical" href={url} />
	{#each languagePages as page (page.code)}
		<link rel="alternate" hreflang={page.code} href={page.url} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={business.website} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="IN Balance" />
	<meta property="og:locale" content={language === 'ru' ? 'ru_RU' : 'en_US'} />
	<meta property="og:title" content={copy.title} />
	<meta property="og:description" content={copy.description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={imageUrl} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={copy.title} />
	<meta name="twitter:description" content={copy.description} />
</svelte:head>

<header class="border-b border-primary/10 bg-white px-4 py-4 sm:px-8">
	<div class="mx-auto flex max-w-7xl items-center justify-between gap-3">
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a href={business.website} aria-label="IN Balance"
			><img src={logoHeader} alt="IN Balance" class="w-36 sm:w-44" /></a
		>
		<LanguageSwitcher current={language} />
	</div>
</header>

<main>
	<section class="bg-light px-4 py-14 sm:px-8 sm:py-20">
		<div class="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
			<div>
				<p class="mb-5 text-sm font-semibold tracking-widest text-primary-dark uppercase">
					{copy.location}
				</p>
				<h1
					class="max-w-2xl text-4xl leading-tight font-semibold tracking-tight text-dark sm:text-5xl"
				>
					{copy.h1}
				</h1>
				<p class="mt-7 max-w-xl text-lg leading-8 text-gray">{copy.intro}</p>
				<a
					href="#contact"
					class="mt-8 inline-block rounded-full bg-primary-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-primary"
					>{copy.book}</a
				>
			</div>
			<img
				src={heroImage}
				alt={copy.imageAlt}
				class="h-96 w-full rounded-3xl object-cover lg:h-[540px]"
			/>
		</div>
	</section>

	<section class="px-4 py-16 sm:px-8" id="services">
		<div class="mx-auto max-w-7xl">
			<h2 class="text-3xl font-semibold text-dark sm:text-4xl">{copy.services}</h2>
			<div class="mt-8 grid gap-5 md:grid-cols-2">
				{#each copy.serviceItems as item (item.title)}
					<article class="rounded-3xl border border-primary/10 bg-white p-7 shadow-sm">
						<h3 class="text-xl font-semibold text-dark">{item.title}</h3>
						<p class="mt-3 leading-7 text-gray">{item.text}</p>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<section class="bg-light px-4 py-16 sm:px-8">
		<div class="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
			<div>
				<h2 class="text-3xl font-semibold text-dark">{copy.methodsTitle}</h2>
				<p class="mt-5 leading-8 text-gray">{copy.methodsText}</p>
			</div>
			<div>
				<h2 class="text-3xl font-semibold text-dark">{copy.priceTitle}</h2>
				<p class="mt-5 leading-8 text-gray">{copy.priceText}</p>
			</div>
		</div>
	</section>

	<section class="px-4 py-16 sm:px-8" id="contact">
		<div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
			<div>
				<h2 class="text-3xl font-semibold text-dark">{copy.contactTitle}</h2>
				<address class="mt-6 space-y-3 text-lg text-gray not-italic">
					<p>{copy.address}</p>
					<p>{copy.hours}</p>
					<p>
						<!-- eslint-disable svelte/no-navigation-without-resolve -->
						<a class="text-primary-dark underline" href={business.phoneHref}
							>{business.phoneDisplay}</a
						>
					</p>
					<p>
						<a class="text-primary-dark underline" href={`mailto:${business.email}`}
							>{business.email}</a
						>
					</p>
					<p>
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						<a
							class="text-primary-dark underline"
							href={business.mapsUrl}
							target="_blank"
							rel="noreferrer">{copy.map}</a
						>
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					</p>
				</address>
			</div>
			<div class="rounded-3xl bg-light p-6 sm:p-9">
				<h2 class="mb-6 text-2xl font-semibold text-dark">{copy.formTitle}</h2>
				<BookingForm {language} />
			</div>
		</div>
	</section>
</main>

<footer class="bg-dark px-4 py-8 text-center text-sm text-white/80">
	© IN Balance · {copy.address}
</footer>
