<script lang="ts">
	import { onMount } from 'svelte';
	import { fade, fly } from 'svelte/transition';
	import { business } from '$lib/business';
	import therapyRoomPhoto from '$lib/assets/center/therapy-room.webp';
	import treatmentRoomPhoto from '$lib/assets/center/treatment-room.webp';
	import massageShelfPhoto from '$lib/assets/center/massage-shelf.webp';
	import receptionPeoniesPhoto from '$lib/assets/center/reception-peonies.webp';
	import receptionSignPhoto from '$lib/assets/center/reception-sign.webp';
	import centerSignPhoto from '$lib/assets/center/center-sign.webp';
	import type { SiteLanguage } from '$lib/seo';

	let { language = 'uk' }: { language?: SiteLanguage } = $props();
	const massagePhotos = { image: treatmentRoomPhoto, wideImage: massageShelfPhoto };
	const locationPhotos = { image: receptionSignPhoto, wideImage: centerSignPhoto };

	const slidesUk = [
		{
			label: 'Реабілітація у Львові',
			title: 'Реабілітація та фізична терапія у Львові',
			text: 'Індивідуальні заняття з фізичним терапевтом — для дорослих і дітей від 6 років.',
			image: therapyRoomPhoto,
			alt: 'Зал для фізичної терапії у центрі IN Balance',
			cta: 'Обрати консультацію',
			href: '#contacts',
			note: 'На консультації фізичний терапевт оцінить ваш стан і допоможе визначити план занять'
		},
		{
			label: 'Масаж у Львові',
			title: 'Час подбати про себе',
			text: 'Класичний, лікувальний і лімфодренажний масаж у спокійному темпі та уважних руках.',
			...massagePhotos,
			alt: 'Масажний кабінет у центрі IN Balance',
			cta: 'Переглянути послуги',
			href: '#services',
			note: 'Різні види масажу для дорослих і дітей'
		},
		{
			label: 'Перша зустріч',
			title: 'Знайомство без поспіху',
			text: 'Консультація фізичного терапевта допоможе визначити план занять. Пробне заняття на 1 годину — у подарунок.',
			image: receptionPeoniesPhoto,
			alt: 'Букет рожевих півоній на рецепції IN Balance',
			cta: 'Записатися на консультацію',
			href: '#contacts',
			note: 'Консультація — 850 грн · пробне заняття можна використати протягом 2 тижнів'
		},
		{
			label: 'Наша адреса',
			title: 'Як нас знайти',
			text: business.address,
			...locationPhotos,
			alt: 'Вивіска центру IN Balance з підсвічуванням',
			cta: 'Показати на карті',
			href: business.mapsUrl,
			note: business.openingHours.map(({ days, hours }) => `${days} · ${hours}`).join(' · ')
		}
	];
	const slidesEn = [
		{
			label: 'Rehabilitation in Lviv',
			title: 'Rehabilitation and physical therapy in Lviv',
			text: 'Individual sessions with a physical therapist for adults and children aged 6 and over.',
			image: therapyRoomPhoto,
			alt: 'Physical therapy room at IN Balance',
			cta: 'Choose a consultation',
			href: '#contacts',
			note: 'At the consultation, a physical therapist will assess your condition and help plan your sessions'
		},
		{
			label: 'Massage in Lviv',
			title: 'Time to take care of yourself',
			text: 'Classic, therapeutic and lymphatic drainage massage at a comfortable pace with attentive care.',
			...massagePhotos,
			alt: 'Massage room at IN Balance',
			cta: 'View services',
			href: '#services',
			note: 'Different types of massage for adults and children'
		},
		{
			label: 'Your first visit',
			title: 'A welcoming first meeting',
			text: 'A consultation with a physical therapist helps set your plan. A one-hour trial session is complimentary.',
			image: receptionPeoniesPhoto,
			alt: 'Pink peonies at the IN Balance reception desk',
			cta: 'Book a consultation',
			href: '#contacts',
			note: 'Consultation: UAH 850 · the trial session can be used within 2 weeks'
		},
		{
			label: 'Our address',
			title: 'How to find us',
			text: business.addressEn,
			...locationPhotos,
			alt: 'Illuminated IN Balance sign at the centre',
			cta: 'View on map',
			href: business.mapsUrl,
			note: business.openingHours.map(({ daysEn, hours }) => `${daysEn} · ${hours}`).join(' · ')
		}
	];
	let slides = $derived(language === 'en' ? slidesEn : slidesUk);
	const copy = {
		uk: {
			city: 'IN BALANCE · ЛЬВІВ',
			previous: 'Попередній слайд',
			next: 'Наступний слайд',
			choose: 'Оберіть слайд',
			slide: 'Слайд',
			footnote: 'Фізична терапія · Масаж · Реабілітація',
			methods: 'Переглянути методики'
		},
		en: {
			city: 'IN BALANCE · LVIV',
			previous: 'Previous slide',
			next: 'Next slide',
			choose: 'Choose a slide',
			slide: 'Slide',
			footnote: 'Physical therapy · Massage · Rehabilitation',
			methods: 'Explore our methods'
		}
	};
	let activeSlide = $state(0);
	let prefersReducedMotion = $state(false);
	const previous = () => (activeSlide = (activeSlide + slides.length - 1) % slides.length);
	const next = () => (activeSlide = (activeSlide + 1) % slides.length);

	onMount(() => {
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
		const syncMotionPreference = () => (prefersReducedMotion = reducedMotion.matches);
		syncMotionPreference();
		reducedMotion.addEventListener('change', syncMotionPreference);
		const timer = window.setInterval(() => {
			if (!document.hidden && !reducedMotion.matches) next();
		}, 10000);

		return () => {
			window.clearInterval(timer);
			reducedMotion.removeEventListener('change', syncMotionPreference);
		};
	});
</script>

<section
	id="hero"
	class="hero-shell relative overflow-hidden px-4 pt-28 pb-12 sm:px-6 lg:min-h-[760px] lg:px-8 lg:pt-36 lg:pb-20"
>
	<div
		class="hero-glow pointer-events-none absolute -top-48 left-[-10rem] h-[34rem] w-[34rem] rounded-full"
	></div>
	<div class="mx-auto max-w-7xl">
		<div
			class="hero-stage relative grid overflow-hidden rounded-[2rem] lg:min-h-[768px] lg:grid-cols-[1fr_0.92fr] xl:min-h-[720px]"
		>
			<div
				class="hero-copy relative z-10 flex min-w-0 flex-col justify-center px-5 py-8 sm:px-7 sm:py-10 lg:px-12 lg:py-12 xl:px-14"
			>
				<div class="mb-6 flex items-center gap-3">
					<span class="h-px w-10 bg-primary"></span>
					<p class="eyebrow">{copy[language].city}</p>
				</div>
				<div
					class="grid min-h-[540px] min-[23rem]:min-h-[460px] sm:min-h-[430px] lg:min-h-[540px] xl:min-h-[490px]"
					aria-live="polite"
				>
					{#key activeSlide}
						<div
							class="slide-copy"
							in:fly={{ y: prefersReducedMotion ? 0 : 8, duration: prefersReducedMotion ? 0 : 700 }}
							out:fade={{ duration: prefersReducedMotion ? 0 : 250 }}
						>
							<p class="mb-4 text-xs font-bold tracking-[0.22em] text-primary-dark uppercase">
								{slides[activeSlide].label}
							</p>
							<h1
								class="max-w-xl text-4xl leading-[1.08] font-semibold tracking-[-0.045em] text-balance wrap-anywhere text-dark sm:text-5xl lg:text-[min(5vw,4rem)]"
							>
								{slides[activeSlide].title}
							</h1>
							<p class="mt-6 max-w-lg text-base leading-8 text-gray sm:text-lg">
								{slides[activeSlide].text}
							</p>
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
							<a href={slides[activeSlide].href} class="primary-button mt-8 w-fit"
								>{slides[activeSlide].cta}<span aria-hidden="true">↗</span></a
							>
							<p class="mt-5 max-w-md text-sm leading-6 text-gray">
								{slides[activeSlide].note}
							</p>
						</div>
					{/key}
				</div>
				<div class="carousel-controls relative mt-6 flex items-center justify-center lg:mt-10">
					<button
						type="button"
						aria-label={copy[language].previous}
						onclick={previous}
						class="carousel-arrow">←</button
					>
					<div class="flex gap-2" aria-label={copy[language].choose}>
						{#each slides as slide, i (slide.label)}
							<button
								type="button"
								aria-label={`${copy[language].slide} ${i + 1}: ${slide.label}`}
								aria-current={activeSlide === i ? 'true' : undefined}
								onclick={() => (activeSlide = i)}
								class="carousel-dot {activeSlide === i ? 'is-active' : ''}"
							></button>
						{/each}
					</div>
					<button
						type="button"
						aria-label={copy[language].next}
						onclick={next}
						class="carousel-arrow">→</button
					>
					<span class="absolute right-0 text-xs font-semibold tracking-widest text-gray-light"
						>0{activeSlide + 1} <span class="text-primary/60">/ 0{slides.length}</span></span
					>
				</div>
			</div>
			<div class="hero-image-wrap relative h-[380px] min-h-[380px] lg:h-auto lg:min-h-0">
				<div class="hero-image-accent absolute inset-y-0 left-0 z-10 w-16 sm:w-24"></div>
				{#key activeSlide}
					{@const slide = slides[activeSlide]}
					<picture
						class="absolute inset-0"
						in:fade={{ duration: prefersReducedMotion ? 0 : 900 }}
						out:fade={{ duration: prefersReducedMotion ? 0 : 250 }}
					>
						{#if 'wideImage' in slide}
							<source media="(30rem <= width < 64rem)" srcset={slide.wideImage} />
						{/if}
						<img
							src={slide.image}
							alt={slide.alt}
							class="hero-image h-full w-full object-cover"
							class:sign={slide.image === receptionSignPhoto}
							class:massage={slide.image === treatmentRoomPhoto}
							class:peonies={slide.image === receptionPeoniesPhoto}
							fetchpriority="high"
						/>
					</picture>
				{/key}
				<div class="hero-image-shade absolute inset-0"></div>
			</div>
		</div>
		<div
			class="hero-footnote mt-6 flex flex-col gap-2 px-2 text-xs tracking-wide text-gray-light sm:flex-row sm:items-center sm:justify-between"
		>
			<p>{copy[language].footnote}</p>
			<a href="#methods" class="font-semibold text-primary-dark hover:text-primary"
				>{copy[language].methods} <span aria-hidden="true">↓</span></a
			>
		</div>
	</div>
</section>

<style>
	.hero-shell {
		background: #f5f1f7;
	}
	.hero-glow {
		background: radial-gradient(circle, rgb(197 160 213 / 36%), transparent 68%);
	}
	.hero-stage {
		background: #fff;
		box-shadow: 0 28px 80px rgb(62 34 72 / 12%);
	}
	.hero-copy {
		background: linear-gradient(145deg, #fff 10%, #fbf8fc 100%);
	}
	.slide-copy {
		grid-area: 1 / 1;
	}
	.hero-image-wrap {
		background: #d8c6df;
	}
	.hero-image.peonies {
		object-position: 50% 23%;
	}
	@media (width < 30rem) or (width >= 64rem) {
		.hero-image.sign {
			object-position: 34% 26%;
		}
		.hero-image.massage {
			object-position: 50% 12%;
		}
	}
	.hero-image-accent {
		background: linear-gradient(145deg, rgb(165 105 189 / 36%), transparent 70%);
		clip-path: polygon(0 0, 100% 0, 0 100%);
	}
	.hero-image-shade {
		background: linear-gradient(90deg, rgb(72 36 82 / 10%), transparent 35%);
	}
	.eyebrow {
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.24em;
		color: #6e5b73;
	}
	.primary-button {
		display: inline-flex;
		align-items: center;
		gap: 1.5rem;
		border-radius: 999px;
		background: #8e44ad;
		padding: 0.95rem 1.35rem 0.95rem 1.6rem;
		color: white;
		font-size: 0.9rem;
		font-weight: 600;
		box-shadow: 0 10px 24px rgb(142 68 173 / 22%);
		transition:
			transform 0.2s,
			background 0.2s;
	}
	.primary-button:hover {
		transform: translateY(-2px);
		background: #71388a;
	}
	.carousel-dot {
		width: 8px;
		height: 8px;
		border-radius: 999px;
		background: #d8cedd;
		transition:
			width 0.2s,
			background 0.2s;
	}
	.carousel-dot.is-active {
		width: 28px;
		background: #8e44ad;
	}
	.carousel-controls {
		gap: 1rem;
	}
	.carousel-arrow {
		display: grid;
		width: 36px;
		height: 36px;
		place-items: center;
		border: 1px solid #e8dfea;
		border-radius: 50%;
		color: #5b4662;
		transition:
			background 0.2s,
			color 0.2s;
	}
	.carousel-arrow:hover {
		background: #8e44ad;
		color: white;
	}
	@media (prefers-reduced-motion: reduce) {
		*,
		*::before,
		*::after {
			scroll-behavior: auto !important;
			transition-duration: 0.01ms !important;
		}
	}
	@media (max-width: 639px) {
		.carousel-controls {
			flex-wrap: wrap;
		}
		.carousel-controls > span {
			position: static;
			width: 100%;
			text-align: center;
		}
	}
</style>
