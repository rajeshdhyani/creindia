<script lang="ts">
	import { Button } from '$lib/components/ui';

	interface Props {
		heroImageUrl?: string;
		heroImageAlt?: string;
		primaryFact?: string;
	}

	let {
		heroImageUrl = '/media/banner/3.jpeg',
		heroImageAlt = 'Three free-roaming dogs resting along a hillside embankment overlooking a green community settlement in Northeast India',
		primaryFact = '1,325 free-roaming and community dogs vaccinated with 100% GPS and QR tracking across 4 Indian states.'
	}: Props = $props();
</script>

<section
	aria-labelledby="hero-heading"
	class="bg-[var(--cre-bg-subtle)] text-[var(--cre-text-primary)]"
>
	<div
		class="cre-container grid min-h-[calc(100svh-4.45rem)] grid-cols-1 items-center gap-10 py-12 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:py-16"
	>
		<div class="max-w-2xl lg:col-span-7" data-enter>
			<p
				class="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] text-[var(--cre-text-brand)] uppercase sm:text-sm"
			>
				<span
					aria-hidden="true"
					class="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--cre-green-400)]"
				></span>
				<span>Section 8 Non-Profit · DBT Wellcome Trust India Alliance Fellow</span>
			</p>

			<h1
				id="hero-heading"
				class="mt-4 text-3xl leading-[1.08] font-bold text-[var(--cre-text-brand)] sm:text-5xl lg:text-[3.5rem]"
			>
				Stopping rabies at the source - where animals, people, and ecosystems meet.
			</h1>

			<p class="mt-5 max-w-[58ch] text-base leading-relaxed text-[var(--cre-text-secondary)] sm:text-lg">
				CREIndia turns One Health evidence into the connected health of people, animals,
				and the environment into vaccination, surveillance, and community action across India.
			</p>

			<p
				class="mt-6 max-w-[56ch] border-l-2 border-[var(--cre-saffron-600)] bg-[var(--cre-saffron-50)] py-3 pl-4 text-sm leading-relaxed font-medium text-[var(--cre-text-primary)] sm:text-base"
			>
				{primaryFact}
			</p>

			<div class="mt-8 flex flex-wrap items-center gap-4">
				<Button href="/donate" variant="accent" size="lg">Donate to the mission</Button>
				<Button
					href="/get-involved#partner"
					variant="secondary"
					size="lg"
				>
					Partner with us
				</Button>
			</div>
		</div>

		<div class="lg:col-span-5">
			<img
				src={heroImageUrl}
				alt={heroImageAlt}
				fetchpriority="high"
				decoding="async"
				class="aspect-[4/3] w-full rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] object-cover object-[center_68%] shadow-[var(--cre-shadow-card)] lg:aspect-[4/5]"
			/>
		</div>
	</div>
</section>
