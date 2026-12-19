<script lang="ts">
	import '../app.css';
	import { Footer, Header, SkipLink } from '$lib/components/layout';

	let { children } = $props();
</script>

<div class="flex min-h-screen flex-col">
	<SkipLink />
	<Header />
	<main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
		{@render children()}
	</main>
	<Footer />
</div>
