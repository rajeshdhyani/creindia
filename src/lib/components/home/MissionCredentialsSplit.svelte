<script lang="ts">
	import { Button, Section } from '$lib/components/ui';
	import { ORGANIZATION } from '$lib/data';

	interface Props {
		imageUrl?: string;
		imageAlt?: string;
	}

	let {
		imageUrl = '/media/Find Us/Udalguri District, Assam/15.jpeg',
		imageAlt = 'CRE India field researchers and team lead gathered outside the Office of the Joint Director of Health Services in Udalguri, Assam'
	}: Props = $props();
</script>

<Section ground="canvas" id="mission" ariaLabelledby="mission-heading">
	<div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
		<div class="lg:col-span-6">
			<p class="text-xs font-semibold tracking-[0.12em] text-[var(--cre-green-700)] uppercase">
				Who We Are
			</p>
			<h2
				id="mission-heading"
				class="mt-3 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[var(--cre-text-brand)] sm:text-4xl"
			>
				Science rooted in communities. Built to work in India.
			</h2>

			<p class="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				{ORGANIZATION.mission} Operating as <strong>{ORGANIZATION.legalName}</strong>, a registered
				Section 8 non-profit organisation, CreIndia bridges academic research, district veterinary
				and health departments, and local communities to stop preventable harm early.
			</p>

			<dl
				class="mt-8 divide-y divide-[var(--cre-border-subtle)] border-y border-[var(--cre-border-subtle)]"
			>
				<div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
					<dt class="text-sm font-semibold text-[var(--cre-text-brand)] sm:col-span-4">
						Identity &amp; Fellowship
					</dt>
					<dd class="text-sm leading-relaxed text-[var(--cre-text-secondary)] sm:col-span-8">
						{ORGANIZATION.legalName} (Section 8 non-profit organisation) ·
						{ORGANIZATION.flagshipGrant.funder} Intermediate Fellowship
					</dd>
				</div>

				<div class="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
					<dt class="text-sm font-semibold text-[var(--cre-text-brand)] sm:col-span-4">
						Consortium &amp; Ecosystem
					</dt>
					<dd class="text-sm leading-relaxed text-[var(--cre-text-secondary)] sm:col-span-8">
						India partner in the {ORGANIZATION.trackingTailsProject.funder}
						{ORGANIZATION.trackingTailsProject.title} consortium ({ORGANIZATION.trackingTailsProject.leadInstitution})
						· Hosted at {ORGANIZATION.flagshipGrant.hostInstitution} (JBMSHST)
					</dd>
				</div>
			</dl>

			<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
				<Button href="/about" variant="primary">Meet our team and governance</Button>
				<a
					href="/work"
					class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center font-semibold text-[var(--cre-text-link)]"
				>
					Explore our fieldwork
				</a>
			</div>
		</div>

		<div class="lg:col-span-6">
			<div
				class="cre-zoom-frame aspect-[4/3] w-full rounded-[var(--cre-radius-lg)] bg-[var(--cre-bg-muted)]"
			>
				<img
					src={imageUrl}
					alt={imageAlt}
					loading="lazy"
					decoding="async"
					width="1600"
					height="1200"
					class="h-full w-full object-cover object-center"
				/>
			</div>
		</div>
	</div>
</Section>
