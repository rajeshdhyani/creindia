<script lang="ts">
	import type { Snippet } from 'svelte';

	type BadgeVariant = 'neutral' | 'success' | 'info' | 'warning' | 'error' | 'teal';

	interface Props {
		variant?: BadgeVariant;
		class?: string;
		icon?: Snippet;
		children: Snippet;
	}

	let { variant = 'neutral', class: className = '', icon, children }: Props = $props();

	const variantClasses: Record<BadgeVariant, string> = {
		neutral:
			'cre-badge--neutral bg-[var(--cre-bg-muted)] border-[var(--cre-border-subtle)] text-[var(--cre-text-secondary)]',
		success:
			'cre-badge--success bg-[var(--cre-success-50)] border-[var(--cre-success-200)] text-[var(--cre-success-800)]',
		info: 'cre-badge--info bg-[var(--cre-info-50)] border-[var(--cre-info-200)] text-[var(--cre-info-800)]',
		warning:
			'cre-badge--warning bg-[var(--cre-warning-50)] border-[var(--cre-warning-200)] text-[var(--cre-warning-800)]',
		error:
			'cre-badge--error bg-[var(--cre-error-50)] border-[var(--cre-error-200)] text-[var(--cre-error-800)]',
		teal: 'cre-badge--teal bg-[var(--cre-teal-50)] border-[var(--cre-teal-200)] text-[var(--cre-teal-800)]'
	};

	const classes = $derived(
		[
			'cre-badge inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold leading-none rounded-full border',
			variantClasses[variant],
			className
		]
			.filter(Boolean)
			.join(' ')
	);
</script>

<span class={classes}>
	{#if icon}
		<span class="inline-flex shrink-0 items-center" aria-hidden="true">
			{@render icon()}
		</span>
	{/if}
	{@render children()}
</span>
