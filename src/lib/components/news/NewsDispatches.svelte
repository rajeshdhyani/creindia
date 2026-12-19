<script lang="ts">
	import { Badge, Button, Modal } from '$lib/components/ui';
	import type { BlogPost, NewsCategory, NewsEvent } from '$lib/data/news';
	import type { BrijeshSolankiArticle } from './brijesh-solanki-article';

	type FilterId = 'all' | 'conferences' | 'workshops' | 'partnerships' | 'dispatches';

	interface FilterDefinition {
		readonly id: FilterId;
		readonly label: string;
	}

	interface Props {
		items: readonly NewsEvent[];
		fieldEssays: readonly BlogPost[];
		featuredArticle: BrijeshSolankiArticle;
		articleOpen?: boolean;
	}

	let {
		items,
		fieldEssays,
		featuredArticle,
		articleOpen = $bindable(false)
	}: Props = $props();

	const CONFERENCE_CATEGORIES: ReadonlySet<NewsCategory> = new Set([
		'conference',
		'webinar',
		'policy'
	]);
	const WORKSHOP_CATEGORIES: ReadonlySet<NewsCategory> = new Set(['training', 'outreach']);
	const PARTNERSHIP_CATEGORIES: ReadonlySet<NewsCategory> = new Set([
		'partnership',
		'media',
		'consortium'
	]);

	const FILTER_TABS: readonly FilterDefinition[] = [
		{ id: 'all', label: 'All' },
		{ id: 'conferences', label: 'Conferences' },
		{ id: 'workshops', label: 'Workshops & Training' },
		{ id: 'partnerships', label: 'Partnerships & Media' },
		{ id: 'dispatches', label: 'Field Dispatches' }
	];

	let activeTab = $state<FilterId>('all');
	let searchQuery = $state('');
	let tabRefs = $state<Array<HTMLButtonElement | undefined>>([]);

	const sortedEvents = $derived([...items].sort((a, b) => b.isoDate.localeCompare(a.isoDate)));

	const newsletterEssays = $derived(
		fieldEssays.filter((post) => post.slug !== featuredArticle.slug)
	);

	function eventMatchesFilter(event: NewsEvent, filter: FilterId): boolean {
		if (filter === 'all') return true;
		if (filter === 'conferences') return CONFERENCE_CATEGORIES.has(event.category);
		if (filter === 'workshops') return WORKSHOP_CATEGORIES.has(event.category);
		if (filter === 'partnerships') return PARTNERSHIP_CATEGORIES.has(event.category);
		return false;
	}

	function normalizedQuery(): string {
		return searchQuery.trim().toLowerCase();
	}

	function matchesSearch(fields: ReadonlyArray<string | undefined>, query: string): boolean {
		if (!query) return true;
		return fields.some((field) => field?.toLowerCase().includes(query));
	}

	const filteredEvents = $derived.by(() => {
		const query = normalizedQuery();
		return sortedEvents.filter(
			(event) =>
				eventMatchesFilter(event, activeTab) &&
				matchesSearch(
					[event.headline, event.summary, event.dateDisplay, event.location, event.categoryLabel],
					query
				)
		);
	});

	const showFeaturedArticle = $derived.by(() => {
		if (activeTab !== 'all' && activeTab !== 'dispatches') return false;
		const query = normalizedQuery();
		return matchesSearch(
			[
				featuredArticle.title,
				featuredArticle.summary,
				featuredArticle.author,
				featuredArticle.authorRole,
				featuredArticle.dateDisplay,
				featuredArticle.publicHealthTakeaway
			],
			query
		);
	});

	const filteredEssays = $derived.by(() => {
		if (activeTab !== 'all' && activeTab !== 'dispatches') return [];
		const query = normalizedQuery();
		return newsletterEssays.filter((essay) =>
			matchesSearch(
				[essay.title, essay.summary, essay.author, essay.authorRole, essay.dateDisplay],
				query
			)
		);
	});

	const totalArchiveCount = $derived(items.length + 1 + newsletterEssays.length);
	const totalVisibleCount = $derived(
		filteredEvents.length + (showFeaturedArticle ? 1 : 0) + filteredEssays.length
	);

	function tabCount(id: FilterId): number {
		if (id === 'all') return totalArchiveCount;
		if (id === 'dispatches') return 1 + newsletterEssays.length;
		return items.filter((event) => eventMatchesFilter(event, id)).length;
	}

	function badgeVariantForEvent(
		category: NewsCategory
	): 'info' | 'teal' | 'success' | 'warning' | 'neutral' {
		if (category === 'conference' || category === 'webinar') return 'info';
		if (category === 'policy' || category === 'partnership' || category === 'consortium') {
			return 'teal';
		}
		if (category === 'training' || category === 'outreach') return 'success';
		if (category === 'media') return 'warning';
		return 'neutral';
	}

	function accentBandClasses(category: NewsCategory): string {
		if (category === 'media') {
			return 'bg-[var(--cre-saffron-50)] border-[var(--cre-saffron-200)] text-[var(--cre-ink-900)]';
		}
		if (category === 'training' || category === 'outreach') {
			return 'bg-[var(--cre-green-50)] border-[var(--cre-green-200)] text-[var(--cre-green-900)]';
		}
		if (category === 'consortium' || category === 'partnership' || category === 'policy') {
			return 'bg-[var(--cre-teal-50)] border-[var(--cre-teal-200)] text-[var(--cre-teal-900)]';
		}
		return 'bg-[var(--cre-navy-50)] border-[var(--cre-navy-200)] text-[var(--cre-navy-900)]';
	}

	function eventDocumentCta(event: NewsEvent): string {
		if (event.category === 'media') return 'Read press PDF';
		return 'Download report PDF';
	}

	function handleTabKeydown(event: KeyboardEvent, index: number) {
		let nextIndex = -1;
		if (event.key === 'ArrowRight') {
			nextIndex = (index + 1) % FILTER_TABS.length;
		} else if (event.key === 'ArrowLeft') {
			nextIndex = (index - 1 + FILTER_TABS.length) % FILTER_TABS.length;
		} else if (event.key === 'Home') {
			nextIndex = 0;
		} else if (event.key === 'End') {
			nextIndex = FILTER_TABS.length - 1;
		}

		if (nextIndex >= 0) {
			event.preventDefault();
			activeTab = FILTER_TABS[nextIndex].id;
			tabRefs[nextIndex]?.focus();
		}
	}

	function resetFilters() {
		activeTab = 'all';
		searchQuery = '';
	}
</script>

<div class="space-y-8">
	<div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
		<div class="space-y-2">
			<p class="text-sm font-bold tracking-[0.08em] text-[var(--cre-text-brand)] uppercase">
				Archive
			</p>
			<h2
				id="archive-heading"
				class="text-3xl leading-[1.15] font-bold tracking-tight text-[var(--cre-text-primary)] md:text-4xl"
			>
				Chronological timeline &amp; dispatches
			</h2>
		</div>

		<div class="w-full max-w-md">
			<label for="news-search-input" class="block text-sm font-semibold text-[var(--cre-text-primary)]">
				Search timeline and essays
			</label>
			<div class="relative mt-1.5">
				<input
					id="news-search-input"
					type="search"
					bind:value={searchQuery}
					placeholder="Search conferences, locations, dates, or authors"
					class="min-h-[var(--cre-touch-min)] w-full rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] px-4 py-2.5 text-base text-[var(--cre-text-primary)] placeholder:text-[var(--cre-text-muted)]"
				/>
			</div>
		</div>
	</div>

	<div class="flex flex-col gap-4 border-b border-[var(--cre-border-subtle)] pb-5 md:flex-row md:items-center md:justify-between">
		<div
			role="tablist"
			aria-label="Filter news and field dispatches"
			class="flex flex-wrap gap-2"
		>
			{#each FILTER_TABS as tab, i (tab.id)}
				{@const selected = activeTab === tab.id}
				<button
					bind:this={tabRefs[i]}
					id={`news-tab-${tab.id}`}
					type="button"
					role="tab"
					aria-selected={selected}
					aria-controls="news-results-panel"
					tabindex={selected ? 0 : -1}
					onclick={() => (activeTab = tab.id)}
					onkeydown={(e) => handleTabKeydown(e, i)}
					class="cre-btn inline-flex min-h-[var(--cre-touch-min)] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold {selected
						? 'border-[var(--cre-navy-900)] bg-[var(--cre-navy-900)] text-white'
						: 'border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] text-[var(--cre-text-primary)] hover:border-[var(--cre-border-strong)] hover:bg-[var(--cre-navy-50)]'}"
				>
					<span>{tab.label}</span>
					<span
						class="inline-flex min-w-6 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums {selected
							? 'bg-white/20 text-white'
							: 'bg-[var(--cre-bg-muted)] text-[var(--cre-text-secondary)]'}"
					>
						{tabCount(tab.id)}
					</span>
				</button>
			{/each}
		</div>

		<p aria-live="polite" class="text-sm font-medium text-[var(--cre-text-secondary)] tabular-nums">
			{#if totalVisibleCount === 0}
				No matching entries found
			{:else}
				Showing {totalVisibleCount} of {totalArchiveCount} entries
			{/if}
		</p>
	</div>

	<div
		id="news-results-panel"
		role="tabpanel"
		aria-labelledby={`news-tab-${activeTab}`}
		class="space-y-12"
	>
		{#if totalVisibleCount === 0}
			<div
				class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-8 text-center"
			>
				<h3 class="text-xl font-bold text-[var(--cre-text-primary)]">
					No updates match your current filter
				</h3>
				<p class="mx-auto mt-2 max-w-lg text-base text-[var(--cre-text-secondary)]">
					Try a shorter search term such as “Udalguri”, “Tokyo”, “The Hindu”, or “Mohanty”, or reset
					the archive filters to browse all verified milestones.
				</p>
				<div class="mt-6">
					<Button variant="secondary" onclick={resetFilters}>Reset news filters</Button>
				</div>
			</div>
		{:else}
			{#if filteredEvents.length > 0}
				<section aria-labelledby="events-timeline-heading" class="space-y-6">
					<div class="flex flex-wrap items-baseline justify-between gap-2">
						<h3
							id="events-timeline-heading"
							class="text-2xl font-bold tracking-tight text-[var(--cre-text-primary)]"
						>
							Events, Conferences &amp; Media
						</h3>
						<span class="text-sm text-[var(--cre-text-secondary)] tabular-nums">
							{filteredEvents.length}
							{filteredEvents.length === 1 ? 'milestone' : 'milestones'} · Reverse chronological
						</span>
					</div>

					<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{#each filteredEvents as event (event.id)}
							<article
								id={event.id}
								class="cre-card-link flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
							>
								{#if event.imageUrl}
									<div class="cre-zoom-frame aspect-[16/10] w-full bg-[var(--cre-bg-muted)]">
										<img
											src={event.imageUrl}
											alt={event.imageAlt ?? event.headline}
											loading="lazy"
											decoding="async"
											class="h-full w-full object-cover object-top"
										/>
									</div>
								{:else}
									<div
										class="flex aspect-[16/10] w-full flex-col justify-between border-b p-5 {accentBandClasses(
											event.category
										)}"
									>
										<p class="text-xs font-bold tracking-[0.08em] uppercase opacity-80">
											{event.categoryLabel}
										</p>
										<div>
											<p class="font-mono text-2xl leading-tight font-bold tabular-nums">
												{event.dateDisplay}
											</p>
											{#if event.location}
												<p class="mt-1.5 text-sm font-medium opacity-85">{event.location}</p>
											{/if}
										</div>
									</div>
								{/if}

								<div class="flex flex-1 flex-col p-6">
									<div class="flex flex-wrap items-center justify-between gap-2">
										<Badge variant={badgeVariantForEvent(event.category)}>
											{event.categoryLabel}
										</Badge>
										<time
											datetime={event.isoDate}
											class="text-xs font-semibold text-[var(--cre-text-secondary)] tabular-nums"
										>
											{event.dateDisplay}
										</time>
									</div>

									<h4 class="mt-3 text-lg leading-snug font-bold text-[var(--cre-text-primary)]">
										{event.headline}
									</h4>

									<p class="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
										{event.summary}
									</p>

									{#if event.location}
										<p class="mt-4 text-xs font-semibold text-[var(--cre-text-muted)]">
											{event.location}
										</p>
									{/if}

									{#if event.documentUrl || event.externalUrl}
										<div class="mt-5 flex flex-wrap gap-3 border-t border-[var(--cre-border-subtle)] pt-4">
											{#if event.documentUrl}
												<Button
													href={event.documentUrl}
													variant="secondary"
													size="sm"
													target="_blank"
													rel="noopener noreferrer"
												>
													{eventDocumentCta(event)}
												</Button>
											{/if}
											{#if event.externalUrl}
												<Button
													href={event.externalUrl}
													variant="ghost"
													size="sm"
													target="_blank"
													rel="noopener noreferrer"
												>
													Open external link
												</Button>
											{/if}
										</div>
									{/if}
								</div>
							</article>
						{/each}
					</div>
				</section>
			{/if}

			{#if showFeaturedArticle || filteredEssays.length > 0}
				<section aria-labelledby="field-dispatches-heading" class="space-y-6">
					<div class="flex flex-wrap items-baseline justify-between gap-2">
						<h3
							id="field-dispatches-heading"
							class="text-2xl font-bold tracking-tight text-[var(--cre-text-primary)]"
						>
							Field Dispatches &amp; Essays
						</h3>
						<span class="text-sm text-[var(--cre-text-secondary)] tabular-nums">
							{(showFeaturedArticle ? 1 : 0) + filteredEssays.length}
							{(showFeaturedArticle ? 1 : 0) + filteredEssays.length === 1 ? 'essay' : 'essays'}
						</span>
					</div>

					<div class="grid gap-6 md:grid-cols-2">
						{#if showFeaturedArticle}
							<article
								id={featuredArticle.slug}
								class="cre-card-link flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
							>
								<div class="cre-zoom-frame aspect-[16/10] w-full bg-[var(--cre-bg-muted)]">
									<img
										src={featuredArticle.imageUrl}
										alt={featuredArticle.imageAlt}
										loading="lazy"
										decoding="async"
										class="h-full w-full object-cover object-top"
									/>
								</div>

								<div class="flex flex-1 flex-col p-6">
									<div class="flex flex-wrap items-center justify-between gap-2">
										<Badge variant="warning">Editorial Essay</Badge>
										<span class="text-xs font-semibold text-[var(--cre-text-secondary)]">
											{featuredArticle.readingTime}
										</span>
									</div>

									<h4 class="mt-3 text-xl leading-snug font-bold text-[var(--cre-text-primary)]">
										{featuredArticle.title}
									</h4>

									<p class="mt-1.5 text-sm font-semibold text-[var(--cre-text-brand)]">
										{featuredArticle.author}
									</p>

									<p class="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
										{featuredArticle.summary}
									</p>

									<div class="mt-5 border-t border-[var(--cre-border-subtle)] pt-4">
										<Button variant="primary" size="sm" onclick={() => (articleOpen = true)}>
											Read dispatch
										</Button>
									</div>
								</div>
							</article>
						{/if}

						{#each filteredEssays as essay (essay.slug)}
							<article
								id={essay.slug}
								class="cre-card-link flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
							>
								{#if essay.imageUrl}
									<div class="cre-zoom-frame aspect-[16/10] w-full bg-[var(--cre-bg-muted)]">
										<img
											src={essay.imageUrl}
											alt={essay.imageAlt ?? essay.title}
											loading="lazy"
											decoding="async"
											class="h-full w-full object-cover object-top"
										/>
									</div>
								{/if}

								<div class="flex flex-1 flex-col p-6">
									<div class="flex flex-wrap items-center justify-between gap-2">
										<Badge variant="teal">Newsletter Field Essay</Badge>
										<span class="text-xs font-semibold text-[var(--cre-text-secondary)]">
											{essay.dateDisplay}
										</span>
									</div>

									<h4 class="mt-3 text-xl leading-snug font-bold text-[var(--cre-text-primary)]">
										{essay.title}
									</h4>

									<p class="mt-1.5 text-sm font-semibold text-[var(--cre-text-brand)]">
										{essay.author} · {essay.authorRole}
									</p>

									<p class="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
										{essay.summary}
									</p>

									{#if essay.documentUrl}
										<div class="mt-5 border-t border-[var(--cre-border-subtle)] pt-4">
											<Button
												href={essay.documentUrl}
												variant="secondary"
												size="sm"
												target="_blank"
												rel="noopener noreferrer"
											>
												Download issue PDF
											</Button>
										</div>
									{/if}
								</div>
							</article>
						{/each}
					</div>
				</section>
			{/if}
		{/if}
	</div>
</div>

<Modal
	open={articleOpen}
	size="lg"
	title={featuredArticle.title}
	description={`${featuredArticle.author} · ${featuredArticle.authorRole} · ${featuredArticle.readingTime}`}
	onClose={() => (articleOpen = false)}
>
	<div class="max-h-[70vh] space-y-6 overflow-y-auto pr-2">
		<div class="cre-zoom-frame aspect-[16/10] w-full rounded-[var(--cre-radius-md)] bg-[var(--cre-bg-muted)]">
			<img
				src={featuredArticle.imageUrl}
				alt={featuredArticle.imageAlt}
				class="h-full w-full object-cover object-top"
			/>
		</div>

		<div
			class="rounded-[var(--cre-radius-md)] border-l-4 border-[var(--cre-saffron-500)] bg-[var(--cre-sand-50)] p-4 text-[var(--cre-ink-900)]"
		>
			<p class="text-xs font-bold tracking-[0.08em] text-[var(--cre-navy-900)] uppercase">
				Public-health takeaway
			</p>
			<p class="mt-1.5 text-sm leading-relaxed font-medium">
				{featuredArticle.publicHealthTakeaway}
			</p>
		</div>

		<div class="space-y-6">
			{#each featuredArticle.sections as section, idx (section.heading ?? `intro-${idx}`)}
				<div class="space-y-3">
					{#if section.heading}
						<h3 class="text-lg font-bold text-[var(--cre-text-brand)]">
							{section.heading}
						</h3>
					{/if}
					{#each section.paragraphs as paragraph, pIdx (`${idx}-${pIdx}`)}
						<p class="text-base leading-relaxed text-[var(--cre-text-primary)]">
							{paragraph}
						</p>
					{/each}
				</div>
			{/each}
		</div>

		<p class="border-t border-[var(--cre-border-subtle)] pt-4 text-right text-sm font-bold text-[var(--cre-text-brand)]">
			— {featuredArticle.closingLine}
		</p>

		<div class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cre-border-subtle)] pt-4">
			<Button variant="secondary" size="sm" onclick={() => (articleOpen = false)}>
				Close article
			</Button>
			<Button href="/donate" variant="accent" size="sm">Donate to the mission</Button>
		</div>
	</div>
</Modal>
