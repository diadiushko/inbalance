<script lang="ts">
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import logoHeader from '$lib/assets/logo-header.png';
	import type { SiteLanguage } from '$lib/seo';

	let { language = 'uk' }: { language?: SiteLanguage } = $props();
	const copy = {
		uk: {
			nav: ['Методики', 'Команда', 'Послуги', 'Контакти'],
			book: 'Записатись',
			menu: 'Меню'
		},
		en: {
			nav: ['Methods', 'Team', 'Services', 'Contacts'],
			book: 'Book a consultation',
			menu: 'Menu'
		}
	};
	const navTargets = ['#methods', '#team', '#services', '#contacts'];

	let isMenuOpen = $state(false);

	const toggleMenu = () => {
		isMenuOpen = !isMenuOpen;
	};

	const closeMenu = () => {
		isMenuOpen = false;
	};
</script>

<header
	class="fixed top-0 right-0 left-0 z-50 border-b border-primary/10 bg-white/90 shadow-[0_4px_24px_rgba(50,30,60,0.05)] backdrop-blur-xl transition-all duration-300"
>
	<nav class="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 lg:px-8">
		<a href="#hero" class="flex-shrink-0" onclick={closeMenu}>
			<img src={logoHeader} alt="IN Balance" class="h-auto w-40 object-contain lg:w-44" />
		</a>

		<ul class="hidden items-center gap-8 lg:flex">
			{#each navTargets as href, i (href)}
				<li>
					<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
					<a {href} class="desktop-link">
						{copy[language].nav[i]}
					</a>
				</li>
			{/each}
		</ul>

		<div class="hidden lg:block"><LanguageSwitcher current={language} /></div>

		<a
			href="#contacts"
			class="hidden rounded-full bg-primary-dark px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary lg:inline-block"
		>
			{copy[language].book}
		</a>

		<button
			type="button"
			class="flex h-10 w-10 items-center justify-center rounded-lg text-gray-dark transition-colors duration-200 hover:bg-light lg:hidden"
			onclick={toggleMenu}
			aria-label={copy[language].menu}
		>
			{#if isMenuOpen}
				<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M6 18L18 6M6 6l12 12"
					/>
				</svg>
			{:else}
				<svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M4 6h16M4 12h16M4 18h16"
					/>
				</svg>
			{/if}
		</button>
	</nav>

	{#if isMenuOpen}
		<div class="border-t border-gray-light/20 bg-white/95 backdrop-blur-sm lg:hidden">
			<ul class="flex flex-col px-4 py-4">
				<li class="mb-3"><LanguageSwitcher current={language} /></li>
				{#each navTargets as href, i (href)}
					<li>
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
						<a {href} class="mobile-link" onclick={closeMenu}>
							{copy[language].nav[i]}
						</a>
					</li>
				{/each}
				<li class="mt-4">
					<a
						href="#contacts"
						class="block rounded-full bg-primary py-3 text-center font-medium text-white transition-all duration-200 hover:bg-primary-dark"
						onclick={closeMenu}
					>
						{copy[language].book}
					</a>
				</li>
			</ul>
		</div>
	{/if}
</header>

<style>
	.desktop-link {
		display: block;
		border-radius: 999px;
		padding: 0.5rem 1rem;
		color: var(--color-gray-dark);
		font-size: 0.875rem;
		font-weight: 500;
		transition:
			background 0.2s,
			color 0.2s;
	}
	.desktop-link:hover {
		background: var(--color-light);
		color: var(--color-primary-dark);
	}
	.mobile-link {
		display: block;
		padding-block: 0.75rem;
		color: var(--color-gray-dark);
		font-weight: 500;
		transition: color 0.2s;
	}
	.mobile-link:hover {
		color: var(--color-primary);
	}
</style>
