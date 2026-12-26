<script lang="ts">
	import { methods } from '$lib/methods';
	import type { SiteLanguage } from '$lib/seo';

	let { language = 'uk' }: { language?: SiteLanguage } = $props();

	const featured = methods.slice(0, 4);
	const additional = methods.slice(featured.length);
	const middle = Math.ceil(additional.length / 2);
	const columns = [additional.slice(0, middle), additional.slice(middle)];

	async function revealMethod(event: Event & { currentTarget: HTMLDetailsElement }) {
		const card = event.currentTarget;
		if (!card.open) return;

		// A toggle can fire before the browser has started the panel transition.
		const startY = window.scrollY;
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!reducedMotion) {
			await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
			await Promise.allSettled(card.getAnimations({ subtree: true }).map((a) => a.finished));
		}
		if (!card.isConnected || !card.open || window.scrollY !== startY) return;

		const { top, bottom } = card.getBoundingClientRect();
		const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
		const gap = 12;
		const distance = Math.min(bottom + gap - window.innerHeight, top - headerBottom - gap);
		if (distance > 0) {
			window.scrollBy({
				top: distance,
				behavior: reducedMotion ? 'instant' : 'smooth'
			});
		}
	}

	const copy = {
		uk: {
			eyebrow: 'Рух у вашому темпі',
			headingStart: 'Наші',
			headingEnd: 'методики',
			intro:
				'На консультації в IN Balance у Львові ви обговорюєте з фізичним терапевтом, які рухи даються вам складно і чого ви хочете досягти. З огляду на це терапевт добирає вправи й додаткові процедури.',
			more: 'Інші інструменти й техніки',
			choose: 'Оберіть методику, щоб дізнатися, як проходить заняття.',
			illustrations: 'Ілюстрації до методик створено за допомогою ШІ.'
		},
		en: {
			eyebrow: 'Movement at your pace',
			headingStart: 'Our',
			headingEnd: 'methods',
			intro:
				'At your consultation at IN Balance in Lviv, you and your physical therapist discuss which movements you find difficult and what you want to achieve. Your therapist uses this to choose exercises and any additional treatments.',
			more: 'Other tools and techniques',
			choose: 'Choose a method to see what to expect during a session.',
			illustrations: 'The images in this section are AI-generated illustrations.'
		}
	};
</script>

<section id="methods" class="bg-light py-20 lg:py-28">
	<div class="mx-auto max-w-7xl px-4 lg:px-8">
		<div class="mb-10 grid gap-6 md:grid-cols-[.9fr_1.1fr] md:items-end">
			<div>
				<p class="mb-3 text-xs font-bold tracking-[0.22em] text-primary-dark uppercase">
					{copy[language].eyebrow}
				</p>
				<h2
					class="font-heading text-4xl leading-tight font-semibold tracking-[-0.04em] text-dark md:text-5xl lg:text-6xl"
				>
					{copy[language].headingStart}
					<span class="text-primary">{copy[language].headingEnd}</span>
				</h2>
			</div>
			<div class="max-w-2xl text-gray">
				<p class="text-base leading-7">{copy[language].intro}</p>
				<p class="mt-2 text-xs leading-5">{copy[language].illustrations}</p>
			</div>
		</div>

		<div class="grid gap-5 md:grid-cols-2">
			{#each featured as method, i (method.image)}
				{@const content = method[language]}
				<article class="method-card overflow-hidden rounded-[1.5rem] bg-white">
					<img
						src={method.image}
						alt={content.alt}
						width="960"
						height="640"
						loading="lazy"
						class="aspect-[1.9] h-auto w-full object-cover"
						class:object-top={i === 1}
					/>
					<div class="p-5 sm:p-7">
						<div class="mb-3 flex items-center gap-3">
							<span
								aria-hidden="true"
								class="hidden text-sm font-semibold tracking-widest text-primary-dark min-[400px]:block"
							>
								0{i + 1}
							</span>
							<span class="hidden h-px w-6 shrink-0 bg-primary-light min-[400px]:block"></span>
							<h3 class="text-xl font-semibold tracking-tight wrap-anywhere text-dark">
								{content.title}
							</h3>
						</div>
						<p class="text-[0.9375rem] leading-7 text-gray-dark">{content.description}</p>
					</div>
				</article>
			{/each}
		</div>

		<div class="mt-12 mb-5 flex flex-col gap-2 lg:flex-row lg:items-baseline lg:justify-between">
			<h3 class="text-2xl font-semibold tracking-tight text-dark">{copy[language].more}</h3>
			<p class="text-sm text-gray">{copy[language].choose}</p>
		</div>
		<div class="grid gap-3 md:grid-cols-2 md:gap-5">
			{#each columns as column (column[0].image)}
				<div class="space-y-3">
					{#each column as method (method.image)}
						{@const content = method[language]}
						<details
							class="method-card group rounded-2xl bg-white open:border-primary/40"
							ontoggle={revealMethod}
						>
							<summary
								class="flex cursor-pointer list-none items-center gap-2 rounded-2xl p-2 font-semibold tracking-tight hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-primary-dark min-[375px]:gap-3 min-[375px]:p-3 sm:gap-5 sm:p-4"
								aria-label={content.title}
							>
								<img
									src={method.image}
									alt=""
									width="960"
									height="640"
									loading="lazy"
									class="size-12 shrink-0 rounded-xl object-cover min-[375px]:size-14 sm:h-16 sm:w-24"
								/>
								<span class="flex-1 text-sm leading-5 wrap-anywhere sm:text-base"
									>{content.title}</span
								>
								<span
									class="grid size-8 shrink-0 place-items-center rounded-full bg-light text-primary-dark group-open:bg-primary-dark group-open:text-white"
									aria-hidden="true"
								>
									<svg
										width="18"
										height="18"
										viewBox="0 0 18 18"
										fill="none"
										stroke="currentColor"
										stroke-width="1.6"
										stroke-linecap="round"
									>
										<path d="M3 9h12" />
										<path d="M9 3v12" class="group-open:hidden" />
									</svg>
								</span>
							</summary>
							<div class="method-panel">
								<div class="min-h-0 overflow-hidden">
									<div class="px-3 pb-5 sm:px-4 sm:pb-6">
										<img
											src={method.image}
											alt={content.alt}
											width="960"
											height="640"
											loading="lazy"
											class="aspect-[1.9] h-auto w-full rounded-xl object-cover"
										/>
										<p class="mt-4 px-2 text-[0.9375rem] leading-7 text-gray-dark">
											{content.description}
										</p>
									</div>
								</div>
							</div>
						</details>
					{/each}
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.method-card {
		border: 1px solid rgb(142 68 173 / 10%);
		box-shadow: 0 10px 34px rgb(55 35 64 / 5%);
	}
	summary::-webkit-details-marker {
		display: none;
	}
	@media (prefers-reduced-motion: no-preference) {
		details::details-content {
			transition: content-visibility 270ms allow-discrete;
		}
		.method-panel {
			display: grid;
			grid-template-rows: 0fr;
			transition: grid-template-rows 270ms ease-in-out;
		}
		details[open] .method-panel {
			grid-template-rows: 1fr;
		}
	}
</style>
