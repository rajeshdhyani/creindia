<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		label: string;
		required?: boolean;
		hint?: string;
		error?: string;
		class?: string;
		children: Snippet;
	}

	let {
		id,
		label,
		required = false,
		hint,
		error,
		class: className = '',
		children
	}: Props = $props();
</script>

<div class="space-y-1.5 {className}">
	<label for={id} class="block text-sm font-semibold text-[var(--cre-text-primary)]">
		{label}{#if required}
			<span class="cre-required-mark ml-0.5 text-[var(--cre-error-700)]" aria-hidden="true">*</span><span
				class="sr-only"
			>
				(required)</span
			>
		{/if}
	</label>

	{#if hint}
		<p id="{id}-hint" class="text-xs text-[var(--cre-text-secondary)]">
			{hint}
		</p>
	{/if}

	{@render children()}

	{#if error}
		<p
			id="{id}-error"
			role="alert"
			class="cre-field-error flex items-start gap-1.5 text-sm font-medium text-[var(--cre-error-700)]"
		>
			<svg
				class="mt-0.5 h-4 w-4 shrink-0"
				viewBox="0 0 20 20"
				fill="currentColor"
				aria-hidden="true"
			>
				<path
					fill-rule="evenodd"
					d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
					clip-rule="evenodd"
				/>
			</svg>
			<span>{error}</span>
		</p>
	{/if}
</div>

<style>
	:global([data-theme='dark']) .cre-required-mark,
	:global([data-theme='dark']) .cre-field-error {
		color: #fca5a5;
	}
</style>
