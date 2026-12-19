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
	class="relative isolate flex min-h-[calc(100svh-4.45rem)] items-center overflow-hidden bg-[var(--cre-navy-950)] text-white"
>
	<img
		src={heroImageUrl}
		alt={heroImageAlt}
		fetchpriority="high"
		decoding="async"
		class="absolute inset-0 -z-20 h-full w-full object-cover object-[center_68%]"
	/>

	<div
		aria-hidden="true"
		class="absolute inset-0 -z-10 bg-[color-mix(in_srgb,var(--cre-navy-900)_46.75%,transparent)] lg:bg-[linear-gradient(90deg,color-mix(in_srgb,var(--cre-navy-900)_61.2%,transparent)_0%,color-mix(in_srgb,var(--cre-navy-900)_42.5%,transparent)_58%,color-mix(in_srgb,var(--cre-navy-900)_21.25%,transparent)_100%)]"
	></div>

	<div class="cre-container py-14 sm:py-16 md:py-20">
		<div class="max-w-2xl" data-enter>
			<p
				class="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] text-[#DBE9F8] uppercase sm:text-sm"
			>
				<span
					aria-hidden="true"
					class="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--cre-green-400)]"
				></span>
				<span>Section 8 Non-Profit · DBT Wellcome Trust India Alliance Fellow</span>
			</p>

			<h1
				id="hero-heading"
				class="mt-4 text-3xl leading-[1.08] font-bold tracking-[-0.025em] text-white sm:text-5xl lg:text-[3.5rem]"
			>
				Stopping rabies at the source — where animals, people, and ecosystems meet.
			</h1>

			<p class="mt-5 max-w-[58ch] text-base leading-relaxed text-[#EFF5FC] sm:text-lg">
				JH CreIndia Foundation turns One Health evidence — the connected health of people, animals,
				and the environment — into vaccination, surveillance, and community action across India.
			</p>

			<p
				class="mt-6 max-w-[56ch] border-l-2 border-[var(--cre-saffron-500)] pl-4 text-sm leading-relaxed font-medium text-[#DBE9F8] sm:text-base"
			>
				{primaryFact}
			</p>

			<div class="mt-8 flex flex-wrap items-center gap-4">
				<Button href="/donate" variant="accent" size="lg">Donate to the mission</Button>
				<Button
					href="/get-involved#partner"
					variant="ghost"
					size="lg"
					class="border-white/60! text-white! hover:bg-white/10!"
				>
					Partner with us
				</Button>
			</div>
		</div>
	</div>
</section>
