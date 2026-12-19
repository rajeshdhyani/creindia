<script lang="ts">
	import type { PageData } from './$types';
	import { Badge, Button, Section } from '$lib/components/ui';
	import type { FieldSiteStatus } from '$lib/data';

	let { data }: { data: PageData } = $props();

	const statusMeta: Record<
		FieldSiteStatus,
		{ label: string; variant: 'success' | 'info' | 'teal' }
	> = {
		active: { label: 'Active Site', variant: 'success' },
		'completed-study': { label: 'Completed Study', variant: 'info' },
		expansion: { label: 'Expansion Site', variant: 'teal' }
	};

	const headingTitle = $derived(data.kind === 'programme' ? data.item.title : data.item.name);
	const heroImageUrl = $derived(
		data.kind === 'programme' ? data.item.imageUrl : data.item.heroImageUrl
	);
	const heroImageAlt = $derived(
		data.kind === 'programme' ? data.item.imageAlt : data.item.heroImageAlt
	);
	const useContainFit = $derived(
		data.item.slug === 'community-education-iec' || data.item.slug === 'panchkula'
	);
	const ogImageUrl = $derived(`https://creindia.org${encodeURI(heroImageUrl)}`);
</script>

<svelte:head>
	<title>{headingTitle} — Our Work | CRE India</title>
	<meta name="description" content={data.item.summary} />
	<meta property="og:title" content="{headingTitle} — Our Work | CRE India" />
	<meta property="og:description" content={data.item.summary} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content="https://creindia.org/work/{data.item.slug}" />
	<meta property="og:image" content={ogImageUrl} />
	<link rel="canonical" href="https://creindia.org/work/{data.item.slug}" />
</svelte:head>

<Section ground="navy" ariaLabelledby="detail-heading">
	<div class="space-y-8">
		<nav aria-label="Breadcrumb" class="text-sm text-white/85">
			<ol class="flex flex-wrap items-center gap-2">
				<li>
					<a
						href="/"
						class="inline-flex min-h-[var(--cre-touch-min)] items-center font-medium text-white/90 no-underline hover:text-white hover:underline"
					>
						Home
					</a>
				</li>
				<li aria-hidden="true" class="text-white/50">/</li>
				<li>
					<a
						href="/work"
						class="inline-flex min-h-[var(--cre-touch-min)] items-center font-medium text-white/90 no-underline hover:text-white hover:underline"
					>
						Our Work
					</a>
				</li>
				<li aria-hidden="true" class="text-white/50">/</li>
				<li aria-current="page" class="font-semibold text-white">
					{headingTitle}
				</li>
			</ol>
		</nav>

		<div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
			<div class="space-y-5 lg:col-span-6">
				<div class="flex flex-wrap items-center gap-2.5">
					{#if data.kind === 'programme'}
						<Badge variant="info">Programme {data.item.number}</Badge>
						<span class="text-xs font-semibold tracking-wide text-white/80 uppercase">
							One Health Focus Area
						</span>
					{:else}
						{@const meta = statusMeta[data.item.status]}
						<Badge variant={meta.variant}>{meta.label}</Badge>
						<Badge variant="neutral">{data.item.state}</Badge>
					{/if}
				</div>

				<h1
					id="detail-heading"
					class="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl"
				>
					{headingTitle}
				</h1>

				{#if data.kind === 'fieldSite'}
					<p class="text-sm font-semibold text-[var(--cre-saffron-300)]">
						{data.item.district}, {data.item.state} · {data.item.headlineStat}
					</p>
				{/if}

				<p class="max-w-[var(--cre-measure)] text-base leading-relaxed text-white/90 md:text-lg">
					{data.item.summary}
				</p>

				{#if data.kind === 'fieldSite' && data.item.externalRefUrl}
					<div class="pt-1">
						<Button
							href={data.item.externalRefUrl}
							target="_blank"
							rel="noopener noreferrer"
							variant="secondary"
							size="sm"
						>
							<span>{data.item.externalRefLabel ?? 'Open official project reference'}</span>
							<svg
								class="h-4 w-4 shrink-0"
								viewBox="0 0 20 20"
								fill="none"
								stroke="currentColor"
								stroke-width="1.75"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<path d="M11 3h6v6" />
								<path d="M10 10 17 3" />
								<path d="M17 13v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3" />
							</svg>
							<span class="sr-only"> (opens in a new tab)</span>
						</Button>
					</div>
				{/if}
			</div>

			<div class="lg:col-span-6">
				<div
					class="cre-zoom-frame aspect-[16/10] w-full rounded-[var(--cre-radius-lg)] border border-white/20 {useContainFit
						? 'bg-white p-3'
						: 'bg-[var(--cre-navy-950)]'}"
				>
					<img
						src={heroImageUrl}
						alt={heroImageAlt}
						decoding="async"
						class="h-full w-full rounded-[var(--cre-radius-sm)] {useContainFit
							? 'object-contain object-center'
							: 'object-cover object-center'}"
					/>
				</div>
			</div>
		</div>
	</div>
</Section>

<Section ground="canvas" ariaLabelledby="highlights-heading">
	<div class="space-y-12">
		<div class="space-y-6">
			<div class="max-w-[var(--cre-measure)] space-y-2">
				<h2
					id="highlights-heading"
					class="text-2xl font-bold tracking-tight text-[var(--cre-text-brand)] md:text-3xl"
				>
					{data.kind === 'programme'
						? 'Core Programme Activities'
						: 'Verified Field Activities & Findings'}
				</h2>
				<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)] md:text-base">
					{data.kind === 'programme'
						? 'Grounded activities delivered with public-health, veterinary, academic, and community partners.'
						: 'Documented milestones and research outcomes recorded at this implementation site.'}
				</p>
			</div>

			<ol class="grid grid-cols-1 gap-4 md:grid-cols-2">
				{#each data.kind === 'programme' ? data.item.activities : data.item.highlights as point, idx (point)}
					<li
						class="flex items-start gap-4 rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-5"
					>
						<span
							class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--cre-navy-900)] font-mono text-xs font-bold text-white"
						>
							{String(idx + 1).padStart(2, '0')}
						</span>
						<span class="text-sm leading-relaxed text-[var(--cre-text-primary)] md:text-base">
							{point}
						</span>
					</li>
				{/each}
			</ol>
		</div>

		{#if data.kind === 'fieldSite' && data.item.galleryImages.length > 0}
			<div class="space-y-5">
				<h2 class="text-2xl font-bold tracking-tight text-[var(--cre-text-brand)]">
					Field Documentation Gallery
				</h2>
				<div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
					{#each data.item.galleryImages as photo (photo.url)}
						<div
							class="cre-zoom-frame aspect-[4/3] rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-muted)]"
						>
							<img
								src={photo.url}
								alt={photo.alt}
								loading="lazy"
								decoding="async"
								class="h-full w-full object-cover object-center"
							/>
						</div>
					{/each}
				</div>
			</div>
		{/if}

		<div
			class="flex flex-col gap-5 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-6 md:flex-row md:items-center md:justify-between md:p-7"
		>
			<div class="space-y-1">
				<h2 class="text-lg font-bold text-[var(--cre-text-brand)]">
					Related Research & Open-Access Resources
				</h2>
				<p class="text-sm text-[var(--cre-text-secondary)]">
					Inspect peer-reviewed publications, multilingual IEC materials, and CRE India’s nine-step
					field survey protocol.
				</p>
			</div>

			<div class="flex flex-wrap gap-3">
				<Button href="/resources?tab=publications" variant="secondary" size="sm">
					Browse peer-reviewed publications
				</Button>
				<Button href="/resources?tab=iec" variant="secondary" size="sm">
					Download multilingual IEC materials
				</Button>
				<Button href="/work#enumeration" variant="ghost" size="sm">
					Inspect 9-step enumeration workflow
				</Button>
			</div>
		</div>
	</div>
</Section>

<Section ground="mist" ariaLabelledby="related-heading">
	<div class="space-y-10">
		{#if data.kind === 'programme'}
			<div class="space-y-6">
				<h2
					id="related-heading"
					class="text-2xl font-bold tracking-tight text-[var(--cre-text-brand)] md:text-3xl"
				>
					Where This Programme Operates
				</h2>
				<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{#each data.relatedSites as site (site.slug)}
						{@const meta = statusMeta[site.status]}
						<article
							class="cre-card-link flex flex-col justify-between gap-4 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6"
						>
							<div class="space-y-2.5">
								<div class="flex flex-wrap items-center justify-between gap-2">
									<Badge variant={meta.variant}>{meta.label}</Badge>
									<span class="text-xs font-semibold text-[var(--cre-text-muted)]">{site.state}</span>
								</div>
								<h3 class="text-lg font-bold text-[var(--cre-text-brand)]">{site.name}</h3>
								<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)]">
									{site.headlineStat}
								</p>
							</div>
							<a
								href="/work/{site.slug}"
								class="inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 font-bold text-[var(--cre-text-link)] no-underline hover:underline"
							>
								<span>Read case study</span>
								<span class="sr-only"> — {site.name}</span>
							</a>
						</article>
					{/each}
				</div>
			</div>

			<div class="space-y-4 border-t border-[var(--cre-border-default)] pt-8">
				<h3 class="text-lg font-bold text-[var(--cre-text-brand)]">Other One Health Programmes</h3>
				<div class="flex flex-wrap gap-3">
					{#each data.otherProgrammes as other (other.slug)}
						<Button href="/work/{other.slug}" variant="secondary" size="sm">
							Explore {other.shortTitle}
						</Button>
					{/each}
				</div>
			</div>
		{:else}
			<div class="space-y-6">
				<h2
					id="related-heading"
					class="text-2xl font-bold tracking-tight text-[var(--cre-text-brand)] md:text-3xl"
				>
					Programmes Active at This Site
				</h2>
				<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{#each data.relatedProgrammes as programme (programme.slug)}
						<article
							class="cre-card-link flex flex-col justify-between gap-4 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6"
						>
							<div class="space-y-2.5">
								<span class="font-mono text-xs font-bold text-[var(--cre-text-muted)]">
									Programme {programme.number}
								</span>
								<h3 class="text-lg font-bold text-[var(--cre-text-brand)]">{programme.title}</h3>
								<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)]">
									{programme.summary}
								</p>
							</div>
							<a
								href="/work/{programme.slug}"
								class="inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 font-bold text-[var(--cre-text-link)] no-underline hover:underline"
							>
								<span>Explore programme</span>
								<span class="sr-only"> — {programme.title}</span>
							</a>
						</article>
					{/each}
				</div>
			</div>

			<div class="space-y-4 border-t border-[var(--cre-border-default)] pt-8">
				<h3 class="text-lg font-bold text-[var(--cre-text-brand)]">Other Field Implementation Sites</h3>
				<div class="flex flex-wrap gap-3">
					{#each data.otherSites as other (other.slug)}
						<Button href="/work/{other.slug}" variant="secondary" size="sm">
							Open {other.name}
						</Button>
					{/each}
				</div>
			</div>
		{/if}
	</div>
</Section>

<Section ground="sand" ariaLabelledby="detail-cta-heading">
	<div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
		<div class="max-w-[var(--cre-measure)] space-y-2">
			<h2
				id="detail-cta-heading"
				class="text-2xl font-bold tracking-tight text-[var(--cre-text-brand)] md:text-3xl"
			>
				Support rabies elimination and One Health capacity in India
			</h2>
			<p class="text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Work with JH CreIndia Foundation on district partnerships, institutional grants, or direct
				community vaccination funding.
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-3">
			<Button href="/donate" variant="accent">Donate to the mission</Button>
			<Button href="/get-involved" variant="primary">Partner with us</Button>
			<Button href="/work" variant="secondary">Back to Our Work</Button>
		</div>
	</div>
</Section>
