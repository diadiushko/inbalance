<script lang="ts">
	import { languagePages, type SiteLanguage } from '$lib/seo';

	let { current }: { current: SiteLanguage } = $props();
</script>

<nav aria-label="Мова / Language" class="flex items-center gap-1 text-xs font-semibold">
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	{#each languagePages as page (page.code)}
		<a
			href={page.url}
			data-sveltekit-reload
			hreflang={page.code}
			lang={page.code}
			aria-current={current === page.code ? 'page' : undefined}
			class="rounded-full px-2.5 py-2 transition-colors hover:bg-primary/10 hover:text-primary-dark"
			class:bg-primary-dark={current === page.code}
			class:text-white={current === page.code}
		>
			{page.label}
		</a>
	{/each}
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
</nav>
