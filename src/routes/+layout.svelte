<script lang="ts">
	import './layout.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico?v=2" sizes="any" />
	<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png?v=2" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
</svelte:head>
{@render children()}
