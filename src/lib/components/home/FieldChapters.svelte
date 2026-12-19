<script lang="ts">
	import { Badge, Section } from '$lib/components/ui';
	import { CORE_FIELD_SITES, type FieldSite } from '$lib/data';

	interface Props {
		sites?: readonly FieldSite[];
	}

	let { sites = CORE_FIELD_SITES }: Props = $props();

	let activeIndex = $state(0);
	let reducedMotion = $state(false);
	let desktopChaptersEl = $state<HTMLDivElement | undefined>(undefined);

	const activeSite = $derived(sites[activeIndex] ?? sites[0]);
	const activeStatusMeta = $derived(activeSite ? getStatusBadge(activeSite.status) : null);

	function formatChapterNumber(index: number): string {
		return String(index + 1).padStart(2, '0');
	}

	function getStatusBadge(status: FieldSite['status']): {
		label: string;
		variant: 'success' | 'info' | 'teal';
	} {
		if (status === 'active') {
			return { label: 'Active site', variant: 'success' };
		}
		if (status === 'expansion') {
			return { label: 'Expansion site', variant: 'teal' };
		}
		return { label: 'Completed study', variant: 'info' };
	}

	$effect(() => {
		if (typeof window === 'undefined') return;

		let mediaQuery: MediaQueryList | null = null;
		const syncReducedMotion = () => {
			reducedMotion = Boolean(mediaQuery?.matches);
		};

		if (typeof window.matchMedia === 'function') {
			mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
			syncReducedMotion();
			mediaQuery.addEventListener?.('change', syncReducedMotion);
		}

		return () => {
			mediaQuery?.removeEventListener?.('change', syncReducedMotion);
		};
	});

	$effect(() => {
		if (reducedMotion || !desktopChaptersEl || typeof IntersectionObserver === 'undefined') {
			return;
		}

		const nodes = Array.from(desktopChaptersEl.querySelectorAll<HTMLElement>('[data-chapter-index]'));
		if (nodes.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio);

				if (visible.length === 0) return;
				const idxAttr = visible[0].target.getAttribute('data-chapter-index');
				const parsed = idxAttr === null ? NaN : Number.parseInt(idxAttr, 10);
				if (!Number.isNaN(parsed) && parsed >= 0 && parsed < sites.length) {
					activeIndex = parsed;
				}
			},
			{
				rootMargin: '-30% 0px -45% 0px',
				threshold: [0.1, 0.35, 0.6]
			}
		);

		for (const node of nodes) {
			observer.observe(node);
		}

		return () => {
			observer.disconnect();
		};
	});
</script>

<Section ground="canvas" id="field-sites" ariaLabelledby="field-chapters-heading">
	<div class="max-w-3xl">
		<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
			Where We Work
		</p>
		<h2
			id="field-chapters-heading"
			class="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-[var(--cre-text-primary)] md:text-4xl"
		>
			Five field sites. One shared evidence base.
		</h2>
		<p class="mt-4 max-w-[65ch] text-base leading-[1.6] text-[var(--cre-text-secondary)] md:text-lg">
			Our field studies span urban wards, tea estates, and rural villages across Assam, Haryana, and
			Maharashtra — alongside expanding digital surveillance in Shillong, Meghalaya.
		</p>
	</div>

	{#if sites.length > 0 && activeSite}
		{#if !reducedMotion}
			<div
				bind:this={desktopChaptersEl}
				data-testid="field-chapters-desktop"
				class="mt-12 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-12"
			>
				<div class="space-y-4 lg:col-span-5">
					{#each sites as site, i (site.slug)}
						{@const isActive = activeIndex === i}
						<article
							data-chapter-index={i}
							class={[
								'border-l-4 py-4 pl-6 pr-2 transition-colors',
								isActive
									? 'border-[var(--cre-saffron-500)] bg-[var(--cre-bg-subtle)]'
									: 'border-[var(--cre-border-subtle)] bg-transparent'
							].join(' ')}
						>
							<button
								type="button"
								onclick={() => (activeIndex = i)}
								aria-current={isActive ? 'step' : undefined}
								class="flex min-h-[var(--cre-touch-min)] w-full cursor-pointer items-start gap-4 rounded-[var(--cre-radius-sm)] text-left"
							>
								<span
									class={[
										'mt-0.5 shrink-0 text-sm font-bold tabular-nums',
										isActive ? 'text-[var(--cre-text-brand)]' : 'text-[var(--cre-text-muted)]'
									].join(' ')}
								>
									{formatChapterNumber(i)}
								</span>
								<span class="min-w-0 flex-1">
									<span
										class="block text-xs font-bold uppercase tracking-[0.06em] text-[var(--cre-text-muted)]"
									>
										{site.state}
									</span>
									<span
										class={[
											'mt-0.5 block text-xl font-bold leading-snug',
											isActive ? 'text-[var(--cre-text-brand)]' : 'text-[var(--cre-text-primary)]'
										].join(' ')}
									>
										{site.name}
									</span>
								</span>
							</button>

							<div class="mt-2 pl-9">
								<p class="text-sm font-semibold text-[var(--cre-text-brand)]">
									{site.headlineStat}
								</p>
								<p class="mt-2 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
									{site.summary}
								</p>
								<a
									href={`/work/${site.slug}`}
									class="cre-link mt-3 inline-flex min-h-[var(--cre-touch-min)] items-center text-sm font-semibold text-[var(--cre-text-link)]"
								>
									{site.ctaLabel}
									<span aria-hidden="true" class="ml-1">→</span>
								</a>
							</div>
						</article>
					{/each}
				</div>

				<div class="lg:sticky lg:top-24 lg:col-span-7">
					<div
						class="overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-muted)]"
					>
						<div class="relative aspect-[16/10] w-full overflow-hidden bg-[var(--cre-bg-muted)]">
							{#each sites as site, i (site.slug)}
								{@const isActive = activeIndex === i}
								<img
									src={site.heroImageUrl}
									alt={isActive ? site.heroImageAlt : ''}
									aria-hidden={isActive ? undefined : 'true'}
									loading="lazy"
									class={[
										'absolute inset-0 h-full w-full object-cover transition-opacity duration-300',
										isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
									].join(' ')}
								/>
							{/each}
						</div>

						<div
							class="flex flex-wrap items-start justify-between gap-4 border-t border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] px-5 py-4"
						>
							<div class="min-w-0 flex-1">
								<div class="flex flex-wrap items-center gap-2">
									<span
										class="text-xs font-bold uppercase tracking-[0.06em] text-[var(--cre-text-muted)]"
									>
										{activeSite.state}
									</span>
									{#if activeStatusMeta}
										<Badge variant={activeStatusMeta.variant}>{activeStatusMeta.label}</Badge>
									{/if}
								</div>
								<h3 class="mt-1.5 text-xl font-bold leading-snug text-[var(--cre-text-primary)]">
									{activeSite.name}
								</h3>
								<p class="mt-1 text-sm font-medium text-[var(--cre-text-secondary)]">
									{activeSite.headlineStat}
								</p>
							</div>
							<p class="shrink-0 text-sm font-bold tabular-nums text-[var(--cre-text-muted)]">
								{formatChapterNumber(activeIndex)} / {formatChapterNumber(sites.length - 1)}
							</p>
						</div>
					</div>
				</div>
			</div>
		{/if}

		<div
			data-testid="field-chapters-mobile"
			class={reducedMotion
				? 'mt-12 grid grid-cols-1 gap-8 md:grid-cols-2'
				: 'mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:hidden'}
		>
			{#each sites as site, i (site.slug)}
				{@const statusMeta = getStatusBadge(site.status)}
				<article
					class="flex h-full flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
				>
					<div class="aspect-[16/10] w-full overflow-hidden bg-[var(--cre-bg-muted)]">
						<img
							src={site.heroImageUrl}
							alt={site.heroImageAlt}
							loading="lazy"
							class="h-full w-full object-cover"
						/>
					</div>
					<div class="flex flex-1 flex-col p-5">
						<div class="flex flex-wrap items-center justify-between gap-2">
							<div class="flex flex-wrap items-center gap-2">
								<Badge variant={statusMeta.variant}>{site.state}</Badge>
								<span class="text-xs font-bold tabular-nums text-[var(--cre-text-muted)]">
									{formatChapterNumber(i)}
								</span>
							</div>
						</div>
						<h3 class="mt-3 text-xl font-bold leading-snug text-[var(--cre-text-primary)]">
							{site.name}
						</h3>
						<p class="mt-1 text-sm font-semibold text-[var(--cre-text-brand)]">
							{site.headlineStat}
						</p>
						<p class="mt-2.5 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
							{site.summary}
						</p>
						<div class="mt-auto pt-4">
							<a
								href={`/work/${site.slug}`}
								class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-sm font-semibold text-[var(--cre-text-link)]"
							>
								{site.ctaLabel}
								<span aria-hidden="true" class="ml-1">→</span>
							</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	{/if}

	<div
		class="mt-10 flex flex-col gap-3 border-t border-[var(--cre-border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between"
	>
		<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)]">
			<strong class="font-semibold text-[var(--cre-text-primary)]">Expansion site:</strong>
			Shillong, Meghalaya — fourth digital survey location backed by a ₹1,00,000 state rabies elimination
			partnership.
		</p>
		<a
			href="/work/meghalaya"
			class="cre-link inline-flex min-h-[var(--cre-touch-min)] shrink-0 items-center text-sm font-semibold text-[var(--cre-text-link)]"
		>
			Explore Meghalaya partnership
			<span aria-hidden="true" class="ml-1">→</span>
		</a>
	</div>
</Section>
