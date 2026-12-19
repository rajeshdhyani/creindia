<script lang="ts">
	interface Props {
		errors: Record<string, string>;
		heading?: string;
		fieldLabels?: Record<string, string>;
		idPrefix?: string;
		summaryEl?: HTMLElement | null;
	}

	let {
		errors,
		heading = 'Please review the highlighted fields before submitting.',
		fieldLabels = {},
		idPrefix = '',
		summaryEl = $bindable(null)
	}: Props = $props();

	const errorEntries = $derived(Object.entries(errors).filter(([, message]) => Boolean(message)));
</script>

{#if errorEntries.length > 0}
	<div
		bind:this={summaryEl}
		role="alert"
		tabindex="-1"
		class="rounded-[var(--cre-radius-md)] border border-[var(--cre-error-200)] bg-[var(--cre-error-50)] p-4 text-[var(--cre-error-800)]"
	>
		<div class="flex items-start gap-2.5">
			<svg
				class="mt-0.5 h-5 w-5 shrink-0"
				viewBox="0 0 20 20"
				fill="currentColor"
				aria-hidden="true"
			>
				<path
					fill-rule="evenodd"
					d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 5Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
					clip-rule="evenodd"
				/>
			</svg>
			<div class="min-w-0 flex-1">
				<h2 class="text-sm font-bold text-[var(--cre-error-800)]">
					{heading}
				</h2>
				<ul class="mt-2 list-disc space-y-1 pl-5 text-sm">
					{#each errorEntries as [key, message] (key)}
						<li>
							<a
								href="#{idPrefix}{key}"
								class="inline-block py-0.5 font-medium text-[var(--cre-error-800)] underline underline-offset-2 hover:opacity-85"
							>
								{#if fieldLabels[key]}
									<span class="font-semibold">{fieldLabels[key]}:</span>
								{/if}
								{message}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
{/if}
