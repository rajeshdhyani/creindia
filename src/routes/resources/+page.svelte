<script lang="ts">
	import { onMount, tick } from 'svelte';
	import type { PageData } from './$types';
	import type { ResourceTabQuery } from './+page';
	import { EchoesAndDocs, IecLibrary, PublicationsExplorer } from '$lib/components/resources';
	import { Button, Section } from '$lib/components/ui';

	type ResourceTabId = 'publications' | 'docs' | 'echoes' | 'iec';

	interface TabItem {
		readonly id: ResourceTabId;
		readonly label: string;
		readonly count: number;
		readonly queryValue: ResourceTabQuery;
	}

	let { data }: { data: PageData } = $props();

	function resolveTabId(tab: ResourceTabQuery): ResourceTabId {
		if (tab === 'newsletters' || tab === 'reports') {
			return 'docs';
		}
		return tab;
	}

	let selectedTab = $state<ResourceTabId | null>(null);
	const activeTab = $derived(selectedTab ?? resolveTabId(data.initialTab));

	const tabs = $derived<readonly TabItem[]>([
		{
			id: 'publications',
			label: 'Publications',
			count: data.publications.length,
			queryValue: 'publications'
		},
		{
			id: 'docs',
			label: 'Newsletters & Reports',
			count: data.newsletters.length + data.reports.length + data.pressDocs.length,
			queryValue: 'newsletters'
		},
		{
			id: 'echoes',
			label: 'Echoes Stories',
			count: data.echoes.length,
			queryValue: 'echoes'
		},
		{
			id: 'iec',
			label: 'IEC Library',
			count: data.iecAssets.length,
			queryValue: 'iec'
		}
	]);

	let tabButtons = $state<Record<string, HTMLButtonElement | null>>({});

	function updateBrowserQuery(queryValue: ResourceTabQuery) {
		if (typeof window === 'undefined') return;
		const nextUrl = new URL(window.location.href);
		nextUrl.searchParams.set('tab', queryValue);
		if (queryValue !== 'newsletters' && queryValue !== 'reports') {
			nextUrl.hash = '';
		}
		window.history.replaceState(window.history.state, '', nextUrl);
	}

	function selectTab(tabId: ResourceTabId) {
		selectedTab = tabId;
		const match = tabs.find((item) => item.id === tabId);
		if (match) {
			updateBrowserQuery(match.queryValue);
		}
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
		} else {
			return;
		}

		event.preventDefault();
		const targetTab = tabs[nextIndex];
		selectTab(targetTab.id);
		tabButtons[targetTab.id]?.focus();
	}

	onMount(async () => {
		const hash = window.location.hash.replace(/^#/, '');
		const targetId =
			hash === 'newsletters' || hash === 'reports' ? hash : data.scrollTarget;

		if (hash === 'newsletters' || hash === 'reports') {
			selectedTab = 'docs';
		}

		if (targetId) {
			await tick();
			document.getElementById(targetId)?.scrollIntoView?.({
				behavior: 'auto',
				block: 'start'
			});
		}
	});
</script>

<svelte:head>
	<title>Resources — Publications, Newsletters, Reports &amp; IEC Library | CRE India</title>
	<meta
		name="description"
		content="Search and download CRE India's 51 peer-reviewed publications, 4 Views & Voices and News & Views newsletters, 3 technical reports, The Hindu feature PDF, 7 Echoes field stories, and 63 open-access IEC posters and flyers."
	/>
	<meta property="og:title" content="Resources — Knowledge & Publications Hub | CRE India" />
	<meta
		property="og:description"
		content="Open-access peer-reviewed rabies and One Health research, newsletters, technical reports, Echoes field photo-stories, and multilingual IEC assets."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://CREIndia.org/resources" />
	<link rel="canonical" href="https://CREIndia.org/resources" />
</svelte:head>

<Section ground="mist" ariaLabelledby="resources-heading" class="py-14 sm:py-16 md:py-20">
	<div class="max-w-3xl" data-enter>
		<p class="text-xs font-semibold tracking-[0.12em] text-[var(--cre-text-brand)] uppercase sm:text-sm">
			Open-Access Knowledge Hub
		</p>
		<h1
			id="resources-heading"
			class="mt-3 text-3xl leading-[1.1] font-bold text-[var(--cre-text-brand)] sm:text-5xl"
		>
			Knowledge &amp; Resources
		</h1>
		<p class="mt-4 max-w-[62ch] text-base leading-relaxed text-[var(--cre-text-secondary)] sm:text-lg">
			Explore {data.publications.length} peer-reviewed papers, {data.newsletters.length} official
			newsletters, {data.reports.length} technical reports, <em>The Hindu</em> feature PDF,
			{data.echoes.length} <em>Echoes</em> field photo-stories, and {data.iecAssets.length}
			open-access IEC posters and flyers in English, Assamese, and Bodo.
		</p>
	</div>

	<dl
		class="mt-10 grid grid-cols-2 gap-6 border-t border-[var(--cre-border-default)] pt-8 sm:grid-cols-4"
	>
		<div>
			<dt class="text-xs font-semibold tracking-[0.08em] text-[var(--cre-text-secondary)] uppercase">
				Peer-Reviewed Papers
			</dt>
			<dd class="mt-1 text-3xl font-bold text-[var(--cre-text-brand)] tabular-nums">
				{data.publications.length}
			</dd>
		</div>
		<div>
			<dt class="text-xs font-semibold tracking-[0.08em] text-[var(--cre-text-secondary)] uppercase">
				Newsletters, Reports &amp; Press
			</dt>
			<dd class="mt-1 text-3xl font-bold text-[var(--cre-text-brand)] tabular-nums">
				{data.newsletters.length + data.reports.length + data.pressDocs.length}
			</dd>
		</div>
		<div>
			<dt class="text-xs font-semibold tracking-[0.08em] text-[var(--cre-text-secondary)] uppercase">
				Echoes Field Stories
			</dt>
			<dd class="mt-1 text-3xl font-bold text-[var(--cre-text-brand)] tabular-nums">
				{data.echoes.length}
			</dd>
		</div>
		<div>
			<dt class="text-xs font-semibold tracking-[0.08em] text-[var(--cre-text-secondary)] uppercase">
				Downloadable IEC Assets
			</dt>
			<dd class="mt-1 text-3xl font-bold text-[var(--cre-text-brand)] tabular-nums">
				{data.iecAssets.length}
			</dd>
		</div>
	</dl>
</Section>

<Section ground="canvas" ariaLabel="Knowledge libraries" padded={false} class="py-10 sm:py-12 md:py-14">
	<div
		role="tablist"
		aria-label="Resource libraries"
		class="flex gap-2 overflow-x-auto border-b border-[var(--cre-border-subtle)] pb-px"
	>
		{#each tabs as tab, index (tab.id)}
			<button
				bind:this={tabButtons[tab.id]}
				id={`tab-${tab.id}`}
				type="button"
				role="tab"
				aria-selected={activeTab === tab.id}
				aria-controls={`panel-${tab.id}`}
				tabindex={activeTab === tab.id ? 0 : -1}
				onclick={() => selectTab(tab.id)}
				onkeydown={(event) => handleTabKeydown(event, index)}
				class="cre-btn inline-flex min-h-[var(--cre-touch-min)] shrink-0 items-center gap-2 rounded-t-[var(--cre-radius-md)] border-b-2 px-4 py-3 text-sm font-bold whitespace-nowrap cursor-pointer {activeTab ===
				tab.id
					? 'border-[var(--cre-navy-900)] bg-[var(--cre-bg-subtle)] text-[var(--cre-text-brand)]'
					: 'border-transparent bg-transparent text-[var(--cre-text-secondary)] hover:bg-[var(--cre-bg-muted)] hover:text-[var(--cre-text-brand)]'}"
			>
				<span>{tab.label}</span>
				<span
					class="rounded-full px-2 py-0.5 text-xs font-bold tabular-nums {activeTab === tab.id
						? 'bg-[var(--cre-navy-900)] text-white'
						: 'bg-[var(--cre-bg-muted)] text-[var(--cre-text-secondary)]'}"
				>
					({tab.count})
				</span>
			</button>
		{/each}
	</div>

	<div
		id={`panel-${activeTab}`}
		role="tabpanel"
		aria-labelledby={`tab-${activeTab}`}
		tabindex="0"
		class="mt-8 focus:outline-none"
	>
		{#if activeTab === 'publications'}
			<PublicationsExplorer publications={data.publications} />
		{:else if activeTab === 'docs'}
			<EchoesAndDocs
				mode="docs"
				newsletters={data.newsletters}
				reports={data.reports}
				pressDocs={data.pressDocs}
			/>
		{:else if activeTab === 'echoes'}
			<EchoesAndDocs mode="echoes" echoes={data.echoes} />
		{:else}
			<IecLibrary assets={data.iecAssets} />
		{/if}
	</div>
</Section>

<Section ground="mist" ariaLabelledby="support-open-science-heading">
	<div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
		<div class="max-w-2xl">
			<h2
				id="support-open-science-heading"
				class="text-2xl font-bold text-[var(--cre-text-brand)] sm:text-3xl"
			>
				Support open-access One Health science
			</h2>
			<p class="mt-3 text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Every field dataset, bite-prevention poster, and peer-reviewed study helps local health
				departments and communities stop rabies at the source.
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-3">
			<Button href="/news" variant="secondary">Read latest dispatches</Button>
			<Button href="/impact" variant="primary">Review verified impact</Button>
			<Button href="/donate" variant="accent">Donate to the mission</Button>
		</div>
	</div>
</Section>
