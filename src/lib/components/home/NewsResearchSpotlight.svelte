<script lang="ts" module>
	export interface SpotlightCard {
		id: string;
		typeLabel: string;
		badgeVariant: 'info' | 'teal' | 'warning';
		dateDisplay: string;
		title: string;
		summary: string;
		href: string;
		external: boolean;
		ctaLabel: string;
		imageUrl?: string;
		imageAlt?: string;
		monogramFallbackLabel?: string;
	}
</script>

<script lang="ts">
	import { Badge, Section } from '$lib/components/ui';
	import { NEWS_EVENTS, PRESS_FEATURES, PUBLICATION_COUNT, PUBLICATIONS } from '$lib/data';

	function buildDefaultItems(): SpotlightCard[] {
		const cards: SpotlightCard[] = [];

		const natureEvent = NEWS_EVENTS.find((event) => event.id === 'nature-2026');
		if (natureEvent) {
			cards.push({
				id: natureEvent.id,
				typeLabel: natureEvent.categoryLabel,
				badgeVariant: 'info',
				dateDisplay: natureEvent.dateDisplay,
				title: natureEvent.headline,
				summary: natureEvent.summary,
				href: `/news#${natureEvent.id}`,
				external: false,
				ctaLabel: 'Read conference update',
				imageUrl: natureEvent.imageUrl,
				imageAlt: natureEvent.imageAlt
			});
		}

		const featuredPub = PUBLICATIONS.find((pub) => pub.id === 'pub-51');
		if (featuredPub) {
			cards.push({
				id: featuredPub.id,
				typeLabel: 'Peer-Reviewed Research',
				badgeVariant: 'teal',
				dateDisplay: `${featuredPub.year} · One Health, Vol. 22`,
				title: featuredPub.title,
				summary: `Published in ${featuredPub.venue} by ${featuredPub.authors}.`,
				href: featuredPub.url,
				external: true,
				ctaLabel: 'Read journal article',
				monogramFallbackLabel: featuredPub.doi ? `DOI: ${featuredPub.doi}` : featuredPub.venue
			});
		}

		const hinduPress = PRESS_FEATURES[0];
		if (hinduPress) {
			cards.push({
				id: hinduPress.id,
				typeLabel: 'National Press',
				badgeVariant: 'warning',
				dateDisplay: hinduPress.dateDisplay,
				title: `${hinduPress.publication}: “${hinduPress.title}”`,
				summary: hinduPress.summary,
				href: hinduPress.pdfUrl,
				external: true,
				ctaLabel: 'Open press feature',
				monogramFallbackLabel: `${hinduPress.publication} · National Edition PDF`
			});
		}

		return cards;
	}

	interface Props {
		items?: readonly SpotlightCard[];
	}

	let { items = buildDefaultItems() }: Props = $props();
</script>

<Section ground="mist" id="news-spotlight" ariaLabelledby="spotlight-heading">
	<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
		<div class="max-w-2xl">
			<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
				News &amp; Research Spotlight
			</p>
			<h2
				id="spotlight-heading"
				class="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-[var(--cre-text-primary)] md:text-4xl"
			>
				Recent findings, conferences, and national coverage.
			</h2>
		</div>

		<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
			<a
				href="/news"
				class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-sm font-semibold text-[var(--cre-text-link)]"
			>
				Browse all news and events
				<span aria-hidden="true" class="ml-1">→</span>
			</a>
			<a
				href="/resources"
				class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-sm font-semibold text-[var(--cre-text-link)]"
			>
				Browse {PUBLICATION_COUNT} publications
				<span aria-hidden="true" class="ml-1">→</span>
			</a>
		</div>
	</div>

	<div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
		{#each items as item (item.id)}
			<a
				href={item.href}
				target={item.external ? '_blank' : undefined}
				rel={item.external ? 'noopener noreferrer' : undefined}
				class="cre-card-link group flex h-full flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] no-underline"
			>
				<div class="cre-zoom-frame aspect-[16/10] w-full bg-[var(--cre-bg-muted)]">
					{#if item.imageUrl}
						<img
							src={item.imageUrl}
							alt={item.imageAlt ?? item.title}
							loading="lazy"
							class="h-full w-full object-cover"
						/>
					{:else if item.badgeVariant === 'warning'}
						<div class="flex h-full w-full flex-col justify-between bg-[var(--cre-navy-950)] p-6 text-white">
							<div class="flex items-center justify-between gap-3">
								<span
									class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cre-saffron-300)]"
								>
									Press Feature
								</span>
								<img
									src="/brand/logos/creindia-logo-symbol-on-blue.svg"
									alt=""
									aria-hidden="true"
									width="32"
									height="32"
									class="h-8 w-8 shrink-0"
								/>
							</div>
							<div>
								<div class="h-[3px] w-10 bg-[var(--cre-saffron-500)]" aria-hidden="true"></div>
								<p class="mt-3 font-serif text-xl font-bold tracking-tight text-white">
									{item.monogramFallbackLabel ?? item.typeLabel}
								</p>
							</div>
						</div>
					{:else}
						<div class="flex h-full w-full flex-col justify-between bg-[var(--cre-navy-900)] p-6 text-white">
							<div class="flex items-center justify-between gap-3">
								<span
									class="text-xs font-bold uppercase tracking-[0.14em] text-[var(--cre-teal-200)]"
								>
									Peer-Reviewed Journal
								</span>
								<img
									src="/brand/logos/creindia-logo-symbol-on-blue.svg"
									alt=""
									aria-hidden="true"
									width="36"
									height="36"
									class="h-9 w-9 shrink-0"
								/>
							</div>
							<div>
								<div class="h-[3px] w-10 bg-[var(--cre-teal-500)]" aria-hidden="true"></div>
								<p class="mt-3 font-mono text-xs leading-relaxed text-[var(--cre-navy-100)]">
									{item.monogramFallbackLabel ?? item.typeLabel}
								</p>
							</div>
						</div>
					{/if}
				</div>

				<div class="flex flex-1 flex-col p-6">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<Badge variant={item.badgeVariant}>{item.typeLabel}</Badge>
						<span class="text-xs font-medium text-[var(--cre-text-muted)]">{item.dateDisplay}</span>
					</div>

					<h3 class="mt-4 text-lg font-bold leading-snug text-[var(--cre-text-primary)]">
						{item.title}
					</h3>

					<p class="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						{item.summary}
					</p>

					<span
						class="mt-auto inline-flex min-h-[var(--cre-touch-min)] items-center gap-1.5 pt-5 text-sm font-semibold text-[var(--cre-text-link)]"
					>
						<span>{item.ctaLabel}</span>
						{#if item.external}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="15"
								height="15"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2.2"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
								class="shrink-0"
							>
								<path d="M15 3h6v6" />
								<path d="M10 14 21 3" />
								<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
							</svg>
							<span class="sr-only"> (opens in a new tab)</span>
						{:else}
							<span aria-hidden="true">→</span>
						{/if}
					</span>
				</div>
			</a>
		{/each}
	</div>
</Section>
