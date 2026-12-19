<script lang="ts">
	import { Button } from '$lib/components/ui';

	interface DetailItem {
		label: string;
		value: string;
	}

	interface Props {
		title: string;
		message: string;
		referenceId?: string;
		details?: DetailItem[];
		note?: string;
		actionLabel?: string;
		actionHref?: string;
		resetLabel?: string;
		onReset?: () => void;
		containerEl?: HTMLElement | null;
	}

	let {
		title,
		message,
		referenceId,
		details = [],
		note,
		actionLabel,
		actionHref,
		resetLabel = 'Submit another response',
		onReset,
		containerEl = $bindable(null)
	}: Props = $props();
</script>

<div
	bind:this={containerEl}
	role="status"
	aria-live="polite"
	tabindex="-1"
	class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-success-200)] bg-[var(--cre-success-50)] p-6 text-[var(--cre-ink-900)]"
>
	<div class="flex items-start gap-3">
		<svg
			class="mt-0.5 h-6 w-6 shrink-0 text-[var(--cre-success-800)]"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="10" />
			<path d="m9 12 2 2 4-4" />
		</svg>
		<div class="min-w-0 flex-1 space-y-4">
			<div class="space-y-1.5">
				<h3 class="text-xl font-bold leading-snug text-[var(--cre-success-800)]">{title}</h3>
				<p class="text-base leading-relaxed text-[var(--cre-ink-900)]">{message}</p>
			</div>

			{#if referenceId}
				<div class="flex flex-wrap items-center gap-2">
					<span class="text-xs font-semibold tracking-wide text-[var(--cre-slate-700)] uppercase">
						Reference ID
					</span>
					<code
						class="select-all rounded-[var(--cre-radius-sm)] border border-[var(--cre-success-200)] bg-white px-3 py-1 font-mono text-sm font-bold text-[var(--cre-navy-900)]"
					>
						{referenceId}
					</code>
				</div>
			{/if}

			{#if details.length > 0}
				<dl class="grid gap-3 border-t border-[var(--cre-success-200)] pt-4 sm:grid-cols-2">
					{#each details as item (item.label)}
						<div>
							<dt class="text-xs font-semibold text-[var(--cre-slate-700)]">{item.label}</dt>
							<dd class="mt-0.5 text-sm font-semibold text-[var(--cre-ink-900)] break-words">
								{item.value}
							</dd>
						</div>
					{/each}
				</dl>
			{/if}

			{#if note}
				<p class="text-sm leading-relaxed text-[var(--cre-slate-700)]">{note}</p>
			{/if}

			{#if (actionLabel && actionHref) || onReset}
				<div class="flex flex-wrap gap-3 pt-1">
					{#if actionLabel && actionHref}
						<Button href={actionHref} variant="primary" size="sm">{actionLabel}</Button>
					{/if}
					{#if onReset}
						<button
							type="button"
							onclick={onReset}
							class="cre-btn inline-flex min-h-[var(--cre-touch-min)] cursor-pointer items-center justify-center gap-2 rounded-[var(--cre-radius-md)] border-[1.5px] border-[var(--cre-navy-900)] bg-white px-4 py-2 text-sm font-bold text-[var(--cre-navy-900)] hover:bg-[var(--cre-navy-50)]"
						>
							{resetLabel}
						</button>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</div>
