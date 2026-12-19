<script lang="ts">
	import { Badge, Button, Modal } from '$lib/components/ui';
	import type {
		EchoesStory,
		NewsletterIssue,
		PressFeature,
		TechnicalReport
	} from '$lib/data/resources';

	interface Props {
		mode: 'docs' | 'echoes';
		newsletters?: readonly NewsletterIssue[];
		reports?: readonly TechnicalReport[];
		pressDocs?: readonly PressFeature[];
		echoes?: readonly EchoesStory[];
	}

	let {
		mode,
		newsletters = [],
		reports = [],
		pressDocs = [],
		echoes = []
	}: Props = $props();

	let activeStory = $state<EchoesStory | null>(null);

	function openStory(story: EchoesStory) {
		activeStory = story;
	}

	function closeStory() {
		activeStory = null;
	}
</script>

{#if mode === 'docs'}
	<div class="space-y-14">
		<section id="newsletters" aria-labelledby="newsletters-heading" class="scroll-mt-24">
			<div class="max-w-3xl">
				<h2
					id="newsletters-heading"
					class="text-2xl font-bold tracking-[-0.015em] text-[var(--cre-text-brand)] sm:text-3xl"
				>
					Views &amp; Voices &amp; News &amp; Views Newsletters
				</h2>
				<p class="mt-2 text-base leading-relaxed text-[var(--cre-text-secondary)]">
					{newsletters.length} verified editions documenting field vaccination campaigns,
					institutional partnerships, conferences, and team reflections from August 2025 through
					September 2026.
				</p>
			</div>

			<div class="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
				{#each newsletters as item (item.id)}
					<article
						class="cre-card-link flex h-full flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] sm:flex-row"
					>
						<div class="cre-zoom-frame w-full shrink-0 bg-[var(--cre-bg-muted)] sm:w-44">
							<img
								src={item.thumbnailUrl}
								alt={item.thumbnailAlt}
								loading="lazy"
								decoding="async"
								class="aspect-[3/4] h-full w-full object-cover object-top"
							/>
						</div>

						<div class="flex flex-1 flex-col p-5">
							<div class="flex flex-wrap items-center gap-2">
								<Badge variant="info">Issue {String(item.issueNumber).padStart(2, '0')}</Badge>
								<time
									datetime={item.isoDate}
									class="text-xs font-semibold text-[var(--cre-text-muted)]"
								>
									{item.dateDisplay}
								</time>
							</div>

							<h3 class="mt-2.5 text-lg leading-snug font-bold text-[var(--cre-text-brand)]">
								{item.title}
							</h3>

							<ul
								class="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[var(--cre-text-secondary)]"
							>
								{#each item.highlights as highlight}
									<li>{highlight}</li>
								{/each}
							</ul>

							<div class="mt-auto pt-5">
								<Button href={item.pdfUrl} variant="primary" size="sm" target="_blank">
									Download issue PDF
									<span class="sr-only"> (opens in a new tab)</span>
								</Button>
							</div>
						</div>
					</article>
				{/each}
			</div>
		</section>

		<section
			id="reports"
			aria-labelledby="reports-heading"
			class="scroll-mt-24 border-t border-[var(--cre-border-subtle)] pt-12"
		>
			<div class="max-w-3xl">
				<h2
					id="reports-heading"
					class="text-2xl font-bold tracking-[-0.015em] text-[var(--cre-text-brand)] sm:text-3xl"
				>
					Technical Reports, Communiqués &amp; Featured Press
				</h2>
				<p class="mt-2 text-base leading-relaxed text-[var(--cre-text-secondary)]">
					Seminar proceedings, educator workshop documentation, campaign reports, and national
					investigative press coverage available as direct PDF downloads.
				</p>
			</div>

			<div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
				{#each reports as report (report.id)}
					<article
						class="cre-card-link flex h-full flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
					>
						<div class="cre-zoom-frame aspect-[3/4] w-full bg-[var(--cre-bg-muted)]">
							<img
								src={report.thumbnailUrl}
								alt={report.thumbnailAlt}
								loading="lazy"
								decoding="async"
								class="h-full w-full object-cover object-top"
							/>
						</div>

						<div class="flex flex-1 flex-col p-5">
							<div class="flex flex-wrap items-center gap-2">
								<Badge variant="teal">{report.typeLabel}</Badge>
								<time
									datetime={report.isoDate}
									class="text-xs font-semibold text-[var(--cre-text-muted)]"
								>
									{report.dateDisplay}
								</time>
							</div>

							<h3 class="mt-2.5 text-base leading-snug font-bold text-[var(--cre-text-brand)]">
								{report.title}
							</h3>

							<p class="mt-2.5 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
								{report.summary}
							</p>

							<div class="mt-auto pt-5">
								<Button href={report.pdfUrl} variant="primary" size="sm" target="_blank">
									Download report PDF
									<span class="sr-only"> (opens in a new tab)</span>
								</Button>
							</div>
						</div>
					</article>
				{/each}
			</div>

			{#if pressDocs.length > 0}
				<div class="mt-8 space-y-4">
					{#each pressDocs as press (press.id)}
						<article
							class="flex flex-col gap-5 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-6 md:flex-row md:items-center md:justify-between"
						>
							<div class="max-w-3xl">
								<div class="flex flex-wrap items-center gap-2">
									<Badge variant="warning">Featured Press · {press.publication}</Badge>
									<time
										datetime={press.isoDate}
										class="text-xs font-semibold text-[var(--cre-text-muted)]"
									>
										{press.dateDisplay}
									</time>
								</div>

								<h3 class="mt-2.5 text-lg leading-snug font-bold text-[var(--cre-text-brand)]">
									{press.title}
								</h3>

								<p class="mt-1 text-xs font-semibold text-[var(--cre-text-muted)]">
									By {press.authors}
								</p>

								<p class="mt-2.5 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
									{press.summary}
								</p>
							</div>

							<div class="shrink-0">
								<Button href={press.pdfUrl} variant="primary" target="_blank">
									Read press PDF
									<span class="sr-only"> (opens in a new tab)</span>
								</Button>
							</div>
						</article>
					{/each}
				</div>
			{/if}
		</section>
	</div>
{:else}
	<section aria-labelledby="echoes-heading">
		<div class="max-w-3xl">
			<h2
				id="echoes-heading"
				class="text-2xl font-bold tracking-[-0.015em] text-[var(--cre-text-brand)] sm:text-3xl"
			>
				Echoes — One Photo, One Story
			</h2>
			<p class="mt-2 text-base leading-relaxed text-[var(--cre-text-secondary)]">
				{echoes.length} field photographs and reflections from researchers, veterinarians, and
				volunteers observing daily coexistence between people, animals, and shared landscapes.
			</p>
		</div>

		<div class="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each echoes as story (story.id)}
				<article
					class="cre-card-link flex h-full flex-col overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
				>
					<div class="cre-zoom-frame aspect-[4/3] w-full bg-[var(--cre-bg-muted)]">
						<img
							src={story.imageUrl}
							alt={story.imageAlt}
							loading="lazy"
							decoding="async"
							class="h-full w-full object-cover"
						/>
					</div>

					<div class="flex flex-1 flex-col p-5">
						<div>
							<Badge variant="teal">{story.location}</Badge>
						</div>

						<h3 class="mt-2.5 text-lg leading-snug font-bold text-[var(--cre-text-brand)]">
							{story.title}
						</h3>

						<p class="mt-1 text-xs font-semibold text-[var(--cre-text-muted)]">
							By {story.author}
						</p>

						<p class="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
							{story.excerpt}
						</p>

						<div class="mt-auto pt-5">
							<Button variant="secondary" size="sm" onclick={() => openStory(story)}>
								Read field story
							</Button>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<Modal
		open={activeStory !== null}
		title={activeStory?.title ?? ''}
		description={activeStory ? `By ${activeStory.author} · ${activeStory.location}` : undefined}
		size="lg"
		onClose={closeStory}
	>
		{#if activeStory}
			<div class="space-y-5">
				<div
					class="overflow-hidden rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-muted)]"
				>
					<img
						src={activeStory.imageUrl}
						alt={activeStory.imageAlt}
						class="max-h-[55vh] w-full object-contain"
					/>
				</div>

				<p class="text-base leading-relaxed text-[var(--cre-text-primary)]">
					{activeStory.excerpt}
				</p>

				<div class="flex justify-end">
					<Button variant="secondary" onclick={closeStory}>Close story</Button>
				</div>
			</div>
		{/if}
	</Modal>
{/if}
