<script lang="ts">
	import { business } from '$lib/business';
	import type { SiteLanguage } from '$lib/seo';
	import ServiceIcon, { type ServiceIconName } from './ServiceIcon.svelte';

	let { language = 'uk' }: { language?: SiteLanguage } = $props();
	type PriceItem = {
		name: string;
		nameEn: string;
		duration?: string;
		durationEn?: string;
		price: string | null;
	};
	const services: {
		category: string;
		categoryEn: string;
		icon: ServiceIconName;
		items: PriceItem[];
	}[] = [
		{
			category: 'Консультація',
			categoryEn: 'Consultation',
			icon: 'consultation',
			items: [
				{
					name: 'Обов’язкова консультація фізичного терапевта',
					nameEn: 'Required consultation with a physical therapist',
					duration: 'Пробне заняття 60 хв у подарунок',
					durationEn: 'Complimentary 60-minute trial session',
					price: business.consultationPrice
				}
			]
		},
		{
			category: 'Курси фізичної терапії — дорослі',
			categoryEn: 'Physical therapy packages — adults',
			icon: 'adult',
			items: [
				{ name: '10 занять', nameEn: '10 sessions', price: '9 600' },
				{ name: '5 занять', nameEn: '5 sessions', price: '5 000' },
				{ name: '3 заняття', nameEn: '3 sessions', price: '3 300' }
			]
		},
		{
			category: 'Курси фізичної терапії — діти до 14 років',
			categoryEn: 'Physical therapy packages — children under 14',
			icon: 'child',
			items: [
				{ name: '10 занять', nameEn: '10 sessions', price: '9 350' },
				{ name: '5 занять', nameEn: '5 sessions', price: '4 800' },
				{ name: '3 заняття', nameEn: '3 sessions', price: '3 150' }
			]
		},
		{
			category: 'Інші заняття та процедури',
			categoryEn: 'Other sessions and procedures',
			icon: 'procedure',
			items: [
				{
					name: 'Курс при сколіозі',
					nameEn: 'Scoliosis course',
					duration: '30 занять',
					durationEn: '30 sessions',
					price: '23 000'
				},
				{
					name: 'Кінезіотейпування',
					nameEn: 'Kinesiology taping',
					duration: '1 ділянка',
					durationEn: '1 area',
					price: '450'
				},
				{
					name: 'Кінезіотейпування',
					nameEn: 'Kinesiology taping',
					duration: '2 ділянки',
					durationEn: '2 areas',
					price: '800'
				},
				{
					name: 'Банки',
					nameEn: 'Cupping',
					duration: '10–15 хв',
					durationEn: '10–15 min',
					price: '250'
				},
				{ name: 'Суха голка', nameEn: 'Dry needling', price: '500' },
				{
					name: 'Електроміостимуляція',
					nameEn: 'Electrical muscle stimulation',
					price: null
				}
			]
		},
		{
			category: 'Масаж',
			categoryEn: 'Massage',
			icon: 'massage',
			items: [
				{
					name: 'Масаж усього тіла',
					nameEn: 'Full-body massage',
					duration: '60 хв',
					durationEn: '60 min',
					price: '1 000'
				},
				{
					name: 'Лімфодренажний масаж',
					nameEn: 'Lymphatic drainage massage',
					duration: '60 хв',
					durationEn: '60 min',
					price: '1 000'
				},
				{
					name: 'Антицелюлітний масаж',
					nameEn: 'Anti-cellulite massage',
					duration: '60 хв',
					durationEn: '60 min',
					price: '1 100'
				},
				{
					name: 'Спина, комірцева зона, голова',
					nameEn: 'Back, neck and head',
					duration: '30 хв',
					durationEn: '30 min',
					price: '700'
				},
				{
					name: 'Спина, комірцева зона, голова',
					nameEn: 'Back, neck and head',
					duration: '60 хв',
					durationEn: '60 min',
					price: '1 250'
				},
				{
					name: 'Ноги або руки',
					nameEn: 'Legs or arms',
					duration: '30 хв',
					durationEn: '30 min',
					price: '700'
				},
				{
					name: 'Дитячий масаж (6–12 років)',
					nameEn: 'Massage for children (ages 6–12)',
					duration: '30 хв',
					durationEn: '30 min',
					price: '640'
				}
			]
		}
	];
	const copy = {
		uk: {
			eyebrow: 'Послуги · IN Balance · Львів',
			heading: 'Послуги фізичної терапії та масажу',
			intro:
				'Консультація, індивідуальні курси відновлення, масаж і додаткові процедури — з прозорою вартістю до початку занять.',
			currency: 'грн',
			askPrice: 'Уточнити ціну',
			discount: 'Курси масажу: 5 сеансів — знижка 4%, 10 сеансів — знижка 8%.',
			note: 'Пробне заняття доступне всім клієнтам від 6 років. Ним можна скористатися протягом 2 тижнів після консультації.',
			book: 'Записатись на консультацію'
		},
		en: {
			eyebrow: 'Services · IN Balance · Lviv',
			heading: 'Physical therapy and massage services',
			intro:
				'Consultations, individual rehabilitation packages, massage and additional procedures, with clear prices before you begin.',
			currency: 'UAH',
			askPrice: 'Call for price',
			discount: 'Massage packages: 5 sessions — 4% off; 10 sessions — 8% off.',
			note: 'The trial session is available to all clients aged 6 and over. You can use it within 2 weeks after your consultation.',
			book: 'Book a consultation'
		}
	};
</script>

<section id="services" class="price-section py-20 lg:py-28">
	<span id="pricing" aria-hidden="true"></span>
	<div class="mx-auto max-w-7xl px-4 lg:px-8">
		<div class="mx-auto mb-14 max-w-3xl text-center">
			<p class="mb-3 text-xs font-bold tracking-[0.22em] text-primary-dark uppercase">
				{copy[language].eyebrow}
			</p>
			<h2
				class="font-heading text-4xl leading-tight font-semibold tracking-[-0.04em] text-dark md:text-5xl lg:text-6xl"
			>
				{copy[language].heading}
			</h2>
			<p class="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray">
				{copy[language].intro}
			</p>
		</div>

		<div class="price-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
			{#each services as category, i (category.category)}
				<div
					class="price-card rounded-[1.5rem] p-6 sm:p-8 lg:col-span-3"
					class:price-card-last={i === services.length - 1}
				>
					<div class="mb-6 flex items-center justify-between gap-4 border-b border-primary/10 pb-5">
						<div class="flex items-center gap-4">
							<span
								class="price-icon grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-dark"
								><ServiceIcon name={category.icon} size={22} /></span
							>
							<h3 class="text-lg leading-6 font-semibold text-dark">
								{language === 'en' ? category.categoryEn : category.category}
							</h3>
						</div>
						<span class="price-index">0{i + 1}</span>
					</div>

					<ul class="space-y-4.5">
						{#each category.items as item (item.name + item.price)}
							<li
								class="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 border-b border-primary/5 pb-4 last:border-0 last:pb-0"
							>
								<div class="min-w-0 flex-1 wrap-anywhere" class:basis-auto={item.price === null}>
									<p class="font-medium text-dark">{language === 'en' ? item.nameEn : item.name}</p>
									{#if item.duration}<p class="mt-1 text-xs leading-5 text-gray">
											{language === 'en' ? item.durationEn : item.duration}
										</p>{/if}
								</div>
								{#if item.price === null}
									<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
									<a
										href={business.phoneHref}
										rel="external"
										title={business.phoneDisplay}
										class="py-0.5 text-sm font-semibold text-primary-dark underline underline-offset-4"
									>
										{copy[language].askPrice}
									</a>
								{:else}
									<p class="price-amount shrink-0 text-right font-semibold text-primary-dark">
										{item.price}<span class="ml-1 text-xs font-medium text-gray"
											>{copy[language].currency}</span
										>
									</p>
								{/if}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
		<p class="mt-6 text-center text-sm text-gray">
			{copy[language].discount}
		</p>

		<div
			class="price-note mt-10 flex flex-col gap-5 rounded-[1.5rem] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
		>
			<p class="max-w-2xl text-sm leading-7 text-gray">
				{copy[language].note}
			</p>
			<a
				href="#contacts"
				class="inline-flex shrink-0 items-center gap-4 rounded-full bg-primary-dark px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary"
			>
				{copy[language].book} <span aria-hidden="true">↗</span>
			</a>
		</div>
	</div>
</section>

<style>
	.price-card {
		border: 1px solid #ece7ef;
		border-top: 3px solid #a569bd;
		background: #fff;
		box-shadow: 0 12px 34px rgb(45 34 50 / 4%);
	}
	.price-section {
		background: #fbfafc;
	}
	.price-amount {
		min-width: 6.5rem;
		font-variant-numeric: tabular-nums;
	}
	@media (min-width: 768px) {
		.price-card-last {
			grid-column: 1 / -1;
			width: 72%;
			justify-self: center;
		}
	}
	@media (min-width: 1024px) {
		.price-card-last {
			grid-column: 2 / span 4;
			width: 100%;
		}
	}
	.price-index {
		color: #9a8ca0;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.14em;
	}
	.price-icon {
		transition:
			transform 0.2s ease,
			background 0.2s ease;
	}
	.price-card:hover .price-icon {
		transform: translateY(-2px);
		background: #ecdef0;
	}
	.price-note {
		border: 1px solid #ece7ef;
		background: #f6f1f8;
	}
</style>
