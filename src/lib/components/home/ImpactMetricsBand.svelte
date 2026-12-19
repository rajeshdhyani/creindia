<script lang="ts">
	import { Section } from '$lib/components/ui';
	import { METRICS_LAST_UPDATED, PRIMARY_METRICS, type ImpactMetric } from '$lib/data';

	interface Props {
		metrics?: readonly ImpactMetric[];
		lastUpdated?: string;
	}

	let { metrics = PRIMARY_METRICS, lastUpdated = METRICS_LAST_UPDATED }: Props = $props();
</script>

<Section ground="navy" id="impact-metrics" ariaLabelledby="impact-metrics-heading">
	<div
		class="flex flex-col gap-5 border-b border-white/15 pb-8 md:flex-row md:items-end md:justify-between"
	>
		<div class="max-w-2xl">
			<p class="text-xs font-semibold tracking-[0.12em] text-[#9BC4EE] uppercase">
				Verified Field Evidence
			</p>
			<h2
				id="impact-metrics-heading"
				class="mt-3 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-white sm:text-4xl"
			>
				Real numbers. Real lives protected.
			</h2>
		</div>

		<a
			href="/impact"
			class="cre-link group inline-flex min-h-[var(--cre-touch-min)] shrink-0 items-center gap-2 self-start font-semibold text-white md:self-auto"
		>
			<span>Explore verified impact</span>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="18"
				height="18"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
				class="transition-transform duration-150 group-hover:translate-x-0.5"
			>
				<path d="M5 12h14" />
				<path d="m12 5 7 7-7 7" />
			</svg>
		</a>
	</div>

	<dl class="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
		{#each metrics as metric (metric.id)}
			<div class="flex h-full flex-col border-t-2 border-[var(--cre-saffron-500)]/80 pt-5">
				<dd class="order-1 flex flex-wrap items-baseline gap-x-2">
					<span
						class="text-4xl leading-none font-bold tracking-[-0.02em] text-white tabular-nums sm:text-[2.75rem]"
					>
						{metric.displayValue}
					</span>
					{#if metric.unitLabel}
						<span class="text-base font-semibold text-[#DBE9F8]">{metric.unitLabel}</span>
					{/if}
				</dd>
				<dt class="order-2 mt-3 text-base leading-snug font-semibold text-white">
					{metric.label}
				</dt>
				<dd class="order-3 mt-2 text-sm leading-relaxed text-[#DBE9F8]">
					{metric.context}
				</dd>
				<dd class="order-4 mt-auto pt-3 text-xs leading-relaxed text-[#B7D3F2]">
					{metric.sourceCitation} · {metric.asOf}
				</dd>
			</div>
		{/each}
	</dl>

	<p class="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-[#DBE9F8]">
		Figures verified from repository records and official Views &amp; Voices field newsletters
		(updated {lastUpdated}). Zero estimated placeholders.
	</p>
</Section>
