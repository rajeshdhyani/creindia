<script lang="ts">
	import { Button, Section } from '$lib/components/ui';
	import { NEWSLETTERS } from '$lib/data';
</script>

<Section ground="sand" id="get-involved" ariaLabelledby="get-involved-heading">
	<div class="max-w-3xl">
		<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
			Get Involved
		</p>
		<h2
			id="get-involved-heading"
			class="mt-3 text-3xl font-bold leading-[1.15] tracking-tight md:text-4xl"
		>
			Help protect communities and free-roaming dogs.
		</h2>
		<p class="mt-4 max-w-[65ch] text-base leading-[1.6] text-[var(--cre-text-secondary)] md:text-lg">
			Whether you are an individual supporter, a veterinary or public-health volunteer, or an
			institutional CSR partner, your support expands rabies prevention where it is needed most.
		</p>
	</div>

	<div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
		<!-- Donate -->
		<article
			class="flex h-full flex-col rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6 md:p-7"
		>
			<div
				class="inline-flex h-11 w-11 items-center justify-center rounded-[var(--cre-radius-md)] bg-[var(--cre-saffron-500)] text-[var(--cre-ink-900)]"
				aria-hidden="true"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="22"
					height="22"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path
						d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
					/>
				</svg>
			</div>
			<p class="mt-5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--cre-text-muted)]">
				Support field vaccination
			</p>
			<h3 class="mt-1.5 text-2xl font-bold leading-snug text-[var(--cre-text-primary)]">Donate</h3>
			<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
				Fund mass anti-rabies vaccination, school education workshops, and multilingual IEC
				materials through JH CreIndia Foundation — a Section 8 non-profit eligible for tax
				exemption under applicable Indian law.
			</p>
			<div class="mt-auto pt-6">
				<Button href="/donate" variant="accent" fullWidth>Donate to the mission</Button>
			</div>
		</article>

		<!-- Volunteer -->
		<article
			class="flex h-full flex-col rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6 md:p-7"
		>
			<div
				class="inline-flex h-11 w-11 items-center justify-center rounded-[var(--cre-radius-md)] bg-[var(--cre-green-700)] text-white"
				aria-hidden="true"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="22"
					height="22"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
					<circle cx="9" cy="7" r="4" />
					<path d="M22 21v-2a4 4 0 0 0-3-3.87" />
					<path d="M16 3.13a4 4 0 0 1 0 7.75" />
				</svg>
			</div>
			<p class="mt-5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--cre-text-muted)]">
				Join field &amp; research teams
			</p>
			<h3 class="mt-1.5 text-2xl font-bold leading-snug text-[var(--cre-text-primary)]">
				Volunteer
			</h3>
			<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
				Veterinary students, public-health interns, educators, and community volunteers contribute
				across field districts in Assam, translation efforts, and digital outreach programmes.
			</p>
			<div class="mt-auto pt-6">
				<Button href="/get-involved#volunteer" variant="secondary" fullWidth>
					Apply to volunteer
				</Button>
			</div>
		</article>

		<!-- Partner / CSR -->
		<article
			class="flex h-full flex-col rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6 md:p-7"
		>
			<div
				class="inline-flex h-11 w-11 items-center justify-center rounded-[var(--cre-radius-md)] bg-[var(--cre-navy-900)] text-white"
				aria-hidden="true"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="22"
					height="22"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
					<path d="m9 12 2 2 4-4" />
				</svg>
			</div>
			<p class="mt-5 text-xs font-bold uppercase tracking-[0.08em] text-[var(--cre-text-muted)]">
				Collaborate at district scale
			</p>
			<h3 class="mt-1.5 text-2xl font-bold leading-snug text-[var(--cre-text-primary)]">
				Partner / CSR
			</h3>
			<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
				Municipal governments, universities, foundations, and CSR teams work with us to scale
				evidence-based One Health rabies elimination, surveillance training, and enumeration.
			</p>
			<div class="mt-auto pt-6">
				<Button href="/get-involved#partner" variant="primary" fullWidth>
					Discuss a partnership
				</Button>
			</div>
		</article>
	</div>

	<div
		class="mt-10 flex flex-col gap-4 border-t border-[var(--cre-border-default)]/50 pt-8 sm:flex-row sm:items-center sm:justify-between"
	>
		<p class="text-base leading-relaxed">
			<span class="font-semibold">Read our quarterly <em>Views &amp; Voices</em> field newsletter</span>
			<span class="mt-0.5 block text-sm text-[var(--cre-text-secondary)]">
				Research updates, vaccination drives, and reflections from field teams across India.
			</span>
		</p>

		<div class="flex flex-wrap items-center gap-x-6 gap-y-2">
			<a
				href="/get-involved#newsletter"
				class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-sm font-semibold text-[var(--cre-text-brand)]"
			>
				Subscribe to newsletter updates
				<span aria-hidden="true" class="ml-1">→</span>
			</a>
			<a
				href="/resources#newsletters"
				class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-sm font-semibold text-[var(--cre-text-link)]"
			>
				Browse all {NEWSLETTERS.length} issues
				<span aria-hidden="true" class="ml-1">→</span>
			</a>
		</div>
	</div>
</Section>
