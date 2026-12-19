<script lang="ts">
	import { Badge, Button, Modal } from '$lib/components/ui';
	import {
		IEC_REQUEST_NOTE,
		OUTREACH_LANGUAGE_NOTES,
		type IecAsset,
		type IecFormat,
		type IecLanguage
	} from '$lib/data/resources';

	interface Props {
		assets: readonly IecAsset[];
		requestNote?: string;
		requestEmail?: string;
		outreachLanguages?: readonly string[];
	}

	let {
		assets,
		requestNote = IEC_REQUEST_NOTE,
		requestEmail = OUTREACH_LANGUAGE_NOTES.requestEmail,
		outreachLanguages = OUTREACH_LANGUAGE_NOTES.allOutreachLanguages
	}: Props = $props();

	let selectedLanguage = $state<'all' | IecLanguage>('all');
	let selectedTopic = $state('all');
	let selectedFormat = $state<'all' | IecFormat>('all');
	let previewAsset = $state<IecAsset | null>(null);

	const languageCounts = $derived.by(() => {
		const counts = new Map<IecLanguage, number>();
		for (const asset of assets) {
			counts.set(asset.language, (counts.get(asset.language) ?? 0) + 1);
		}
		return Array.from(counts.entries());
	});

	const availableTopics = $derived(
		Array.from(new Set(assets.map((asset) => asset.theme))).sort((a, b) => a.localeCompare(b))
	);

	const hasActiveFilters = $derived(
		selectedLanguage !== 'all' || selectedTopic !== 'all' || selectedFormat !== 'all'
	);

	const filteredAssets = $derived(
		assets.filter((asset) => {
			if (selectedLanguage !== 'all' && asset.language !== selectedLanguage) {
				return false;
			}
			if (selectedTopic !== 'all' && asset.theme !== selectedTopic) {
				return false;
			}
			if (selectedFormat !== 'all' && asset.format !== selectedFormat) {
				return false;
			}
			return true;
		})
	);

	function resetFilters() {
		selectedLanguage = 'all';
		selectedTopic = 'all';
		selectedFormat = 'all';
	}

	function openPreview(asset: IecAsset) {
		previewAsset = asset;
	}

	function closePreview() {
		previewAsset = null;
	}

	function formatLabel(format: IecFormat): string {
		return format === 'flyer' ? 'Flyer' : 'Poster';
	}

	const formatOptions: readonly { readonly value: 'all' | IecFormat; readonly label: string }[] = [
		{ value: 'all', label: 'All formats' },
		{ value: 'poster', label: 'Posters' },
		{ value: 'flyer', label: 'Flyers' }
	];
</script>

<div class="space-y-6">
	<div
		class="space-y-4 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-4 sm:p-5"
	>
		<div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
			<div>
				<p
					class="mb-2 text-xs font-bold tracking-[0.06em] text-[var(--cre-text-secondary)] uppercase"
				>
					Filter by language
				</p>
				<div role="group" aria-label="Filter IEC assets by language" class="flex flex-wrap gap-2">
					<button
						type="button"
						aria-pressed={selectedLanguage === 'all'}
						onclick={() => (selectedLanguage = 'all')}
						class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-md)] border px-3.5 py-2 text-sm font-bold cursor-pointer {selectedLanguage ===
						'all'
							? 'border-[var(--cre-navy-900)] bg-[var(--cre-navy-900)] text-white'
							: 'border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] text-[var(--cre-text-brand)] hover:bg-[var(--cre-navy-50)]'}"
					>
						All ({assets.length})
					</button>

					{#each languageCounts as [language, count] (language)}
						<button
							type="button"
							aria-pressed={selectedLanguage === language}
							onclick={() => (selectedLanguage = language)}
							class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-md)] border px-3.5 py-2 text-sm font-bold cursor-pointer {selectedLanguage ===
							language
								? 'border-[var(--cre-navy-900)] bg-[var(--cre-navy-900)] text-white'
								: 'border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] text-[var(--cre-text-brand)] hover:bg-[var(--cre-navy-50)]'}"
						>
							{language} ({count})
						</button>
					{/each}
				</div>
			</div>

			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:items-end">
				<div class="min-w-[12rem]">
					<label
						for="iec-topic"
						class="mb-2 block text-xs font-bold tracking-[0.06em] text-[var(--cre-text-secondary)] uppercase"
					>
						Topic
					</label>
					<select
						id="iec-topic"
						bind:value={selectedTopic}
						class="min-h-[var(--cre-touch-min)] w-full rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] px-3 py-2 text-sm text-[var(--cre-text-primary)]"
					>
						<option value="all">All topics</option>
						{#each availableTopics as topic (topic)}
							<option value={topic}>{topic}</option>
						{/each}
					</select>
				</div>

				<div>
					<p
						class="mb-2 text-xs font-bold tracking-[0.06em] text-[var(--cre-text-secondary)] uppercase"
					>
						Format
					</p>
					<div role="group" aria-label="Filter IEC assets by format" class="flex flex-wrap gap-2">
						{#each formatOptions as option (option.value)}
							<button
								type="button"
								aria-pressed={selectedFormat === option.value}
								onclick={() => (selectedFormat = option.value)}
								class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-md)] border px-3 py-2 text-sm font-bold cursor-pointer {selectedFormat ===
								option.value
									? 'border-[var(--cre-teal-700)] bg-[var(--cre-teal-700)] text-white'
									: 'border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] text-[var(--cre-text-primary)] hover:bg-[var(--cre-bg-muted)]'}"
							>
								{option.label}
							</button>
						{/each}
					</div>
				</div>
			</div>
		</div>

		<div
			class="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cre-border-subtle)] pt-3.5"
		>
			<p class="text-sm font-medium text-[var(--cre-text-secondary)]" aria-live="polite">
				Showing <strong class="font-bold text-[var(--cre-text-brand)]">{filteredAssets.length}</strong>
				of <strong class="font-bold text-[var(--cre-text-brand)]">{assets.length}</strong>
				open-access IEC assets
			</p>

			{#if hasActiveFilters}
				<Button variant="ghost" size="sm" onclick={resetFilters}>Reset filters</Button>
			{/if}
		</div>
	</div>

	{#if filteredAssets.length === 0}
		<div
			class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] px-6 py-12 text-center"
		>
			<h3 class="text-lg font-bold text-[var(--cre-text-brand)]">No matching IEC materials</h3>
			<p class="mx-auto mt-2 max-w-md text-sm text-[var(--cre-text-secondary)]">
				No downloadable posters or flyers match the current language, topic, and format filters.
			</p>
			<div class="mt-5">
				<Button variant="secondary" onclick={resetFilters}>Reset filters</Button>
			</div>
		</div>
	{:else}
		<div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
			{#each filteredAssets as asset (asset.id)}
				<article
					class="cre-card-link flex h-full flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
				>
					<div class="cre-zoom-frame aspect-[3/4] w-full bg-[var(--cre-bg-muted)]">
						<img
							src={asset.fileUrl}
							alt={asset.alt}
							loading="lazy"
							decoding="async"
							class="h-full w-full object-cover object-top"
						/>
					</div>

					<div class="flex flex-1 flex-col p-4">
						<div class="flex flex-wrap items-center gap-1.5">
							<Badge variant="info">{asset.language}</Badge>
							<Badge variant={asset.format === 'flyer' ? 'teal' : 'neutral'}>
								{formatLabel(asset.format)} · {asset.theme}
							</Badge>
						</div>

						<h3 class="mt-2.5 text-sm leading-snug font-bold text-[var(--cre-text-brand)]">
							{asset.title}
						</h3>

						<div class="mt-auto flex flex-col gap-2 pt-4">
							<button
								type="button"
								onclick={() => openPreview(asset)}
								class="cre-btn inline-flex min-h-[var(--cre-touch-min)] w-full items-center justify-center rounded-[var(--cre-radius-md)] border border-[var(--cre-border-strong)] bg-[var(--cre-bg-surface)] px-3.5 py-2 text-sm font-bold text-[var(--cre-text-brand)] hover:bg-[var(--cre-navy-50)] cursor-pointer"
							>
								Preview asset
							</button>

							<a
								href={asset.fileUrl}
								download
								class="cre-btn inline-flex min-h-[var(--cre-touch-min)] w-full items-center justify-center gap-2 rounded-[var(--cre-radius-md)] bg-[var(--cre-navy-900)] px-3.5 py-2 text-sm font-bold text-white no-underline hover:bg-[var(--cre-header-blue-800)]"
							>
								<span>Download {asset.format}</span>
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
									<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
									<polyline points="7 10 12 15 17 10" />
									<line x1="12" x2="12" y1="15" y2="3" />
								</svg>
							</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	{/if}

	<aside
		aria-labelledby="iec-translation-heading"
		class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-6"
	>
		<div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
			<div class="max-w-3xl">
				<h3 id="iec-translation-heading" class="text-lg font-bold text-[var(--cre-text-brand)]">
					Multilingual Outreach &amp; Regional Translations
				</h3>
				<p class="mt-2 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
					{requestNote}
				</p>
				<p class="mt-2 text-xs font-medium text-[var(--cre-text-muted)]">
					Outreach messaging languages: {outreachLanguages.join(', ')}.
				</p>
			</div>

			<div class="shrink-0">
				<Button
					href={`mailto:${requestEmail}?subject=IEC%20Regional%20Translation%20Request`}
					variant="secondary"
				>
					Request regional translation
				</Button>
			</div>
		</div>
	</aside>
</div>

<Modal
	open={previewAsset !== null}
	title={previewAsset?.title ?? ''}
	description={previewAsset
		? `${previewAsset.language} ${formatLabel(previewAsset.format)} · ${previewAsset.theme}`
		: undefined}
	size="lg"
	onClose={closePreview}
>
	{#if previewAsset}
		<div class="space-y-4">
			<div
				class="flex justify-center overflow-hidden rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-muted)] p-3"
			>
				<img
					src={previewAsset.fileUrl}
					alt={previewAsset.alt}
					class="max-h-[60vh] w-auto rounded-[var(--cre-radius-sm)] object-contain"
				/>
			</div>

			<div class="flex flex-wrap items-center justify-end gap-3">
				<Button variant="secondary" onclick={closePreview}>Close preview</Button>
				<a
					href={previewAsset.fileUrl}
					download
					class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center justify-center gap-2 rounded-[var(--cre-radius-md)] bg-[var(--cre-navy-900)] px-5 py-2.5 text-sm font-bold text-white no-underline hover:bg-[var(--cre-header-blue-800)]"
				>
					<span>Download {previewAsset.format}</span>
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
						<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
						<polyline points="7 10 12 15 17 10" />
						<line x1="12" x2="12" y1="15" y2="3" />
					</svg>
				</a>
			</div>
		</div>
	{/if}
</Modal>
