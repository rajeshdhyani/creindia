<script lang="ts">
	import type { Snippet } from 'svelte';

	type SectionGround = 'canvas' | 'mist' | 'sand' | 'navy';

	interface Props {
		ground?: SectionGround;
		id?: string;
		ariaLabelledby?: string;
		ariaLabel?: string;
		padded?: boolean;
		class?: string;
		containerClass?: string;
		children: Snippet;
	}

	let {
		ground = 'canvas',
		id,
		ariaLabelledby,
		ariaLabel,
		padded = true,
		class: className = '',
		containerClass = '',
		children
	}: Props = $props();

	const groundClasses: Record<SectionGround, string> = {
		canvas: 'surface-canvas',
		mist: 'surface-mist',
		sand: 'surface-sand',
		navy: 'surface-navy'
	};

	const sectionClasses = $derived(
		[groundClasses[ground], padded ? 'py-16 md:py-20' : '', className].filter(Boolean).join(' ')
	);

	const innerClasses = $derived(['cre-container', containerClass].filter(Boolean).join(' '));
</script>

<section {id} aria-labelledby={ariaLabelledby} aria-label={ariaLabel} class={sectionClasses}>
	<div class={innerClasses}>
		{@render children()}
	</div>
</section>
