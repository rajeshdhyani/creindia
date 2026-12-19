<script lang="ts">
	import { Badge, Button } from '$lib/components/ui';
	import { PUBLICATION_TOPIC_LABELS, type Publication, type PublicationTopic } from '$lib/data/publications';

	interface Props {
		publications: readonly Publication[];
	}

	let { publications }: Props = $props();

	let searchQuery = $state('');
	let selectedYear = $state('all');
	let selectedTopic = $state<'all' | PublicationTopic>('all');

	const availableYears = $derived(
		Array.from(new Set(publications.map((pub) => pub.year))).sort((a, b) => b - a)
	);

	const availableTopics = $derived(
		Array.from(new Set(publications.map((pub) => pub.topic))).sort((a, b) =>
			PUBLICATION_TOPIC_LABELS[a].localeCompare(PUBLICATION_TOPIC_LABELS[b])
		)
	);

	const hasActiveFilters = $derived(
		searchQuery.trim() !== '' || selectedYear !== 'all' || selectedTopic !== 'all'
	);

	const filteredPublications = $derived.by(() => {
		const normalizedQuery = searchQuery.trim().toLowerCase();

		return publications.filter((pub) => {
			if (selectedYear !== 'all' && String(pub.year) !== selectedYear) {
				return false;
			}
			if (selectedTopic !== 'all' && pub.topic !== selectedTopic) {
				return false;
			}
			if (!normalizedQuery) {
				return true;
			}

			const searchable = [
				pub.title,
				pub.authors,
				pub.venue,
				String(pub.year),
				pub.doi ?? '',
				PUBLICATION_TOPIC_LABELS[pub.topic]
			]
				.join(' ')
				.toLowerCase();

			return searchable.includes(normalizedQuery);
		});
	});

	function resetFilters() {
		searchQuery = '';
		selectedYear = 'all';
		selectedTopic = 'all';
	}
</script>

<div class="space-y-6">
	<div
		class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-4 sm:p-5"
	>
		<div class="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
			<div class="md:col-span-6">
				<label
					for="pub-search"
					class="mb-1.5 block text-xs font-bold tracking-[0.06em] text-[var(--cre-text-secondary)] uppercase"
				>
					Search publications
				</label>
				<input
					id="pub-search"
					type="search"
					bind:value={searchQuery}
					placeholder="Title, author, journal, DOI, or year"
					class="min-h-[var(--cre-touch-min)] w-full rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] px-3.5 py-2 text-sm text-[var(--cre-text-primary)] placeholder:text-[var(--cre-text-muted)]"
				/>
			</div>

			<div class="md:col-span-2">
				<label
					for="pub-year"
					class="mb-1.5 block text-xs font-bold tracking-[0.06em] text-[var(--cre-text-secondary)] uppercase"
				>
					Year
				</label>
				<select
					id="pub-year"
					bind:value={selectedYear}
					class="min-h-[var(--cre-touch-min)] w-full rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] px-3 py-2 text-sm text-[var(--cre-text-primary)]"
				>
					<option value="all">All years</option>
					{#each availableYears as year (year)}
						<option value={String(year)}>{year}</option>
					{/each}
				</select>
			</div>

			<div class="md:col-span-4">
				<label
					for="pub-topic"
					class="mb-1.5 block text-xs font-bold tracking-[0.06em] text-[var(--cre-text-secondary)] uppercase"
				>
					Topic
				</label>
				<select
					id="pub-topic"
					bind:value={selectedTopic}
					class="min-h-[var(--cre-touch-min)] w-full rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] px-3 py-2 text-sm text-[var(--cre-text-primary)]"
				>
					<option value="all">All topics</option>
					{#each availableTopics as topic (topic)}
						<option value={topic}>{PUBLICATION_TOPIC_LABELS[topic]}</option>
					{/each}
				</select>
			</div>
		</div>

		<div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cre-border-subtle)] pt-3.5">
			<p class="text-sm font-medium text-[var(--cre-text-secondary)]" aria-live="polite">
				Showing <strong class="font-bold text-[var(--cre-text-brand)]">{filteredPublications.length}</strong>
				of <strong class="font-bold text-[var(--cre-text-brand)]">{publications.length}</strong>
				peer-reviewed publications
			</p>

			{#if hasActiveFilters}
				<Button variant="ghost" size="sm" onclick={resetFilters}>Reset filters</Button>
			{/if}
		</div>
	</div>

	{#if filteredPublications.length === 0}
		<div
			class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] px-6 py-12 text-center"
		>
			<h3 class="text-lg font-bold text-[var(--cre-text-brand)]">No matching publications</h3>
			<p class="mx-auto mt-2 max-w-md text-sm text-[var(--cre-text-secondary)]">
				Try broadening your search keywords or clearing the selected year and topic filters.
			</p>
			<div class="mt-5">
				<Button variant="secondary" onclick={resetFilters}>Reset filters</Button>
			</div>
		</div>
	{:else}
		<ul
			class="divide-y divide-[var(--cre-border-subtle)] rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
		>
			{#each filteredPublications as pub (pub.id)}
				<li class="px-5 py-6 sm:px-6">
					<div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
						<div class="min-w-0 flex-1">
							<div class="flex flex-wrap items-center gap-2">
								<Badge variant="info">{pub.year}</Badge>
								<Badge variant="neutral">{PUBLICATION_TOPIC_LABELS[pub.topic]}</Badge>
								{#if pub.isOpenAccess}
									<Badge variant="success">Open access</Badge>
								{/if}
							</div>

							<h3 class="mt-3 text-lg leading-snug font-bold text-[var(--cre-text-brand)]">
								{pub.title}
							</h3>

							<p class="mt-2 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
								{pub.authors}
							</p>

							<p class="mt-1.5 text-sm text-[var(--cre-text-muted)]">
								<span class="italic">{pub.venue}</span>
								{#if pub.doi}
									<span class="mx-2 text-[var(--cre-border-strong)]" aria-hidden="true">·</span>
									<span class="font-mono text-xs break-all">DOI: {pub.doi}</span>
								{/if}
							</p>
						</div>

						<div class="shrink-0 lg:pt-1">
							<a
								href={pub.url}
								target="_blank"
								rel="noopener noreferrer"
								class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center justify-center gap-2 rounded-[var(--cre-radius-md)] border border-[var(--cre-border-strong)] bg-[var(--cre-bg-surface)] px-4 py-2 text-sm font-bold text-[var(--cre-text-brand)] no-underline hover:bg-[var(--cre-navy-50)]"
							>
								<span>Read journal article</span>
								<span class="sr-only"> (opens in a new tab)</span>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="15"
									height="15"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round"
									aria-hidden="true"
								>
									<path d="M15 3h6v6" />
									<path d="M10 14 21 3" />
									<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
								</svg>
							</a>
						</div>
					</div>
				</li>
			{/each}
		</ul>
	{/if}
</div>
