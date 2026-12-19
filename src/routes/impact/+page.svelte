<script lang="ts">
	import type { PageData } from './$types';
	import { FaqAccordion, StateFootprint } from '$lib/components/impact';
	import { Button, Section } from '$lib/components/ui';
	import { PRIMARY_METRICS, type ImpactMetric } from '$lib/data';

	let { data }: { data: PageData } = $props();

	function findSecondary(id: string): ImpactMetric | undefined {
		return data.secondaryMetrics.find((metric) => metric.id === id);
	}

	function numericValue(metric: ImpactMetric | undefined, fallback: number): number {
		return typeof metric?.value === 'number' ? metric.value : fallback;
	}

	const iecMetric = $derived(PRIMARY_METRICS.find((metric) => metric.id === 'iec-assets'));
	const schoolsCoveredMetric = $derived(findSecondary('schools-covered'));
	const blocksSurveyedMetric = $derived(findSecondary('developmental-blocks-surveyed'));

	const outreachRows = $derived.by(() => {
		const raw = [
			{
				id: 'schoolchildren-reached',
				label: 'Schoolchildren',
				detail: `across ${schoolsCoveredMetric?.displayValue ?? '27'} schools`,
				count: numericValue(findSecondary('schoolchildren-reached'), 4953),
				barClass: 'bg-[var(--cre-viz-1)]'
			},
			{
				id: 'rural-residents-reached',
				label: 'Rural community residents',
				detail: 'village & tea-estate dialogues',
				count: numericValue(findSecondary('rural-residents-reached'), 2600),
				barClass: 'bg-[var(--cre-viz-2)]'
			},
			{
				id: 'urban-residents-reached',
				label: 'Urban community residents',
				detail: 'municipal & household awareness',
				count: numericValue(findSecondary('urban-residents-reached'), 1660),
				barClass: 'bg-[var(--cre-viz-4)]'
			},
			{
				id: 'paramedical-staff-reached',
				label: 'Paramedical staff',
				detail: 'bite-management & PEP awareness',
				count: numericValue(findSecondary('paramedical-staff-reached'), 310),
				barClass: 'bg-[var(--cre-viz-6)]'
			}
		];

		const total = raw.reduce((sum, item) => sum + item.count, 0);
		return {
			total,
			items: raw.map((item) => {
				const percent = total > 0 ? ((item.count / total) * 100).toFixed(1) : '0.0';
				return {
					...item,
					formattedCount: item.count.toLocaleString('en-US'),
					percent
				};
			})
		};
	});

	const capacityCards = $derived([
		{
			id: 'school-teachers-trained',
			displayValue: findSecondary('school-teachers-trained')?.displayValue ?? '37',
			label: 'School teachers trained',
			detail: '19 in Kamrup Metro (Sept 2023) and 18 in Udalguri (Oct 2024)',
			source: 'kamrup_metro.php & udalguri.php'
		},
		{
			id: 'field-veterinarians-trained',
			displayValue: findSecondary('field-veterinarians-trained')?.displayValue ?? '32',
			label: 'Government-nominated field veterinarians trained',
			detail: 'Nominated by the Directorate of Animal Husbandry & Veterinary, Assam',
			source: 'Views & Voices Issue 01 (Aug 2025, p. 2)'
		},
		{
			id: 'tea-gardens-udalguri',
			displayValue: findSecondary('tea-gardens-udalguri')?.displayValue ?? '11',
			label: 'Tea gardens & developmental blocks',
			detail: `${findSecondary('tea-gardens-udalguri')?.displayValue ?? '11'} tea gardens engaged and ${blocksSurveyedMetric?.displayValue ?? '11'} developmental blocks surveyed`,
			source: 'Views & Voices Issue 01 & Issue 03'
		},
		{
			id: 'iec-assets',
			displayValue: iecMetric?.displayValue ?? '63',
			label: 'Open-access IEC posters & flyers',
			detail: 'Published in 3 field languages: English (22), Assamese (22), and Bodo (19)',
			source: 'CRE India IEC visual library (2026)'
		},
		{
			id: 'workshops-conducted',
			displayValue: findSecondary('workshops-conducted')?.displayValue ?? '11',
			label: 'Workshops conducted',
			detail: 'Hands-on training in surveillance, qualitative methods, and education',
			source: 'Views & Voices Issue 01 (Aug 2025, p. 2)'
		},
		{
			id: 'active-volunteers',
			displayValue: findSecondary('active-volunteers')?.displayValue ?? '25',
			label: 'Active volunteers',
			detail: 'Community and student volunteers supporting enumeration and outreach',
			source: 'Newsletter 1 p. 2 (Aug 2025)'
		}
	]);

	const evidenceTiers = [
		{
			number: '01',
			title: 'Peer-reviewed research, official data, and documented programme records',
			description:
				'Primary evidence from indexed scientific journals, government notifications, GPS/QR field databases, and audited internal records.'
		},
		{
			number: '02',
			title: 'Named institutional partners and approved case studies',
			description:
				'Collaborative outputs attributable to named universities, medical colleges, veterinary departments, and approved district reports.'
		},
		{
			number: '03',
			title: 'Frontline and community voices with informed consent',
			description:
				'Documented perspectives from teachers, veterinarians, health staff, and residents collected with consent and local context.'
		},
		{
			number: '04',
			title: 'Ambition statements, clearly identified as goals rather than results',
			description:
				'Forward-looking targets—such as India’s Zero by 30 rabies goal—are always labelled as aims, never reported as completed outcomes.'
		}
	];

	function formatHeadlineAttribution(metric: ImpactMetric): string {
		if (metric.category === 'vaccination') {
			return `Active field database ${metric.asOf} · ${metric.sourceCitation}`;
		}
		return `${metric.sourceCitation} · ${metric.asOf}`;
	}
</script>

<svelte:head>
	<title>Impact &amp; Evidence — Verified One Health Outputs | CRE India</title>
	<meta
		name="description"
		content="Explore JH CreIndia Foundation's audited One Health field evidence: 1,325 vaccinated dogs with 100% GPS/QR tracking, 9,523 awareness participants, 51 peer-reviewed publications, and state-by-state programmes across 4 Indian states."
	/>
	<meta property="og:title" content="Impact &amp; Evidence — Verified One Health Outputs | CRE India" />
	<meta
		property="og:description"
		content="Verified rabies elimination, digital dog vaccination, community outreach, and peer-reviewed research outputs from JH CreIndia Foundation with source attribution and reporting dates."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://creindia.org/impact" />
	<link rel="canonical" href="https://creindia.org/impact" />
</svelte:head>

<Section ground="navy" id="impact-hero" ariaLabelledby="impact-heading">
	<div data-enter>
		<p class="text-xs font-semibold tracking-[0.12em] text-[#9BC4EE] uppercase">
			Auditable One Health Evidence
		</p>
		<h1
			id="impact-heading"
			class="mt-3 max-w-3xl text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-white sm:text-5xl"
		>
			Verified Impact &amp; Field Evidence
		</h1>
		<p class="mt-5 max-w-[66ch] text-base leading-relaxed text-[#EFF5FC] sm:text-lg">
			Every published figure traces directly to active programme records, peer-reviewed papers, or
			published <em>Views &amp; Voices</em> newsletters—connecting One Health action (the connected
			health of people, animals, and the environment) without invented national totals.
		</p>
	</div>

	<dl class="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
		{#each data.headlineMetrics as metric (metric.id)}
			<div class="flex h-full flex-col border-t-2 border-[var(--cre-saffron-500)]/80 pt-5">
				<dd class="order-1">
					<span
						class="text-4xl leading-none font-bold tracking-[-0.02em] text-white tabular-nums sm:text-[2.75rem]"
					>
						{metric.displayValue}
					</span>
				</dd>
				<dt class="order-2 mt-3 text-base leading-snug font-semibold text-white">
					{metric.label}
				</dt>
				<dd class="order-3 mt-2 text-sm leading-relaxed text-[#DBE9F8]">
					{metric.context}
				</dd>
				<dd class="order-4 mt-auto pt-4 text-xs leading-relaxed text-[#B7D3F2]">
					{formatHeadlineAttribution(metric)}
				</dd>
			</div>
		{/each}
	</dl>

	<p class="mt-10 border-t border-white/15 pt-6 text-xs leading-relaxed text-[#DBE9F8]">
		Reporting periods: Active field database 2025–2026 (digital vaccination, 100% GPS/QR tracking
		&amp; profiles) · Aug 2025 (<em>Views &amp; Voices</em> Issue 01 outreach records) · Sept 2026
		(peer-reviewed publication archive).
	</p>
</Section>

<Section ground="canvas" id="outreach-capacity" ariaLabelledby="outreach-capacity-heading">
	<div class="max-w-3xl">
		<p class="text-xs font-semibold tracking-[0.12em] text-[var(--cre-teal-800)] uppercase">
			Outreach &amp; Workforce Capacity
		</p>
		<h2
			id="outreach-capacity-heading"
			class="mt-2 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[var(--cre-text-brand)] sm:text-4xl"
		>
			How 9,523 participants and frontline teams were reached
		</h2>
		<p class="mt-3 max-w-[68ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
			Direct awareness reach reported in <em>Views &amp; Voices</em> Issue 01 (Aug 2025, p. 2)
			combines classroom sessions, rural and urban community dialogues, and frontline clinic
			engagements.
		</p>
	</div>

	<div class="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
		<div
			class="rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6 sm:p-8 lg:col-span-6"
		>
			<div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--cre-border-subtle)] pb-4">
				<h3 class="text-xl font-bold text-[var(--cre-text-brand)]">
					Direct awareness participants
				</h3>
				<span class="text-sm font-bold text-[var(--cre-text-primary)] tabular-nums">
					{outreachRows.total.toLocaleString('en-US')} total (100.0%)
				</span>
			</div>

			<ul class="mt-6 space-y-6">
				{#each outreachRows.items as row (row.id)}
					<li>
						<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
							<div>
								<span class="font-bold text-[var(--cre-text-primary)]">{row.label}</span>
								<span class="ml-1.5 text-sm text-[var(--cre-text-secondary)]">
									({row.detail})
								</span>
							</div>
							<span class="text-sm font-bold text-[var(--cre-text-brand)] tabular-nums">
								{row.formattedCount} ({row.percent}%)
							</span>
						</div>
						<div
							aria-hidden="true"
							class="mt-2 h-3.5 w-full overflow-hidden rounded-[var(--cre-radius-sm)] bg-[var(--cre-bg-muted)]"
						>
							<div
								class="h-full rounded-[var(--cre-radius-sm)] {row.barClass}"
								style="width: {row.percent}%"
							></div>
						</div>
					</li>
				{/each}
			</ul>

			<p class="mt-6 border-t border-[var(--cre-border-subtle)] pt-4 text-xs leading-relaxed text-[var(--cre-text-muted)]">
				Source: <em>Views &amp; Voices</em> Issue 01 (Aug 2025, p. 2). Every bar pairs a distinct
				brand colour with exact text labels, counts, and percentage share.
			</p>
		</div>

		<div class="lg:col-span-6">
			<h3 class="sr-only">Secondary training, field, and open-access outputs</h3>
			<dl class="grid grid-cols-1 gap-4 sm:grid-cols-2">
				{#each capacityCards as card (card.id)}
					<div
						class="flex h-full flex-col rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-5"
					>
						<dd class="order-1 text-3xl leading-none font-bold text-[var(--cre-text-brand)] tabular-nums">
							{card.displayValue}
						</dd>
						<dt class="order-2 mt-2.5 text-sm leading-snug font-bold text-[var(--cre-text-primary)]">
							{card.label}
						</dt>
						<dd class="order-3 mt-1.5 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
							{card.detail}
						</dd>
						<dd class="order-4 mt-auto pt-3 text-xs text-[var(--cre-text-muted)]">
							{card.source}
						</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>
</Section>

<Section ground="mist" id="state-footprint" ariaLabelledby="state-footprint-heading">
	<div class="max-w-3xl">
		<p class="text-xs font-semibold tracking-[0.12em] text-[var(--cre-green-800)] uppercase">
			Geographic Coverage
		</p>
		<h2
			id="state-footprint-heading"
			class="mt-2 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[var(--cre-text-brand)] sm:text-4xl"
		>
			State-by-State Field Footprint
		</h2>
		<p class="mt-3 max-w-[68ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
			Filter documented field sites and institutional collaborations across Assam, Meghalaya,
			Haryana, Maharashtra, and multinational research networks.
		</p>
	</div>

	<div class="mt-8">
		<StateFootprint sites={data.fieldSites} collaborators={data.collaborators} />
	</div>
</Section>

<Section ground="sand" id="proof-hierarchy" ariaLabelledby="proof-hierarchy-heading">
	<div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
		<div class="max-w-3xl">
			<p class="text-xs font-semibold tracking-[0.12em] text-[var(--cre-sand-700)] uppercase">
				Reporting Standard
			</p>
			<h2
				id="proof-hierarchy-heading"
				class="mt-2 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[var(--cre-text-brand)] sm:text-4xl"
			>
				Four-Tier Evidence Standard
			</h2>
			<p class="mt-3 max-w-[68ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Public-health trust depends on distinguishing completed evidence from future ambition. Our
				publications, field updates, and donor disclosures follow this four-tier proof hierarchy.
			</p>
		</div>
	</div>

	<ol class="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
		{#each evidenceTiers as tier (tier.number)}
			<li
				class="flex h-full flex-col rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6"
			>
				<span
					class="text-xs font-bold tracking-[0.12em] text-[var(--cre-text-link)] uppercase tabular-nums"
				>
					Tier {tier.number}
				</span>
				<h3 class="mt-3 text-base leading-snug font-bold text-[var(--cre-text-brand)]">
					{tier.title}
				</h3>
				<p class="mt-2.5 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
					{tier.description}
				</p>
			</li>
		{/each}
	</ol>

	<div class="mt-8 flex flex-wrap items-center gap-4">
		<Button href="/resources?tab=publications" variant="primary">
			Browse all 51 publications
		</Button>
		<Button href="/resources?tab=reports" variant="secondary">Download field reports</Button>
	</div>
</Section>

<Section ground="canvas" id="faqs" ariaLabelledby="faqs-heading">
	<div class="grid grid-cols-1 gap-10 lg:grid-cols-12">
		<div class="lg:col-span-4">
			<p class="text-xs font-semibold tracking-[0.12em] text-[var(--cre-teal-800)] uppercase">
				One Health Guidance
			</p>
			<h2
				id="faqs-heading"
				class="mt-2 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[var(--cre-text-brand)] sm:text-4xl"
			>
				Frequently Asked Questions
			</h2>
			<p class="mt-3 text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Straightforward answers about JH CreIndia Foundation’s mandate, field intervention design,
				and institutional partnerships.
			</p>
		</div>

		<div class="lg:col-span-8">
			<FaqAccordion faqs={data.faqs} />
		</div>
	</div>
</Section>

<Section ground="mist" id="impact-cta" ariaLabelledby="impact-cta-heading">
	<div class="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
		<div class="max-w-2xl">
			<h2
				id="impact-cta-heading"
				class="text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[var(--cre-text-brand)] sm:text-4xl"
			>
				Put verified evidence to work
			</h2>
			<p class="mt-3 text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Support field vaccination campaigns, launch a district rabies elimination pilot, or inspect
				the protocols behind our data.
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-4">
			<Button href="/donate" variant="accent">Donate to the mission</Button>
			<Button href="/get-involved" variant="primary">Partner on a district pilot</Button>
			<Button href="/work" variant="secondary">Inspect our methodology</Button>
		</div>
	</div>
</Section>
