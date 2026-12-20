<script lang="ts">
	import type { PageData } from './$types';
	import { BRIJESH_SOLANKI_ARTICLE, NewsDispatches } from '$lib/components/news';
	import { Badge, Button, Section } from '$lib/components/ui';
	import type { NewsEvent } from '$lib/data/news';

	let { data }: { data: PageData } = $props();

	let articleOpen = $state(false);

	const HIGHLIGHT_EVENT_IDS = ['nature-2026', 'iwec-2026', 'rib-2025'] as const;

	const conferenceHighlights = $derived(
		HIGHLIGHT_EVENT_IDS.map((id) => data.newsItems.find((item) => item.id === id)).filter(
			(item): item is NewsEvent => item !== undefined
		)
	);
</script>

<svelte:head>
	<title>News, Conferences &amp; Field Dispatches | CRE India</title>
	<meta
		name="description"
		content="Chronological record of JH CREIndia Foundation's international scientific conferences, frontline veterinary and school workshops, partnerships, The Hindu coverage, and field dispatches across India."
	/>
	<meta property="og:title" content="News, Conferences & Field Dispatches | CRE India" />
	<meta
		property="og:description"
		content="Verified milestones from Nature Conference 2026, IWEC 2026, RIB 2025, World Veterinary Congress 2026, The Hindu national feature, and One Health field essays."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://CREIndia.org/news" />
	<link rel="canonical" href="https://CREIndia.org/news" />
</svelte:head>

<Section ground="mist" ariaLabelledby="news-hero-heading" padded={false} class="py-16 md:py-24">
	<div class="max-w-3xl" data-enter>
		<p class="text-xs font-bold tracking-[0.12em] text-[var(--cre-text-brand)] uppercase sm:text-sm">
			JH CREIndia Foundation · Updates &amp; Media
		</p>
		<h1
			id="news-hero-heading"
			class="mt-4 text-3xl leading-[1.08] font-bold text-[var(--cre-text-brand)] sm:text-5xl"
		>
			News &amp; Field Dispatches
		</h1>
		<p class="mt-5 max-w-[62ch] text-base leading-relaxed text-[var(--cre-text-secondary)] sm:text-lg">
			International scientific conferences, frontline training workshops, institutional partnerships,
			national media coverage, and reflections from field teams working across Assam, Meghalaya,
			and partner districts.
		</p>
		<div class="mt-8 flex flex-wrap items-center gap-4">
			<Button href="#archive" variant="accent">Browse full timeline</Button>
			<Button
				href={data.hinduPressDoc.pdfUrl}
				variant="ghost"
				target="_blank"
				rel="noopener noreferrer"
				class="border-[var(--cre-border-strong)]! text-[var(--cre-text-brand)]! hover:bg-[var(--cre-bg-muted)]!"
			>
				Read press PDF
			</Button>
		</div>
	</div>
</Section>

<Section ground="canvas" id="spotlights" ariaLabelledby="spotlights-heading">
	<div class="max-w-2xl">
		<p class="text-sm font-bold tracking-[0.08em] text-[var(--cre-text-brand)] uppercase">
			Selected Highlights
		</p>
		<h2
			id="spotlights-heading"
			class="mt-3 text-3xl leading-[1.15] font-bold text-[var(--cre-text-primary)] md:text-4xl"
		>
			National press &amp; international conferences
		</h2>
	</div>

	<div class="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
		<article
			class="cre-card-link flex h-full flex-col justify-between rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] border-t-4 border-t-[var(--cre-saffron-500)] bg-[var(--cre-bg-surface)] p-7 sm:p-8 lg:col-span-6"
		>
			<div>
				<div class="flex flex-wrap items-center justify-between gap-2">
					<Badge variant="warning">National Media Feature</Badge>
					<time
						datetime={data.hinduPressDoc.isoDate}
						class="text-sm font-semibold text-[var(--cre-text-secondary)] tabular-nums"
					>
						{data.hinduPressDoc.dateDisplay}
					</time>
				</div>

				<p class="mt-5 text-sm font-bold tracking-[0.06em] text-[var(--cre-text-brand)] uppercase">
					{data.hinduPressDoc.publication}
				</p>

				<h3 class="mt-2 text-2xl leading-snug font-bold text-[var(--cre-text-primary)] sm:text-3xl">
					“{data.hinduPressDoc.title}”
				</h3>

				<p class="mt-3 text-sm font-semibold text-[var(--cre-text-secondary)]">
					By {data.hinduPressDoc.authors}
				</p>

				<p class="mt-4 text-base leading-relaxed text-[var(--cre-text-secondary)]">
					{data.hinduPressDoc.summary}
				</p>
			</div>

			<div class="mt-8 border-t border-[var(--cre-border-subtle)] pt-5">
				<Button
					href={data.hinduPressDoc.pdfUrl}
					variant="primary"
					target="_blank"
					rel="noopener noreferrer"
				>
					Read press PDF
				</Button>
			</div>
		</article>

		<div class="space-y-4 lg:col-span-6">
			{#each conferenceHighlights as highlight (highlight.id)}
				<a
					href={`#${highlight.id}`}
					class="cre-card-link block rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6 no-underline"
				>
					<div class="flex flex-wrap items-center justify-between gap-2">
						<Badge variant="info">{highlight.categoryLabel}</Badge>
						<time
							datetime={highlight.isoDate}
							class="text-xs font-semibold text-[var(--cre-text-secondary)] tabular-nums"
						>
							{highlight.dateDisplay}
						</time>
					</div>

					<h3 class="mt-3 text-lg leading-snug font-bold text-[var(--cre-text-primary)]">
						{highlight.headline}
					</h3>

					<p class="mt-2 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						{highlight.summary}
					</p>

					{#if highlight.location}
						<p class="mt-3 text-xs font-semibold text-[var(--cre-text-brand)]">
							{highlight.location}
						</p>
					{/if}
				</a>
			{/each}
		</div>
	</div>
</Section>

<Section ground="sand" id="featured-dispatch" ariaLabelledby="featured-dispatch-heading">
	<div class="grid gap-10 lg:grid-cols-12 lg:items-center">
		<div class="cre-zoom-frame aspect-[16/10] w-full overflow-hidden rounded-[var(--cre-radius-lg)] bg-[var(--cre-bg-muted)] lg:col-span-6">
			<img
				src={BRIJESH_SOLANKI_ARTICLE.imageUrl}
				alt={BRIJESH_SOLANKI_ARTICLE.imageAlt}
				loading="lazy"
				decoding="async"
				class="h-full w-full object-cover object-top"
			/>
		</div>

		<div class="lg:col-span-6">
			<p class="text-sm font-bold tracking-[0.08em] text-[var(--cre-text-brand)] uppercase">
				Featured Long-Form Dispatch
			</p>
			<h2
				id="featured-dispatch-heading"
				class="mt-3 text-3xl leading-[1.15] font-bold text-[var(--cre-text-primary)] md:text-4xl"
			>
				{BRIJESH_SOLANKI_ARTICLE.title}
			</h2>
			<p class="mt-3 text-sm font-semibold text-[var(--cre-text-brand)]">
				{BRIJESH_SOLANKI_ARTICLE.author} · {BRIJESH_SOLANKI_ARTICLE.authorRole} ·
				{BRIJESH_SOLANKI_ARTICLE.readingTime}
			</p>
			<p class="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				{BRIJESH_SOLANKI_ARTICLE.summary}
			</p>
			<div class="mt-7 flex flex-wrap items-center gap-4">
				<Button variant="primary" size="lg" onclick={() => (articleOpen = true)}>
					Read full article
				</Button>
			</div>
		</div>
	</div>
</Section>

<Section ground="canvas" id="archive" ariaLabelledby="archive-heading">
	<NewsDispatches
		items={data.newsItems}
		fieldEssays={data.fieldEssays}
		featuredArticle={BRIJESH_SOLANKI_ARTICLE}
		bind:articleOpen
	/>
</Section>

<Section ground="mist" id="resources-crosslinks" ariaLabelledby="resources-crosslinks-heading">
	<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
		<div class="max-w-2xl">
			<p class="text-sm font-bold tracking-[0.08em] text-[var(--cre-text-brand)] uppercase">
				Continue Reading
			</p>
			<h2
				id="resources-crosslinks-heading"
				class="mt-3 text-3xl leading-[1.15] font-bold text-[var(--cre-text-primary)] md:text-4xl"
			>
				Newsletters, peer-reviewed research &amp; support
			</h2>
			<p class="mt-3 text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Explore all {data.newsletters.length} issues of <em>Views &amp; Voices</em> and
				<em>News &amp; Views</em>, browse {data.publicationCount} peer-reviewed publications, or
				back field vaccination and awareness work across India.
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-3">
			<Button href="/resources?tab=newsletters" variant="primary">
				Download Views &amp; Voices PDFs
			</Button>
			<Button href="/resources?tab=publications" variant="secondary">
				Explore {data.publicationCount} publications
			</Button>
			<Button href="/donate" variant="accent">Donate to the mission</Button>
		</div>
	</div>
</Section>
