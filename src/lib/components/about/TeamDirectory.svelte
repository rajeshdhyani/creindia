<script lang="ts">
	import { Badge, Button, Modal } from '$lib/components/ui';
	import type { TeamGroup, TeamMember } from '$lib/data/team';

	type FilterId = 'all' | 'leadership' | 'advisory' | 'core' | 'alumni';
	type BadgeVariant = 'neutral' | 'success' | 'info' | 'warning' | 'error' | 'teal';

	interface Props {
		members: readonly TeamMember[];
	}

	let { members }: Props = $props();

	const uid = $props.id();
	const searchId = `${uid}-search`;
	const panelId = `${uid}-panel`;

	let activeFilter = $state<FilterId>('all');
	let searchQuery = $state('');
	let selectedMember = $state<TeamMember | null>(null);
	let tabRefs = $state<(HTMLButtonElement | null)[]>([]);

	function getFilterCategory(group: TeamGroup): Exclude<FilterId, 'all'> {
		switch (group) {
			case 'leadership':
				return 'leadership';
			case 'advisory':
				return 'advisory';
			case 'core-research':
			case 'core-field':
			case 'digital-editorial':
				return 'core';
			case 'alumni':
				return 'alumni';
		}
	}

	function getGroupDisplayLabel(group: TeamGroup): string {
		switch (group) {
			case 'leadership':
				return 'Leadership';
			case 'advisory':
				return 'Advisory Board';
			case 'core-research':
				return 'Core Research';
			case 'core-field':
				return 'Core Field';
			case 'digital-editorial':
				return 'Digital & Editorial';
			case 'alumni':
				return 'Alumni';
		}
	}

	function getBadgeVariant(group: TeamGroup): BadgeVariant {
		switch (group) {
			case 'leadership':
				return 'info';
			case 'advisory':
				return 'teal';
			case 'core-research':
			case 'core-field':
				return 'success';
			case 'digital-editorial':
				return 'info';
			case 'alumni':
				return 'neutral';
		}
	}

	function isValidPhoto(photoUrl: string | null | undefined): photoUrl is string {
		if (!photoUrl) return false;
		const normalized = photoUrl.trim().toLowerCase();
		if (!normalized) return false;
		if (normalized.includes('no photo.jpeg')) return false;
		if (normalized.endsWith('.heic')) return false;
		return true;
	}

	function getSafeEmail(member: TeamMember): string | undefined {
		if (!member.email) return undefined;
		if (
			member.slug === 'hridi-dutta' &&
			member.email.trim().toLowerCase() === 'parimala@creindia.org'
		) {
			return undefined;
		}
		return member.email;
	}

	function getMonogramTone(member: TeamMember): string {
		return member.group === 'advisory' || member.group === 'core-field'
			? 'bg-[var(--cre-teal-800)]'
			: 'bg-[var(--cre-navy-900)]';
	}

	const tabs = $derived([
		{ id: 'all' as FilterId, label: 'All', count: members.length },
		{
			id: 'leadership' as FilterId,
			label: 'Leadership',
			count: members.filter((m) => getFilterCategory(m.group) === 'leadership').length
		},
		{
			id: 'advisory' as FilterId,
			label: 'Advisory Board',
			count: members.filter((m) => getFilterCategory(m.group) === 'advisory').length
		},
		{
			id: 'core' as FilterId,
			label: 'Core Team',
			count: members.filter((m) => getFilterCategory(m.group) === 'core').length
		},
		{
			id: 'alumni' as FilterId,
			label: 'Alumni',
			count: members.filter((m) => getFilterCategory(m.group) === 'alumni').length
		}
	]);

	const activeTabLabel = $derived(
		tabs.find((tab) => tab.id === activeFilter)?.label ?? 'All'
	);

	const normalizedQuery = $derived(searchQuery.trim().toLowerCase());

	const filteredMembers = $derived.by(() => {
		return members.filter((member) => {
			if (activeFilter !== 'all' && getFilterCategory(member.group) !== activeFilter) {
				return false;
			}
			if (!normalizedQuery) return true;
			const haystack = [
				member.name,
				member.role,
				member.specialty,
				member.bio,
				getGroupDisplayLabel(member.group),
				...member.highlights
			]
				.join(' ')
				.toLowerCase();
			return haystack.includes(normalizedQuery);
		});
	});

	const hasActiveFilters = $derived(activeFilter !== 'all' || normalizedQuery.length > 0);

	const selectedSafeEmail = $derived(selectedMember ? getSafeEmail(selectedMember) : undefined);

	function selectTab(id: FilterId, index: number) {
		activeFilter = id;
		tabRefs[index]?.focus();
	}

	function handleTabKeydown(event: KeyboardEvent, index: number) {
		const lastIndex = tabs.length - 1;
		let nextIndex = -1;

		switch (event.key) {
			case 'ArrowRight':
				nextIndex = index === lastIndex ? 0 : index + 1;
				break;
			case 'ArrowLeft':
				nextIndex = index === 0 ? lastIndex : index - 1;
				break;
			case 'Home':
				nextIndex = 0;
				break;
			case 'End':
				nextIndex = lastIndex;
				break;
			default:
				return;
		}

		event.preventDefault();
		const nextTab = tabs[nextIndex];
		if (nextTab) {
			selectTab(nextTab.id, nextIndex);
		}
	}

	function resetFilters() {
		activeFilter = 'all';
		searchQuery = '';
	}
</script>

<div class="mt-10">
	<div class="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
		<div
			role="tablist"
			aria-label="Filter team by group"
			class="flex flex-wrap gap-2"
		>
			{#each tabs as tab, index (tab.id)}
				{@const isSelected = activeFilter === tab.id}
				<button
					bind:this={tabRefs[index]}
					id="{uid}-tab-{tab.id}"
					type="button"
					role="tab"
					aria-selected={isSelected}
					aria-controls={panelId}
					tabindex={isSelected ? 0 : -1}
					onclick={() => (activeFilter = tab.id)}
					onkeydown={(e) => handleTabKeydown(e, index)}
					class={[
						'cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 rounded-[var(--cre-radius-md)] border px-4 py-2 text-sm font-bold cursor-pointer',
						isSelected
							? 'border-[var(--cre-navy-900)] bg-[var(--cre-navy-900)] text-white'
							: 'border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] text-[var(--cre-text-brand)] hover:border-[var(--cre-navy-900)] hover:bg-[var(--cre-navy-50)]'
					].join(' ')}
				>
					<span>{tab.label}</span>
					<span
						class={[
							'inline-flex min-w-[1.5rem] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-bold leading-none',
							isSelected
								? 'bg-white/20 text-white'
								: 'bg-[var(--cre-bg-muted)] text-[var(--cre-text-secondary)]'
						].join(' ')}
					>
						{tab.count}
					</span>
				</button>
			{/each}
		</div>

		<div class="w-full lg:max-w-xs">
			<label
				for={searchId}
				class="mb-1.5 block text-xs font-bold uppercase tracking-[0.06em] text-[var(--cre-text-secondary)]"
			>
				Search team directory
			</label>
			<input
				id={searchId}
				type="search"
				bind:value={searchQuery}
				placeholder="Name, role, or expertise..."
				class="min-h-[var(--cre-touch-min)] w-full rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] px-3.5 py-2 text-sm text-[var(--cre-text-primary)] placeholder:text-[var(--cre-text-muted)] focus:border-[var(--cre-navy-900)]"
			/>
		</div>
	</div>

	<div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--cre-border-subtle)] pb-4">
		<p
			aria-live="polite"
			aria-atomic="true"
			class="text-sm font-medium text-[var(--cre-text-secondary)]"
		>
			Showing <span class="font-bold text-[var(--cre-text-primary)]">{filteredMembers.length}</span>
			of {members.length} profiles
			{#if activeFilter !== 'all'}
				in {activeTabLabel}
			{/if}
			{#if normalizedQuery}
				matching &ldquo;{searchQuery.trim()}&rdquo;
			{/if}
		</p>

		{#if hasActiveFilters}
			<button
				type="button"
				onclick={resetFilters}
				class="cre-link min-h-[var(--cre-touch-min)] cursor-pointer bg-transparent px-1 text-sm font-bold text-[var(--cre-text-link)]"
			>
				Clear filters
			</button>
		{/if}
	</div>

	<div
		id={panelId}
		role="tabpanel"
		aria-labelledby="{uid}-tab-{activeFilter}"
		tabindex="0"
		class="mt-8 focus:outline-none"
	>
		{#if filteredMembers.length === 0}
			<div
				class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] px-6 py-12 text-center"
			>
				<h3 class="text-lg font-bold text-[var(--cre-text-brand)]">
					No matching team profiles found
				</h3>
				<p class="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--cre-text-secondary)]">
					No members match the selected group and search query. Reset the filters to browse all
					{members.length} team and alumni profiles.
				</p>
				<div class="mt-6">
					<Button variant="secondary" onclick={resetFilters}>
						Reset directory filters
					</Button>
				</div>
			</div>
		{:else}
			<ul class="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
				{#each filteredMembers as member (member.slug)}
					<li
						class="cre-card-link flex h-full flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
					>
						<div class="cre-zoom-frame aspect-[4/3] w-full bg-[var(--cre-navy-50)]">
							{#if isValidPhoto(member.photoUrl)}
								<img
									src={member.photoUrl}
									alt={member.photoAlt ?? `Portrait of ${member.name}`}
									loading="lazy"
									class="h-full w-full object-cover object-top"
								/>
							{:else}
								<div
									aria-hidden="true"
									class="relative flex h-full w-full items-center justify-center {getMonogramTone(member)} text-white"
								>
									<span class="absolute inset-x-0 bottom-0 h-1.5 bg-[var(--cre-saffron-500)]"></span>
									<span class="text-5xl font-bold tracking-[0.06em]">
										{member.initials}
									</span>
								</div>
							{/if}
						</div>

						<div class="flex flex-1 flex-col p-5">
							<div class="flex items-center gap-2">
								<Badge variant={getBadgeVariant(member.group)}>
									{getGroupDisplayLabel(member.group)}
								</Badge>
							</div>

							<h3 class="mt-3 text-lg font-bold leading-snug text-[var(--cre-text-brand)]">
								{member.name}
							</h3>
							<p class="mt-1 text-sm font-semibold text-[var(--cre-text-primary)]">
								{member.role}
							</p>
							<p class="mt-0.5 text-sm text-[var(--cre-text-secondary)]">
								{member.specialty}
							</p>

							<p class="mt-3 line-clamp-2 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
								{member.bio}
							</p>

							<div class="mt-auto pt-5">
								<Button
									variant="secondary"
									size="sm"
									fullWidth
									ariaLabel="View full profile of {member.name}"
									onclick={() => (selectedMember = member)}
								>
									View full profile
								</Button>
							</div>
						</div>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</div>

<Modal
	open={selectedMember !== null}
	title={selectedMember?.name ?? ''}
	description={selectedMember ? `${selectedMember.role} · ${selectedMember.specialty}` : undefined}
	size="lg"
	onClose={() => (selectedMember = null)}
>
	{#if selectedMember}
		<div class="max-h-[72vh] overflow-y-auto pr-1">
			<div class="grid grid-cols-1 gap-6 sm:grid-cols-[12rem_1fr]">
				<div
					class="aspect-[4/3] w-full overflow-hidden rounded-[var(--cre-radius-md)] bg-[var(--cre-navy-50)] sm:aspect-square"
				>
					{#if isValidPhoto(selectedMember.photoUrl)}
						<img
							src={selectedMember.photoUrl}
							alt={selectedMember.photoAlt ?? `Portrait of ${selectedMember.name}`}
							class="h-full w-full object-cover object-top"
						/>
					{:else}
						<div
							aria-hidden="true"
							class="relative flex h-full w-full items-center justify-center {getMonogramTone(selectedMember)} text-white"
						>
							<span class="absolute inset-x-0 bottom-0 h-1.5 bg-[var(--cre-saffron-500)]"></span>
							<span class="text-4xl font-bold tracking-[0.06em]">
								{selectedMember.initials}
							</span>
						</div>
					{/if}
				</div>

				<div class="min-w-0">
					<div class="flex flex-wrap items-center gap-2">
						<Badge variant={getBadgeVariant(selectedMember.group)}>
							{getGroupDisplayLabel(selectedMember.group)}
						</Badge>
						<span class="text-xs font-semibold text-[var(--cre-text-muted)]">
							{selectedMember.isCurrent ? 'Current team' : 'Project alumni'}
						</span>
					</div>

					<p class="mt-4 text-sm leading-relaxed text-[var(--cre-text-primary)]">
						{selectedMember.bio}
					</p>
				</div>
			</div>

			{#if selectedMember.highlights.length > 0}
				<div class="mt-6 border-t border-[var(--cre-border-subtle)] pt-5">
					<h3 class="text-sm font-bold uppercase tracking-[0.06em] text-[var(--cre-text-brand)]">
						Credentials &amp; Experience
					</h3>
					<ul class="mt-3 space-y-2 pl-5 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						{#each selectedMember.highlights as item (item)}
							<li class="list-disc">{item}</li>
						{/each}
					</ul>
				</div>
			{/if}

			{#if selectedSafeEmail || selectedMember.linkedinUrl || selectedMember.twitterUrl}
				<div class="mt-6 border-t border-[var(--cre-border-subtle)] pt-5">
					<h3 class="text-sm font-bold uppercase tracking-[0.06em] text-[var(--cre-text-brand)]">
						Contact &amp; Profiles
					</h3>
					<div class="mt-3 flex flex-wrap gap-3">
						{#if selectedSafeEmail}
							<a
								href="mailto:{selectedSafeEmail}"
								class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] px-3.5 py-2 text-sm font-bold text-[var(--cre-text-brand)] no-underline hover:border-[var(--cre-navy-900)] hover:bg-[var(--cre-navy-50)]"
							>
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
									<rect width="20" height="16" x="2" y="4" rx="2" />
									<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
								</svg>
								<span>{selectedSafeEmail}</span>
							</a>
						{/if}

						{#if selectedMember.linkedinUrl}
							<a
								href={selectedMember.linkedinUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] px-3.5 py-2 text-sm font-bold text-[var(--cre-text-brand)] no-underline hover:border-[var(--cre-navy-900)] hover:bg-[var(--cre-navy-50)]"
							>
								<span>LinkedIn profile</span>
								<span class="sr-only"> (opens in a new tab)</span>
							</a>
						{/if}

						{#if selectedMember.twitterUrl}
							<a
								href={selectedMember.twitterUrl}
								target="_blank"
								rel="noopener noreferrer"
								class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] px-3.5 py-2 text-sm font-bold text-[var(--cre-text-brand)] no-underline hover:border-[var(--cre-navy-900)] hover:bg-[var(--cre-navy-50)]"
							>
								<span>X profile</span>
								<span class="sr-only"> (opens in a new tab)</span>
							</a>
						{/if}
					</div>
				</div>
			{/if}
		</div>
	{/if}
</Modal>
