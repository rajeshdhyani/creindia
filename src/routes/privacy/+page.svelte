<script lang="ts">
	import { Button, Section } from '$lib/components/ui';
	import { SITE_INFO } from '$lib/config/site';
	import { PRIVACY_EFFECTIVE_DATE, PRIVACY_SECTIONS } from '$lib/data/conversion';
</script>

<svelte:head>
	<title>Privacy, Data Ethics &amp; Donor Transparency — CreIndia</title>
	<meta
		name="description"
		content="Plain-English Privacy, Data Ethics & Donor Transparency Policy for JH CreIndia Foundation covering website enquiries, UPI donor privacy, and One Health field research ethics."
	/>
	<meta
		property="og:title"
		content="Privacy, Data Ethics &amp; Donor Transparency — CreIndia"
	/>
	<meta
		property="og:description"
		content="How JH CreIndia Foundation collects, safeguards, and handles enquiry data, UPI donation acknowledgements, and One Health field records."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://CREIndia.org/privacy" />
	<link rel="canonical" href="https://CREIndia.org/privacy" />
</svelte:head>

<Section ground="mist" ariaLabelledby="privacy-hero-heading" padded={false} class="py-14 md:py-20">
	<div class="max-w-3xl" data-enter>
		<p class="text-xs font-bold uppercase tracking-[0.12em] text-[var(--cre-text-brand)] sm:text-sm">
			{SITE_INFO.legalName} · Section 8 Non-Profit
		</p>
		<h1
			id="privacy-hero-heading"
			class="mt-4 text-3xl font-bold leading-[1.1] text-[var(--cre-text-brand)] sm:text-5xl"
		>
			Privacy, data ethics and donor transparency
		</h1>
		<p class="mt-5 max-w-[62ch] text-base leading-relaxed text-[var(--cre-text-secondary)] sm:text-lg">
			How <strong>{SITE_INFO.legalName}</strong> handles website enquiries, donor acknowledgements,
			and One Health field research data with openness and respect.
		</p>
		<p class="mt-4 text-sm font-semibold text-[var(--cre-text-secondary)]">
			Effective date: {PRIVACY_EFFECTIVE_DATE}
		</p>
	</div>
</Section>

<Section ground="canvas" ariaLabel="Policy details">
	<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
		<div class="lg:col-span-4">
			<nav
				aria-label="On this page"
				class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-6 lg:sticky lg:top-24"
			>
				<h2 class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
					On this page
				</h2>
				<ul class="mt-3 space-y-1">
					{#each PRIVACY_SECTIONS as section (section.id)}
						<li>
							<a
								href="#{section.id}"
								class="flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-sm)] px-2 text-sm font-medium text-[var(--cre-text-link)] underline-offset-4 transition-colors hover:bg-[var(--cre-bg-surface)] hover:underline"
							>
								{section.title}
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		</div>

		<div class="max-w-prose space-y-8 lg:col-span-8">
			{#each PRIVACY_SECTIONS as section (section.id)}
				<section
					id={section.id}
					aria-labelledby="{section.id}-heading"
					class="scroll-mt-24 border-b border-[var(--cre-border-subtle)] pb-8 last:border-b-0 last:pb-0"
				>
					<h2
						id="{section.id}-heading"
						class="text-2xl font-bold leading-snug text-[var(--cre-text-brand)]"
					>
						{section.title}
					</h2>

					<div class="mt-4 space-y-4 text-base leading-relaxed text-[var(--cre-text-secondary)]">
						{#each section.paragraphs as paragraph}
							<p>{paragraph}</p>
						{/each}
					</div>

					{#if section.bullets && section.bullets.length > 0}
						<ul
							class="mt-4 list-disc space-y-2.5 pl-6 text-base leading-relaxed text-[var(--cre-text-secondary)]"
						>
							{#each section.bullets as bullet}
								<li>{bullet}</li>
							{/each}
						</ul>
					{/if}
				</section>
			{/each}
		</div>
	</div>
</Section>

<Section ground="mist" ariaLabelledby="privacy-rights-heading">
	<div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
		<div class="max-w-2xl">
			<h2
				id="privacy-rights-heading"
				class="text-2xl font-bold leading-snug text-[var(--cre-text-brand)] sm:text-3xl"
			>
				Questions or data requests
			</h2>
			<p class="mt-3 text-base leading-relaxed text-[var(--cre-text-secondary)]">
				To request access to, correction of, or deletion of your personal contact details, or to ask
				about donor receipts and statutory records, email
				<a
					href={SITE_INFO.emailHref}
					class="cre-link font-semibold text-[var(--cre-text-link)]"
				>
					{SITE_INFO.email}
				</a>.
			</p>
		</div>

		<div class="flex flex-wrap gap-3">
			<Button href="/contact" variant="primary">Contact CreIndia</Button>
			<Button href="/donate" variant="accent">Donate to the mission</Button>
		</div>
	</div>
</Section>
