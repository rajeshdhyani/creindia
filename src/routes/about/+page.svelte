<script lang="ts">
	import type { PageData } from './$types';
	import { TeamDirectory } from '$lib/components/about';
	import { Button, Section } from '$lib/components/ui';
	import { SITE_INFO } from '$lib/config/site';
	import { ORGANIZATION } from '$lib/data/organization';

	let { data }: { data: PageData } = $props();

	const logoPartners = $derived(data.collaborators.filter((partner) => Boolean(partner.logoUrl)));
	const namedPartners = $derived(data.collaborators.filter((partner) => !partner.logoUrl));

	const drivingPrinciples = [
		{
			title: 'Evidence Before Assumption',
			description:
				'Design field interventions around peer-reviewed research, local surveillance data, and measurable public-health outcomes.'
		},
		{
			title: 'Community Co-Design',
			description:
				'Listen to families, tea-estate workers, schools, and local bodies so prevention guidance fits everyday Indian realities.'
		},
		{
			title: 'Humane & Respectful Practice',
			description:
				'Treat free-roaming dogs and communities with equal dignity, advancing vaccination and care rather than fear or blame.'
		},
		{
			title: 'Openness & Accountability',
			description:
				'Publish findings openly, name institutional sources and reporting periods, and steward every programme resource transparently.'
		}
	] as const;
</script>

<svelte:head>
	<title>{data.seo.title}</title>
	<meta name="description" content={data.seo.description} />
	<meta property="og:title" content={data.seo.ogTitle} />
	<meta property="og:description" content={data.seo.ogDescription} />
	<meta property="og:type" content={data.seo.ogType} />
	<meta property="og:url" content={data.seo.canonical} />
	<meta property="og:image" content={data.seo.ogImage} />
	<link rel="canonical" href={data.seo.canonical} />
</svelte:head>

<Section ground="mist" ariaLabelledby="about-hero-heading" padded={false} class="py-14 md:py-20">
	<div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
		<div class="min-w-0 lg:col-span-7" data-enter>
			<p class="text-xs font-bold uppercase tracking-[0.12em] text-[var(--cre-text-brand)] sm:text-sm">
				{SITE_INFO.legalName} · Section 8 Non-Profit
			</p>
			<h1
				id="about-hero-heading"
				class="mt-4 text-3xl font-bold leading-[1.1] text-[var(--cre-text-brand)] sm:text-5xl"
			>
				{ORGANIZATION.promise}
			</h1>
			<p class="mt-5 max-w-[60ch] text-base leading-relaxed text-[var(--cre-text-secondary)] sm:text-lg">
				CRE India ({ORGANIZATION.acronymExpansion}) is a public-health and One Health organisation
				built around {ORGANIZATION.oneHealthDefinition}. We partner with governments, researchers,
				veterinarians, and communities to prevent dog-mediated rabies and strengthen local health
				systems across India.
			</p>
			<div class="mt-8 flex flex-wrap gap-3">
				<Button href="#principles-and-approach" variant="secondary">Values &amp; Practice</Button>
				<Button href="#team" variant="secondary">People Behind the Work</Button>
			</div>
		</div>

		<div class="min-w-0 lg:col-span-5">
			<div class="aspect-[16/10] w-full overflow-hidden rounded-[var(--cre-radius-lg)] bg-[var(--cre-navy-950)]">
				<img
					src="/media/banner/2.jpeg"
					alt="Free-roaming brown-and-white puppies resting together beside a blue painted wall in a community setting"
					fetchpriority="high"
					class="h-full w-full object-cover"
				/>
			</div>
		</div>
	</div>
</Section>

<Section ground="canvas" id="who-we-are" ariaLabelledby="who-we-are-heading">
	<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
		<div class="min-w-0 lg:col-span-7">
			<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
				Who We Are
			</p>
			<h2
				id="who-we-are-heading"
				class="mt-3 text-3xl font-bold leading-[1.15] text-[var(--cre-text-primary)] md:text-4xl"
			>
				Connecting rigorous research with practical community action.
			</h2>
			<p class="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				{ORGANIZATION.narrative}
			</p>
			<p class="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Registered as {SITE_INFO.legalName}, our teams include veterinary epidemiologists,
				public-health researchers, field veterinarians, educators, and software engineers. Rather
				than working at a distance from the communities affected by zoonotic disease, we run
				district vaccination drives, school bite-prevention sessions, ecological surveys, and
				health-systems studies alongside local partners — building evidence that informs both daily
				practice and public policy.
			</p>
		</div>

		<div class="min-w-0 space-y-6 lg:col-span-5">
			<div
				class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-6"
			>
				<h3 class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
					Mission
				</h3>
				<p class="mt-3 text-base font-medium leading-relaxed text-[var(--cre-text-primary)]">
					{ORGANIZATION.mission}
				</p>
			</div>

			<div
				class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6"
			>
				<h3 class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-green-800)]">
					Vision
				</h3>
				<p class="mt-3 text-base font-medium leading-relaxed text-[var(--cre-text-primary)]">
					{ORGANIZATION.vision}
				</p>
			</div>
		</div>
	</div>
</Section>

<Section ground="mist" id="principles-and-approach" ariaLabelledby="drives-us-heading">
	<div>
		<div class="max-w-3xl">
			<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
				Values &amp; Practice
			</p>
			<h2
				id="drives-us-heading"
				class="mt-3 text-3xl font-bold leading-[1.15] text-[var(--cre-text-primary)] md:text-4xl"
			>
				What Drives Us
			</h2>
			<p class="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Four core principles guide how we design studies, engage families, care for free-roaming
				dogs, and report our results.
			</p>
		</div>

		<ul class="m-0 mt-8 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
			{#each drivingPrinciples as principle, index (principle.title)}
				<li
					class="flex h-full flex-col rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6"
				>
					<span
						class="text-xs font-bold tracking-[0.08em] text-[var(--cre-teal-800)]"
						aria-hidden="true"
					>
						0{index + 1}
					</span>
					<h3 class="mt-3 text-lg font-bold leading-snug text-[var(--cre-text-brand)]">
						{principle.title}
					</h3>
					<p class="mt-2.5 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						{principle.description}
					</p>
				</li>
			{/each}
		</ul>
	</div>

	<div class="mt-14 border-t border-[var(--cre-border-subtle)] pt-14">
		<div class="max-w-3xl">
			<h2
				id="our-approach-heading"
				class="text-3xl font-bold leading-[1.15] text-[var(--cre-text-primary)] md:text-4xl"
			>
				Our Approach
			</h2>
			<p class="mt-3 max-w-[62ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Four strategic pillars connect immediate rabies prevention to durable One Health capability.
			</p>
		</div>

		<ul class="m-0 mt-8 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
			{#each ORGANIZATION.strategicPillars as pillar (pillar.number)}
				<li
					class="flex h-full flex-col rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6"
				>
					<div
						class="inline-flex h-10 w-10 items-center justify-center rounded-[var(--cre-radius-md)] bg-[var(--cre-navy-50)] text-[var(--cre-navy-900)]"
						aria-hidden="true"
					>
						{#if pillar.number === '01'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<path
									d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
								/>
								<path d="m9 12 2 2 4-4" />
							</svg>
						{:else if pillar.number === '02'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<circle cx="18" cy="5" r="3" />
								<circle cx="6" cy="12" r="3" />
								<circle cx="18" cy="19" r="3" />
								<line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
								<line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
							</svg>
						{:else if pillar.number === '03'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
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
						{:else}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="20"
								height="20"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							>
								<path d="M3 3v16a2 2 0 0 0 2 2h16" />
								<path d="m19 9-5 5-4-4-3 3" />
							</svg>
						{/if}
					</div>
					<h3 class="mt-4 text-lg font-bold leading-snug text-[var(--cre-text-brand)]">
						{pillar.title}
					</h3>
					<p class="mt-2 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						{pillar.description}
					</p>
				</li>
			{/each}
		</ul>
	</div>
</Section>

<Section ground="sand" id="credentials" ariaLabelledby="credentials-heading">
	<div class="max-w-3xl">
		<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
			Institutional Ecosystem &amp; Governance
		</p>
		<h2
			id="credentials-heading"
			class="mt-3 text-3xl font-bold leading-[1.15] text-[var(--cre-text-primary)] md:text-4xl"
		>
			Backed by peer-reviewed fellowships and global research consortia.
		</h2>
	</div>

	<div class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
		<article
			class="flex h-full flex-col rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6"
		>
			<h3 class="text-lg font-bold leading-snug text-[var(--cre-text-brand)]">
				{ORGANIZATION.flagshipGrant.funder}
			</h3>
			<p class="mt-2 text-sm font-semibold text-[var(--cre-text-primary)]">
				{ORGANIZATION.flagshipGrant.fellowship}
			</p>
			<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
				Supports CRE India’s flagship research grant: &ldquo;{ORGANIZATION.flagshipGrant.title}&rdquo;.
			</p>
		</article>

		<article
			class="flex h-full flex-col rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6"
		>
			<h3 class="text-lg font-bold leading-snug text-[var(--cre-text-brand)]">
				{ORGANIZATION.trackingTailsProject.funder}
			</h3>
			<p class="mt-2 text-sm font-semibold text-[var(--cre-text-primary)]">
				{ORGANIZATION.trackingTailsProject.title} Consortium · Led by {ORGANIZATION.trackingTailsProject.leadInstitution}
			</p>
			<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
				Five-country study across {ORGANIZATION.trackingTailsProject.countries.join(', ')}, with
				{ORGANIZATION.trackingTailsProject.indiaPartner} serving as the India partner.
			</p>
		</article>

		<article
			class="flex h-full flex-col rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6"
		>
			<h3 class="text-lg font-bold leading-snug text-[var(--cre-text-brand)]">
				Indian Institute of Technology Guwahati
			</h3>
			<p class="mt-2 text-sm font-semibold text-[var(--cre-text-primary)]">
				Host Institution &amp; Research Base
			</p>
			<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
				Hosted at the Jyoti and Bhupat Mehta School of Health Sciences and Technology (JBMSHST),
				connecting academic epidemiology with Assam field operations.
			</p>
		</article>
	</div>

	{#if logoPartners.length > 0}
		<ul
			class="m-0 mt-8 grid list-none grid-cols-2 items-center gap-5 p-0 sm:grid-cols-3 lg:grid-cols-5"
		>
			{#each logoPartners as partner (partner.id)}
				<li>
					{#if partner.url}
						<a
							href={partner.url}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="{partner.name} (opens in a new tab)"
							class="cre-card-link flex h-24 items-center justify-center rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-white p-4"
						>
							<img
								src={partner.logoUrl}
								alt={partner.logoAlt ?? partner.name}
								loading="lazy"
								class="max-h-14 w-auto object-contain"
							/>
						</a>
					{:else}
						<div
							class="flex h-24 items-center justify-center rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-white p-4"
						>
							<img
								src={partner.logoUrl}
								alt={partner.logoAlt ?? partner.name}
								loading="lazy"
								class="max-h-14 w-auto object-contain"
							/>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}

	{#if namedPartners.length > 0}
		<div class="mt-8 border-t border-[var(--cre-border-default)] pt-6">
			<p class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--cre-text-muted)]">
				Additional funders, academic &amp; implementation partners
			</p>
			<ul class="m-0 mt-4 grid list-none grid-cols-1 gap-x-8 gap-y-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
				{#each namedPartners as partner (partner.id)}
					<li class="min-w-0">
						<span class="text-sm font-bold text-[var(--cre-text-primary)]">{partner.name}</span>
						<span class="block text-xs text-[var(--cre-text-secondary)]">{partner.relationship}</span>
					</li>
				{/each}
			</ul>
		</div>
	{/if}

	<div
		id="transparency"
		class="mt-10 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6 md:p-8"
	>
		<h3 class="text-xl font-bold leading-snug text-[var(--cre-text-brand)]">
			Section 8 Non-Profit Transparency
		</h3>
		<p class="mt-3 max-w-[70ch] text-sm leading-relaxed text-[var(--cre-text-secondary)] sm:text-base">
			JH CREIndia Foundation is a registered Section 8 non-profit organisation in India. Eligible
			donations qualify for tax-exemption documentation; contact
			<a href={SITE_INFO.emailHref} class="cre-link font-semibold text-[var(--cre-text-link)]">
				{SITE_INFO.email}
			</a>
			for institutional receipts and statutory certificates.
		</p>
		<dl class="mt-5 grid grid-cols-1 gap-4 border-t border-[var(--cre-border-subtle)] pt-5 sm:grid-cols-3">
			<div>
				<dt class="text-xs font-bold uppercase tracking-[0.06em] text-[var(--cre-text-muted)]">
					Registered Base
				</dt>
				<dd class="mt-1 text-sm font-medium text-[var(--cre-text-primary)]">
					{SITE_INFO.address}
				</dd>
			</div>
			<div>
				<dt class="text-xs font-bold uppercase tracking-[0.06em] text-[var(--cre-text-muted)]">
					Official Email
				</dt>
				<dd class="mt-1 text-sm font-medium">
					<a href={SITE_INFO.emailHref} class="cre-link text-[var(--cre-text-link)]">
						{SITE_INFO.email}
					</a>
				</dd>
			</div>
			<div>
				<dt class="text-xs font-bold uppercase tracking-[0.06em] text-[var(--cre-text-muted)]">
					Telephone
				</dt>
				<dd class="mt-1 text-sm font-medium">
					<a href={SITE_INFO.phoneHref} class="cre-link text-[var(--cre-text-link)]">
						{SITE_INFO.phoneDisplay}
					</a>
				</dd>
			</div>
		</dl>
	</div>
</Section>

<Section ground="canvas" id="team" ariaLabelledby="team-heading">
	<div class="max-w-3xl">
		<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
			People Behind the Work
		</p>
		<h2
			id="team-heading"
			class="mt-3 text-3xl font-bold leading-[1.15] text-[var(--cre-text-primary)] md:text-4xl"
		>
			Leadership, Advisory Board, Core Team &amp; Alumni
		</h2>
		<p class="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
			Browse all {data.teamMembers.length} multidisciplinary specialists and project alumni across
			veterinary epidemiology, public health, ecology, community outreach, and digital engineering.
		</p>
	</div>

	<TeamDirectory members={data.teamMembers} />
</Section>

<Section ground="mist" id="work-with-us" ariaLabelledby="work-with-us-heading">
	<div class="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
		<div class="max-w-2xl">
			<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
				Work With Us
			</p>
			<h2
				id="work-with-us-heading"
				class="mt-3 text-3xl font-bold leading-[1.15] text-[var(--cre-text-primary)] md:text-4xl"
			>
				Join our effort to prevent rabies and strengthen One Health systems.
			</h2>
			<p class="mt-3 text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Whether you represent a public institution, research consortium, foundation, school, or want
				to support frontline vaccination, there is a direct path to collaborate with us.
			</p>
		</div>

		<div class="flex flex-wrap gap-3 lg:max-w-md lg:justify-end">
			<Button href="/donate" variant="accent">Donate to the mission</Button>
			<Button href="/get-involved" variant="primary">Partner or volunteer with us</Button>
			<Button href="/work" variant="secondary">Explore our programmes</Button>
			<Button href="/contact" variant="ghost">Contact the team</Button>
		</div>
	</div>
</Section>
