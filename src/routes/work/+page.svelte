<script lang="ts">
	import type { PageData } from './$types';
	import { onMount } from 'svelte';
	import { Badge, Button, Section } from '$lib/components/ui';
	import { EnumerationWorkflow, OperationalPortals } from '$lib/components/work';
	import type { FieldSiteStatus } from '$lib/data';

	let { data }: { data: PageData } = $props();

	let entered = $state(false);
	let selectedState = $state<string>('All');

	const stateFilters = $derived.by(() => {
		const uniqueStates = Array.from(new Set(data.fieldSites.map((site) => site.state))).sort();
		return ['All', ...uniqueStates];
	});

	const filteredSites = $derived(
		selectedState === 'All'
			? data.fieldSites
			: data.fieldSites.filter((site) => site.state === selectedState)
	);

	const statusMeta: Record<
		FieldSiteStatus,
		{ label: string; variant: 'success' | 'info' | 'teal' }
	> = {
		active: { label: 'Active Site', variant: 'success' },
		'completed-study': { label: 'Completed Study', variant: 'info' },
		expansion: { label: 'Expansion Site', variant: 'teal' }
	};

	const jumpLinks = [
		{ label: 'Programmes', href: '#programmes' },
		{ label: 'Field Sites', href: '#field-sites' },
		{ label: '9-Step Enumeration', href: '#enumeration' },
		{ label: 'Digital Portals', href: '#portals' }
	] as const;

	onMount(() => {
		const timer = setTimeout(() => {
			entered = true;
		}, 500);
		return () => clearTimeout(timer);
	});
</script>

<svelte:head>
	<title>Our Work — Programmes, Field Sites & Portals | CRE India</title>
	<meta
		name="description"
		content="Explore CRE India's six One Health programmes, field implementation sites across Assam, Haryana, Maharashtra, and Meghalaya, the 9-step free-roaming dog enumeration workflow, and operational digital portals."
	/>
	<meta property="og:title" content="Our Work — Programmes, Field Sites & Portals | CRE India" />
	<meta
		property="og:description"
		content="Six One Health programmes, verified district case studies, GPS/QR dog enumeration methodology, and operational field portals."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://creindia.org/work" />
	<meta
		property="og:image"
		content="https://creindia.org/media/Find%20Us/Udalguri%20District%2C%20Assam/1.jpeg"
	/>
	<link rel="canonical" href="https://creindia.org/work" />
</svelte:head>

<Section ground="navy" ariaLabelledby="work-page-heading" class={entered ? 'm-enter m-enter-done' : 'm-enter'}>
	<div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12" data-enter>
		<div class="space-y-6 lg:col-span-7">
			<p class="text-xs font-bold tracking-widest text-[var(--cre-saffron-300)] uppercase">
				JH CreIndia Foundation · One Health Implementation
			</p>
			<h1
				id="work-page-heading"
				class="text-4xl font-bold tracking-tight text-white md:text-5xl"
			>
				Our Work
			</h1>
			<p class="max-w-[var(--cre-measure)] text-lg leading-relaxed text-white/90">
				Connecting the connected health of people, animals, and the environment across India. From
				mass vaccination and digital surveillance to school education and laboratory stewardship,
				every programme translates field evidence into practical district action.
			</p>

			<nav aria-label="Jump to section" class="flex flex-wrap gap-3 pt-1">
				{#each jumpLinks as link (link.href)}
					<a
						href={link.href}
						class="inline-flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-md)] border border-white/35 px-4 py-2 text-sm font-semibold text-white no-underline transition-colors hover:border-white hover:bg-white/10"
					>
						{link.label}
					</a>
				{/each}
			</nav>
		</div>

		<aside
			aria-label="Flagship funded research"
			class="space-y-4 rounded-[var(--cre-radius-lg)] border border-white/20 bg-[var(--cre-navy-950)] p-6 lg:col-span-5"
		>
			<div class="flex flex-wrap items-center gap-2">
				<Badge variant="warning">Flagship Research</Badge>
				<span class="text-xs font-semibold text-white/80">International Consortia</span>
			</div>

			<div class="space-y-1.5">
				<h2 class="text-base font-bold text-white">
					{data.flagshipGrant.funder}
				</h2>
				<p class="text-sm leading-relaxed text-white/85">
					“{data.flagshipGrant.title}” — hosted at IIT Guwahati with partners including University
					of Bern, University of Sydney, Swiss TPH, University of Glasgow, and GMCH.
				</p>
			</div>

			<div class="border-t border-white/15 pt-4">
				<p class="text-xs font-bold tracking-wide text-[var(--cre-teal-200)] uppercase">
					{data.trackingTailsProject.funder}
				</p>
				<p class="mt-1 text-sm leading-relaxed text-white/85">
					<strong class="font-semibold text-white">{data.trackingTailsProject.title}</strong> —
					led by {data.trackingTailsProject.leadInstitution} across
					{data.trackingTailsProject.countries.join(', ')}, with {data.trackingTailsProject.indiaPartner}
					as official India partner.
				</p>
			</div>
		</aside>
	</div>
</Section>

<Section ground="canvas" id="programmes" ariaLabelledby="programmes-heading">
	<div class="space-y-10">
		<div class="max-w-[var(--cre-measure)] space-y-3">
			<Badge variant="info">Six Core Focus Areas</Badge>
			<h2
				id="programmes-heading"
				class="text-3xl font-bold tracking-tight text-[var(--cre-text-brand)] md:text-4xl"
			>
				One Health Programmes
			</h2>
			<p class="text-base leading-relaxed text-[var(--cre-text-secondary)] md:text-lg">
				Each programme integrates field research, government systems, professional training, and
				community participation toward durable rabies elimination and zoonotic preparedness.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each data.programmes as programme (programme.slug)}
				{@const isPortraitPoster = programme.slug === 'community-education-iec'}
				<article
					class="cre-card-link flex flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
				>
					<div
						class="cre-zoom-frame aspect-[16/10] w-full border-b border-[var(--cre-border-subtle)] {isPortraitPoster
							? 'bg-[var(--cre-sand-50)] p-2'
							: 'bg-[var(--cre-bg-muted)]'}"
					>
						<img
							src={programme.imageUrl}
							alt={programme.imageAlt}
							loading="lazy"
							decoding="async"
							class="h-full w-full {isPortraitPoster
								? 'object-contain object-center'
								: 'object-cover object-center'}"
						/>
					</div>

					<div class="flex flex-1 flex-col justify-between gap-5 p-6">
						<div class="space-y-2.5">
							<span class="font-mono text-xs font-bold text-[var(--cre-text-muted)]">
								Programme {programme.number}
							</span>
							<h3 class="text-xl font-bold leading-snug text-[var(--cre-text-brand)]">
								{programme.title}
							</h3>
							<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)]">
								{programme.summary}
							</p>
						</div>

						<div>
							<a
								href="/work/{programme.slug}"
								class="inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 font-bold text-[var(--cre-text-link)] no-underline hover:underline"
							>
								<span>Explore programme</span>
								<span class="sr-only"> — {programme.title}</span>
								<svg
									class="h-4 w-4 shrink-0"
									viewBox="0 0 20 20"
									fill="currentColor"
									aria-hidden="true"
								>
									<path
										fill-rule="evenodd"
										d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
										clip-rule="evenodd"
									/>
								</svg>
							</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</Section>

<Section ground="mist" id="field-sites" ariaLabelledby="field-sites-heading">
	<div class="space-y-8">
		<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<div class="max-w-[var(--cre-measure)] space-y-3">
				<Badge variant="success">4 Indian States · 6 Field Sites</Badge>
				<h2
					id="field-sites-heading"
					class="text-3xl font-bold tracking-tight text-[var(--cre-text-brand)] md:text-4xl"
				>
					Field Implementation Sites
				</h2>
				<p class="text-base leading-relaxed text-[var(--cre-text-secondary)] md:text-lg">
					District rabies elimination pilots, campus dog ecology studies, urban enumeration
					validations, and state partnerships across India.
				</p>
			</div>

			<div class="space-y-2">
				<div role="group" aria-label="Filter field sites by state" class="flex flex-wrap gap-2">
					{#each stateFilters as state (state)}
						{@const isSelected = selectedState === state}
						<button
							type="button"
							aria-pressed={isSelected}
							onclick={() => (selectedState = state)}
							class="inline-flex min-h-[var(--cre-touch-min)] cursor-pointer items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors {isSelected
								? 'border-[var(--cre-navy-900)] bg-[var(--cre-navy-900)] text-white'
								: 'border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] text-[var(--cre-text-primary)] hover:border-[var(--cre-border-strong)] hover:bg-[var(--cre-navy-50)]'}"
						>
							{state}
						</button>
					{/each}
				</div>
				<p role="status" aria-live="polite" class="text-xs font-medium text-[var(--cre-text-muted)]">
					Showing {filteredSites.length} field site{filteredSites.length === 1 ? '' : 's'}{selectedState ===
					'All'
						? ''
						: ` in ${selectedState}`}
				</p>
			</div>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each filteredSites as site (site.slug)}
				{@const meta = statusMeta[site.status]}
				{@const isWideChart = site.slug === 'panchkula'}
				<article
					class="cre-card-link flex flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
				>
					<div
						class="cre-zoom-frame aspect-[16/10] w-full border-b border-[var(--cre-border-subtle)] {isWideChart
							? 'bg-white p-2'
							: 'bg-[var(--cre-bg-muted)]'}"
					>
						<img
							src={site.heroImageUrl}
							alt={site.heroImageAlt}
							loading="lazy"
							decoding="async"
							class="h-full w-full {isWideChart
								? 'object-contain object-center'
								: 'object-cover object-center'}"
						/>
					</div>

					<div class="flex flex-1 flex-col justify-between gap-5 p-6">
						<div class="space-y-3">
							<div class="flex flex-wrap items-center justify-between gap-2">
								<Badge variant={meta.variant}>{meta.label}</Badge>
								<span class="text-xs font-semibold text-[var(--cre-text-muted)]">{site.state}</span>
							</div>

							<div class="space-y-1">
								<h3 class="text-xl font-bold leading-snug text-[var(--cre-text-brand)]">
									{site.name}
								</h3>
								<p class="text-xs font-semibold text-[var(--cre-green-700)]">
									{site.headlineStat}
								</p>
							</div>

							<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)]">
								{site.summary}
							</p>
						</div>

						<div>
							<a
								href="/work/{site.slug}"
								class="inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 font-bold text-[var(--cre-text-link)] no-underline hover:underline"
							>
								<span>Read case study</span>
								<span class="sr-only"> — {site.name}</span>
								<svg
									class="h-4 w-4 shrink-0"
									viewBox="0 0 20 20"
									fill="currentColor"
									aria-hidden="true"
								>
									<path
										fill-rule="evenodd"
										d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
										clip-rule="evenodd"
									/>
								</svg>
							</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</Section>

<Section ground="sand" id="enumeration" ariaLabelledby="enumeration-heading">
	<EnumerationWorkflow
		steps={data.enumerationSteps}
		platform={data.enumerationPlatform}
		headingId="enumeration-heading"
	/>
</Section>

<Section ground="canvas" id="portals" ariaLabelledby="portals-heading">
	<OperationalPortals headingId="portals-heading" />
</Section>

<Section ground="mist" ariaLabelledby="work-cta-heading">
	<div class="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
		<div class="max-w-[var(--cre-measure)] space-y-3">
			<h2
				id="work-cta-heading"
				class="text-3xl font-bold tracking-tight text-[var(--cre-text-brand)]"
			>
				Explore the evidence or fund frontline field work
			</h2>
			<p class="text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Review our verified district metrics, download peer-reviewed papers and multilingual IEC
				materials, or directly support mass dog vaccination and school outreach.
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-3">
			<Button href="/impact" variant="secondary">Review verified impact</Button>
			<Button href="/resources" variant="primary">Browse research & IEC library</Button>
			<Button href="/donate" variant="accent">Donate to the mission</Button>
		</div>
	</div>
</Section>
