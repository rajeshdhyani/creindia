<script lang="ts">
	import { Badge } from '$lib/components/ui';
	import { ALL_PARTNERS, FIELD_SITES, ORGANIZATION, type FieldSite, type Partner } from '$lib/data';

	interface Props {
		sites?: readonly FieldSite[];
		collaborators?: readonly Partner[];
	}

	type RegionFilterId = 'all' | 'Assam' | 'Meghalaya' | 'Haryana' | 'Maharashtra' | 'global';

	interface RegionTab {
		readonly id: RegionFilterId;
		readonly label: string;
	}

	let { sites = FIELD_SITES, collaborators = ALL_PARTNERS }: Props = $props();

	const tabs: readonly RegionTab[] = [
		{ id: 'all', label: 'All Regions' },
		{ id: 'Assam', label: 'Assam' },
		{ id: 'Meghalaya', label: 'Meghalaya' },
		{ id: 'Haryana', label: 'Haryana' },
		{ id: 'Maharashtra', label: 'Maharashtra' },
		{ id: 'global', label: 'Pan-India & Global' }
	];

	let activeTab = $state<RegionFilterId>('all');
	let tablistEl = $state<HTMLDivElement | null>(null);

	const visibleSites = $derived(
		activeTab === 'all'
			? sites
			: activeTab === 'global'
				? []
				: sites.filter((site) => site.state === activeTab)
	);

	const showAssamPartnerCard = $derived(activeTab === 'all' || activeTab === 'Assam');
	const showGlobalCard = $derived(activeTab === 'all' || activeTab === 'global');

	const statusMeta: Record<
		FieldSite['status'],
		{ label: string; variant: 'success' | 'info' | 'teal' }
	> = {
		active: { label: 'Active site', variant: 'success' },
		'completed-study': { label: 'Completed study', variant: 'info' },
		expansion: { label: 'State expansion', variant: 'teal' }
	};

	const stateBadgeVariant: Record<string, 'success' | 'teal' | 'info' | 'warning'> = {
		Assam: 'success',
		Meghalaya: 'teal',
		Haryana: 'info',
		Maharashtra: 'warning'
	};

	const globalPartnerNames = $derived(
		collaborators
			.filter((partner) =>
				[
					'dbt-wellcome-india-alliance',
					'snsf',
					'university-of-bern',
					'swiss-tph',
					'university-of-sydney',
					'university-of-glasgow'
				].includes(partner.id)
			)
			.map((partner) => partner.name)
	);

	const conferenceHighlights = [
		'ISVEE 17 (Sydney, Nov 2024)',
		'RIB 2025 (Kuching)',
		'WVC 2026 (Tokyo)',
		'Nature Conference 2026 (MAHE)'
	];

	function selectTab(id: RegionFilterId) {
		activeTab = id;
	}

	function handleTabKeydown(event: KeyboardEvent, index: number) {
		let nextIndex = -1;

		if (event.key === 'ArrowRight') {
			nextIndex = (index + 1) % tabs.length;
		} else if (event.key === 'ArrowLeft') {
			nextIndex = (index - 1 + tabs.length) % tabs.length;
		} else if (event.key === 'Home') {
			nextIndex = 0;
		} else if (event.key === 'End') {
			nextIndex = tabs.length - 1;
		}

		if (nextIndex !== -1) {
			event.preventDefault();
			const targetTab = tabs[nextIndex];
			activeTab = targetTab.id;
			tablistEl?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIndex]?.focus();
		}
	}
</script>

<div>
	<div
		bind:this={tablistEl}
		role="tablist"
		aria-label="Filter field footprint by state or scope"
		class="flex flex-wrap gap-2 border-b border-[var(--cre-border-default)] pb-4"
	>
		{#each tabs as tab, index (tab.id)}
			{@const isSelected = activeTab === tab.id}
			<button
				type="button"
				role="tab"
				id="footprint-tab-{tab.id}"
				aria-selected={isSelected}
				aria-controls="footprint-panel"
				tabindex={isSelected ? 0 : -1}
				onclick={() => selectTab(tab.id)}
				onkeydown={(event) => handleTabKeydown(event, index)}
				class={[
					'inline-flex min-h-[var(--cre-touch-min)] cursor-pointer items-center gap-2 rounded-[var(--cre-radius-md)] border px-4 py-2 text-sm font-semibold transition-colors duration-150',
					isSelected
						? 'border-[var(--cre-navy-900)] bg-[var(--cre-navy-900)] text-white'
						: 'border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] text-[var(--cre-text-brand)] hover:border-[var(--cre-border-strong)] hover:bg-[var(--cre-navy-50)]'
				].join(' ')}
			>
				<span aria-hidden="true" class="inline-flex h-2 w-2 rounded-full bg-current opacity-80"
				></span>
				<span>{tab.label}</span>
			</button>
		{/each}
	</div>

	<div
		id="footprint-panel"
		role="tabpanel"
		aria-labelledby="footprint-tab-{activeTab}"
		class="mt-8"
	>
		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each visibleSites as site (site.slug)}
				{@const status = statusMeta[site.status]}
				<article
					class="cre-card-link flex h-full flex-col rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6"
				>
					<div class="flex flex-wrap items-center gap-2">
						<Badge variant={stateBadgeVariant[site.state] ?? 'neutral'}>
							{#snippet icon()}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="12"
									height="12"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.2"
									stroke-linecap="round"
									stroke-linejoin="round"
								>
									<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
									<circle cx="12" cy="10" r="3" />
								</svg>
							{/snippet}
							{site.state}
						</Badge>

						<Badge variant={status.variant}>
							{#snippet icon()}
								{#if site.status === 'active'}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="12"
										height="12"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2.4"
										stroke-linecap="round"
										stroke-linejoin="round"
									>
										<path d="M20 6 9 17l-5-5" />
									</svg>
								{:else if site.status === 'completed-study'}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="12"
										height="12"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2.2"
										stroke-linecap="round"
										stroke-linejoin="round"
									>
										<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
										<path d="M14 2v6h6" />
									</svg>
								{:else}
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="12"
										height="12"
										viewBox="0 0 24 24"
										fill="none"
										stroke="currentColor"
										stroke-width="2.2"
										stroke-linecap="round"
										stroke-linejoin="round"
									>
										<path d="M7 17 17 7" />
										<path d="M7 7h10v10" />
									</svg>
								{/if}
							{/snippet}
							{status.label}
						</Badge>
					</div>

					<h3 class="mt-4 text-xl leading-snug font-bold text-[var(--cre-text-brand)]">
						{site.name}
					</h3>

					<p class="mt-1.5 text-sm font-semibold text-[var(--cre-teal-800)]">
						{site.headlineStat}
					</p>

					<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						{site.summary}
					</p>

					<ul class="mt-4 space-y-2 border-t border-[var(--cre-border-subtle)] pt-4 text-sm text-[var(--cre-text-secondary)]">
						{#if site.slug === 'udalguri'}
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-green-700)]"></span>
								<span>11 tea gardens &amp; 11 developmental blocks surveyed</span>
							</li>
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-green-700)]"></span>
								<span>15 surveyed schools &amp; 18 teachers trained (Oct 2024)</span>
							</li>
						{:else if site.slug === 'kamrup-metro'}
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-green-700)]"></span>
								<span>7 Guwahati schools &amp; 19 teachers trained (modified-Delphi workshop)</span>
							</li>
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-green-700)]"></span>
								<span>Paltan Bazar free-roaming dog ecology &amp; GPS collaring</span>
							</li>
						{:else if site.slug === 'panchkula'}
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-header-blue-800)]"></span>
								<span>15 municipal sectors surveyed across 2 months</span>
							</li>
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-header-blue-800)]"></span>
								<span>204 urban households completed rabies KAP survey</span>
							</li>
						{:else if site.slug === 'baramati'}
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-sand-700)]"></span>
								<span>Urban-rural enumeration comparison across Baramati &amp; Shirsuphal</span>
							</li>
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-sand-700)]"></span>
								<span>Rural PHC paramedical KAP study on wound washing &amp; ARV supply</span>
							</li>
						{:else if site.slug === 'meghalaya'}
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-teal-700)]"></span>
								<span>Shillong digital survey location logged in field database</span>
							</li>
							<li class="flex items-start gap-2">
								<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-teal-700)]"></span>
								<span>State rabies elimination partnership &amp; ₹1,00,000 contribution</span>
							</li>
						{:else}
							{#each site.highlights.slice(0, 2) as highlight (highlight)}
								<li class="flex items-start gap-2">
									<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-green-700)]"></span>
									<span>{highlight}</span>
								</li>
							{/each}
						{/if}
					</ul>

					<div class="mt-auto pt-5">
						<a
							href="/work/{site.slug}"
							class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 text-sm font-bold text-[var(--cre-text-link)]"
						>
							<span>Read case study{' '}<span class="sr-only">for {site.name}</span></span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<path d="M5 12h14" />
								<path d="m12 5 7 7-7 7" />
							</svg>
						</a>
					</div>
				</article>
			{/each}

			{#if showAssamPartnerCard}
				<article
					class="cre-card-link flex h-full flex-col rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6"
				>
					<div class="flex flex-wrap items-center gap-2">
						<Badge variant="success">
							{#snippet icon()}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="12"
									height="12"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.2"
									stroke-linecap="round"
									stroke-linejoin="round"
								>
									<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
									<circle cx="12" cy="10" r="3" />
								</svg>
							{/snippet}
							Assam
						</Badge>
						<Badge variant="info">
							{#snippet icon()}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="12"
									height="12"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.2"
									stroke-linecap="round"
									stroke-linejoin="round"
								>
									<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
									<circle cx="9" cy="7" r="4" />
								</svg>
							{/snippet}
							State partnership
						</Badge>
					</div>

					<h3 class="mt-4 text-xl leading-snug font-bold text-[var(--cre-text-brand)]">
						Khanapara (CVSc, AAU) &amp; Vet Workforce
					</h3>

					<p class="mt-1.5 text-sm font-semibold text-[var(--cre-teal-800)]">
						5 June 2025 MoU · 32 govt-nominated vets trained
					</p>

					<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						Formal academic agreement with College of Veterinary Science, Assam Agricultural
						University (Khanapara) for rabies and antimicrobial resistance research, alongside
						surveillance training for government field veterinarians.
					</p>

					<ul class="mt-4 space-y-2 border-t border-[var(--cre-border-subtle)] pt-4 text-sm text-[var(--cre-text-secondary)]">
						<li class="flex items-start gap-2">
							<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-green-700)]"></span>
							<span>32 government-nominated field veterinarians trained in Assam</span>
						</li>
						<li class="flex items-start gap-2">
							<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-green-700)]"></span>
							<span>Up to ₹1,00,000 postgraduate research grant support committed</span>
						</li>
					</ul>

					<div class="mt-auto pt-5">
						<a
							href="/work/capacity-building"
							class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 text-sm font-bold text-[var(--cre-text-link)]"
						>
							<span>Explore our work{' '}<span class="sr-only">in veterinary capacity building</span></span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<path d="M5 12h14" />
								<path d="m12 5 7 7-7 7" />
							</svg>
						</a>
					</div>
				</article>
			{/if}

			{#if showGlobalCard}
				<article
					class="cre-card-link flex h-full flex-col rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6 {activeTab ===
					'global'
						? 'md:col-span-2 lg:col-span-3'
						: ''}"
				>
					<div class="flex flex-wrap items-center gap-2">
						<Badge variant="neutral">
							{#snippet icon()}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="12"
									height="12"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.2"
									stroke-linecap="round"
									stroke-linejoin="round"
								>
									<circle cx="12" cy="12" r="10" />
									<path d="M2 12h20" />
									<path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
								</svg>
							{/snippet}
							Pan-India &amp; Global
						</Badge>
						<Badge variant="teal">
							{#snippet icon()}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="12"
									height="12"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2.2"
									stroke-linecap="round"
									stroke-linejoin="round"
								>
									<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
								</svg>
							{/snippet}
							Research consortium
						</Badge>
					</div>

					<h3 class="mt-4 text-xl leading-snug font-bold text-[var(--cre-text-brand)]">
						National &amp; International Collaborations
					</h3>

					<p class="mt-1.5 text-sm font-semibold text-[var(--cre-teal-800)]">
						SNSF Tracking Tails across {ORGANIZATION.trackingTailsProject.countries.length} countries
						· DBT Wellcome Trust India Alliance
					</p>

					<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						Research partnerships connect {ORGANIZATION.trackingTailsProject.countries.join(', ')}
						through <em>{ORGANIZATION.trackingTailsProject.title}</em> and peer-reviewed One Health
						exchanges.
					</p>

					<ul class="mt-4 space-y-2 border-t border-[var(--cre-border-subtle)] pt-4 text-sm text-[var(--cre-text-secondary)]">
						<li class="flex items-start gap-2">
							<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-navy-900)]"></span>
							<span>
								Funders &amp; academic partners: {globalPartnerNames.join('; ')}
							</span>
						</li>
						<li class="flex items-start gap-2">
							<span aria-hidden="true" class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cre-navy-900)]"></span>
							<span>Scientific forums: {conferenceHighlights.join(' · ')}</span>
						</li>
					</ul>

					<div class="mt-auto pt-5">
						<a
							href="/work"
							class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 text-sm font-bold text-[var(--cre-text-link)]"
						>
							<span>Explore our work</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<path d="M5 12h14" />
								<path d="m12 5 7 7-7 7" />
							</svg>
						</a>
					</div>
				</article>
			{/if}
		</div>
	</div>
</div>
