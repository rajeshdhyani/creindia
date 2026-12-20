<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import { tick } from 'svelte';
	import type { ActionData, PageData } from './$types';
	import { FormConfirmation, FormErrorSummary, FormField } from '$lib/components/forms';
	import { Button, Section } from '$lib/components/ui';
	import { SITE_INFO } from '$lib/config/site';
	import {
		CSR_PARTNERSHIP_BRIEF,
		SPONSORSHIP_OPTIONS,
		VOLUNTEER_CONTEXT_NOTE,
		VOLUNTEER_TRACKS,
		type SponsorshipOption
	} from '$lib/data/conversion';
	import { getFieldDescribedBy, getInputClass } from '$lib/validation/forms';

	interface Props {
		data?: PageData;
		form?: ActionData | null;
	}

	type FormTarget = 'volunteer' | 'partner' | 'newsletter';

	let { form = null }: Props = $props();

	let submittingForm = $state<FormTarget | null>(null);
	let dismissedVolunteer = $state(false);
	let dismissedPartner = $state(false);
	let dismissedNewsletter = $state(false);

	let selectedPartnerType = $state('csr');
	let selectedFocusArea = $state('');

	let volunteerErrorEl = $state<HTMLElement | null>(null);
	let volunteerConfirmEl = $state<HTMLElement | null>(null);
	let partnerErrorEl = $state<HTMLElement | null>(null);
	let partnerConfirmEl = $state<HTMLElement | null>(null);
	let partnerContactEl = $state<HTMLInputElement | null>(null);
	let newsletterErrorEl = $state<HTMLElement | null>(null);
	let newsletterConfirmEl = $state<HTMLElement | null>(null);

	const volunteerForm = $derived(form?.formId === 'volunteer' ? form : null);
	const volunteerSuccess = $derived(volunteerForm?.success === true && !dismissedVolunteer);
	const volunteerErrors = $derived<Record<string, string>>(
		volunteerForm && !volunteerForm.success && 'errors' in volunteerForm ? volunteerForm.errors : {}
	);
	const volunteerValues = $derived<Record<string, string>>(
		volunteerForm && !volunteerForm.success && 'values' in volunteerForm ? volunteerForm.values : {}
	);
	const volunteerSummary = $derived(
		volunteerForm && !volunteerForm.success && 'summary' in volunteerForm
			? volunteerForm.summary
			: 'Please review the highlighted fields before submitting.'
	);

	const partnerForm = $derived(form?.formId === 'partner' ? form : null);
	const partnerSuccess = $derived(partnerForm?.success === true && !dismissedPartner);
	const partnerErrors = $derived<Record<string, string>>(
		partnerForm && !partnerForm.success && 'errors' in partnerForm ? partnerForm.errors : {}
	);
	const partnerValues = $derived<Record<string, string>>(
		partnerForm && !partnerForm.success && 'values' in partnerForm ? partnerForm.values : {}
	);
	const partnerSummary = $derived(
		partnerForm && !partnerForm.success && 'summary' in partnerForm
			? partnerForm.summary
			: 'Please review the highlighted fields before submitting.'
	);

	const newsletterForm = $derived(form?.formId === 'newsletter' ? form : null);
	const newsletterSuccess = $derived(newsletterForm?.success === true && !dismissedNewsletter);
	const newsletterErrors = $derived<Record<string, string>>(
		newsletterForm && !newsletterForm.success && 'errors' in newsletterForm
			? newsletterForm.errors
			: {}
	);
	const newsletterValues = $derived<Record<string, string>>(
		newsletterForm && !newsletterForm.success && 'values' in newsletterForm
			? newsletterForm.values
			: {}
	);
	const newsletterSummary = $derived(
		newsletterForm && !newsletterForm.success && 'summary' in newsletterForm
			? newsletterForm.summary
			: 'Please review the highlighted fields before submitting.'
	);

	$effect(() => {
		if (partnerForm && !partnerForm.success && 'values' in partnerForm) {
			selectedPartnerType = partnerForm.values.partnerType || 'csr';
			selectedFocusArea = partnerForm.values.focusArea ?? '';
		}
	});

	const volunteerFieldLabels: Record<string, string> = {
		fullName: 'Full name',
		email: 'Email address',
		phone: 'Phone number',
		track: 'Volunteering or internship track',
		location: 'Current city and state',
		availability: 'Availability',
		background: 'Background or skills',
		motivation: 'Interest and motivation',
		consent: 'Review consent'
	};

	const partnerFieldLabels: Record<string, string> = {
		contactName: 'Primary contact name',
		organisation: 'Organisation or department',
		email: 'Work email address',
		phone: 'Phone number',
		partnerType: 'Partnership category',
		districtOrRegion: 'District or region',
		focusArea: 'Focus area or programme interest',
		message: 'Proposed collaboration',
		consent: 'Response consent'
	};

	const newsletterFieldLabels: Record<string, string> = {
		firstName: 'First name',
		email: 'Email address',
		interest: 'Topic preference',
		consent: 'Subscription consent'
	};

	const trackLabels = Object.fromEntries(VOLUNTEER_TRACKS.map((t) => [t.id, t.title]));

	const partnerTypeLabels: Record<string, string> = {
		csr: 'CSR Programme',
		government: 'Government / Municipal Department',
		academic: 'Academic or Research Institution',
		ngo: 'Civil-Society / NGO Partner',
		'vaccination-sponsorship': 'Vaccination Drive Sponsorship'
	};

	const interestLabels: Record<string, string> = {
		all: 'All updates',
		research: 'Research & publications',
		field: 'Field stories & campaigns',
		events: 'Events & workshops'
	};

	const volunteerDetails = $derived.by(() => {
		if (!volunteerForm || !volunteerForm.success) return [];
		const items: { label: string; value: string }[] = [];
		if ('track' in volunteerForm && volunteerForm.track) {
			items.push({
				label: 'Selected track',
				value: trackLabels[volunteerForm.track] ?? volunteerForm.track
			});
		}
		if ('location' in volunteerForm && volunteerForm.location) {
			items.push({ label: 'Location', value: volunteerForm.location });
		}
		if ('availability' in volunteerForm && volunteerForm.availability) {
			items.push({ label: 'Availability', value: volunteerForm.availability });
		}
		return items;
	});

	const partnerDetails = $derived.by(() => {
		if (!partnerForm || !partnerForm.success) return [];
		const items: { label: string; value: string }[] = [];
		if ('organisation' in partnerForm && partnerForm.organisation) {
			items.push({ label: 'Organisation', value: partnerForm.organisation });
		}
		if ('partnerType' in partnerForm && partnerForm.partnerType) {
			items.push({
				label: 'Partnership category',
				value: partnerTypeLabels[partnerForm.partnerType] ?? partnerForm.partnerType
			});
		}
		if ('focusArea' in partnerForm && partnerForm.focusArea) {
			items.push({ label: 'Focus area', value: partnerForm.focusArea });
		}
		return items;
	});

	const newsletterDetails = $derived.by(() => {
		if (!newsletterForm || !newsletterForm.success) return [];
		const items: { label: string; value: string }[] = [];
		if ('interest' in newsletterForm && newsletterForm.interest) {
			items.push({
				label: 'Topic preference',
				value: interestLabels[newsletterForm.interest] ?? newsletterForm.interest
			});
		}
		return items;
	});

	const volunteerConsent = $derived(
		['on', 'true', 'yes'].includes((volunteerValues.consent ?? '').toLowerCase())
	);
	const partnerConsent = $derived(
		['on', 'true', 'yes'].includes((partnerValues.consent ?? '').toLowerCase())
	);
	const newsletterConsent = $derived(
		['on', 'true', 'yes'].includes((newsletterValues.consent ?? '').toLowerCase())
	);

	function makeEnhance(target: FormTarget): SubmitFunction {
		return () => {
			submittingForm = target;
			if (target === 'volunteer') dismissedVolunteer = false;
			if (target === 'partner') dismissedPartner = false;
			if (target === 'newsletter') dismissedNewsletter = false;

			return async ({ result, update }) => {
				submittingForm = null;
				if (result.type === 'success') {
					await update({ reset: true });
					if (target === 'partner') {
						selectedPartnerType = 'csr';
						selectedFocusArea = '';
					}
					await tick();
					if (target === 'volunteer') volunteerConfirmEl?.focus();
					if (target === 'partner') partnerConfirmEl?.focus();
					if (target === 'newsletter') newsletterConfirmEl?.focus();
				} else if (result.type === 'failure') {
					await update({ reset: false });
					await tick();
					if (target === 'volunteer') volunteerErrorEl?.focus();
					if (target === 'partner') partnerErrorEl?.focus();
					if (target === 'newsletter') newsletterErrorEl?.focus();
				} else {
					await update();
				}
			};
		};
	}

	async function selectSponsorship(option: SponsorshipOption) {
		dismissedPartner = true;
		selectedPartnerType = option.partnerType;
		selectedFocusArea = option.focusArea;
		await tick();
		partnerContactEl?.focus();
	}

	function resetPartnerForm() {
		dismissedPartner = true;
		selectedPartnerType = 'csr';
		selectedFocusArea = '';
	}
</script>

<svelte:head>
	<title>Get Involved — Volunteer, Partner &amp; Subscribe | CREIndia</title>
	<meta
		name="description"
		content="Volunteer or intern with CRE India, initiate institutional or CSR partnerships, sponsor community vaccination drives, and subscribe to Views & Voices."
	/>
	<meta property="og:title" content="Get Involved — Volunteer, Partner & Subscribe | CREIndia" />
	<meta
		property="og:description"
		content="Join JH CREIndia Foundation through field volunteering, research internships, government and CSR partnerships, vaccination drive sponsorship, or our quarterly newsletter."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://CREIndia.org/get-involved" />
	<link rel="canonical" href="https://CREIndia.org/get-involved" />
</svelte:head>

<Section ground="mist" ariaLabelledby="get-involved-hero-heading" padded={false} class="py-14 md:py-20">
	<div class="max-w-3xl" data-enter>
		<p class="text-xs font-bold uppercase tracking-[0.12em] text-[var(--cre-text-brand)] sm:text-sm">
			{SITE_INFO.legalName} · Pathways to Participate
		</p>
		<h1
			id="get-involved-hero-heading"
			class="mt-4 text-3xl font-bold leading-[1.1] text-[var(--cre-text-brand)] sm:text-5xl"
		>
			Work with us to stop rabies at the source
		</h1>
		<p class="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--cre-text-secondary)] sm:text-lg">
			Whether you are a student seeking a field internship, a veterinarian supporting vaccination
			camps, a CSR or government partner planning district coverage, or a reader following our
			quarterly bulletin, choose the pathway below.
		</p>

		<nav aria-label="Get involved sections" class="mt-8 flex flex-wrap gap-3">
			<a
				href="#volunteer"
				class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center justify-center rounded-[var(--cre-radius-md)] border-[1.5px] border-[var(--cre-border-strong)] bg-white px-4 py-2 text-sm font-bold text-[var(--cre-text-brand)] no-underline hover:bg-[var(--cre-bg-muted)]"
			>
				Volunteer or intern
			</a>
			<a
				href="#partner"
				class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center justify-center rounded-[var(--cre-radius-md)] border-[1.5px] border-[var(--cre-border-strong)] bg-white px-4 py-2 text-sm font-bold text-[var(--cre-text-brand)] no-underline hover:bg-[var(--cre-bg-muted)]"
			>
				Partner or CSR
			</a>
			<a
				href="#sponsor"
				class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center justify-center rounded-[var(--cre-radius-md)] border-[1.5px] border-[var(--cre-border-strong)] bg-white px-4 py-2 text-sm font-bold text-[var(--cre-text-brand)] no-underline hover:bg-[var(--cre-bg-muted)]"
			>
				Sponsor a drive
			</a>
			<a
				href="#newsletter"
				class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center justify-center rounded-[var(--cre-radius-md)] border-transparent bg-[var(--cre-saffron-500)] px-4 py-2 text-sm font-bold text-[var(--cre-ink-900)] no-underline hover:bg-[var(--cre-saffron-400)]"
			>
				Subscribe to newsletter
			</a>
		</nav>
	</div>
</Section>

<Section ground="mist" id="sponsor" ariaLabelledby="sponsor-heading">
	<div class="max-w-3xl">
		<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
			Community Sponsorship
		</p>
		<h2
			id="sponsor-heading"
			class="mt-2 text-2xl font-bold leading-tight text-[var(--cre-text-primary)] sm:text-3xl"
		>
			Sponsor a vaccination drive, school workshop, or training cohort
		</h2>
		<p class="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
			Organisations and community groups can support targeted district activities with verifiable
			GPS/QR field records and printed multilingual IEC kits.
		</p>
	</div>

	<div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
		{#each SPONSORSHIP_OPTIONS as option (option.id)}
			<article
				class="cre-card-link flex flex-col justify-between rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6 text-[var(--cre-text-primary)]"
			>
				<div>
					<h3 class="text-xl font-bold leading-snug text-[var(--cre-text-primary)]">
						{option.title}
					</h3>
					<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						{option.description}
					</p>
				</div>

				<div class="mt-6 pt-2">
					<a
						href="#partner"
						onclick={() => selectSponsorship(option)}
						class="cre-btn inline-flex min-h-[var(--cre-touch-min)] w-full items-center justify-center rounded-[var(--cre-radius-md)] border border-transparent bg-[var(--cre-navy-900)] px-4 py-2.5 text-sm font-bold text-white no-underline hover:bg-[var(--cre-header-blue-800)]"
					>
						Enquire about sponsorship
					</a>
				</div>
			</article>
		{/each}
	</div>
</Section>

<Section ground="canvas" id="volunteer" ariaLabelledby="volunteer-heading">
	<div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
		<div class="min-w-0 lg:col-span-5">
			<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
				Volunteers &amp; Interns
			</p>
			<h2
				id="volunteer-heading"
				class="mt-2 text-2xl font-bold leading-tight text-[var(--cre-text-primary)] sm:text-3xl"
			>
				Contribute in the field, clinic, or research desk
			</h2>
			<p class="mt-3 text-sm font-semibold text-[var(--cre-text-brand)]">
				{VOLUNTEER_CONTEXT_NOTE}
			</p>

			<ul class="mt-7 divide-y divide-[var(--cre-border-subtle)] border-y border-[var(--cre-border-subtle)]">
				{#each VOLUNTEER_TRACKS as track (track.id)}
					<li class="space-y-1.5 py-5">
						<h3 class="text-base font-bold text-[var(--cre-text-primary)]">{track.title}</h3>
						<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)]">
							{track.description}
						</p>
						<p class="text-xs font-semibold text-[var(--cre-text-brand)]">
							Typical format: {track.commitment}
						</p>
					</li>
				{/each}
			</ul>
		</div>

		<div class="min-w-0 lg:col-span-7">
			{#if volunteerSuccess && volunteerForm && volunteerForm.success}
				<FormConfirmation
					bind:containerEl={volunteerConfirmEl}
					title="Volunteer enquiry recorded"
					message={'message' in volunteerForm && volunteerForm.message
						? volunteerForm.message
						: 'Your volunteering and internship enquiry has been recorded.'}
					referenceId={volunteerForm.referenceId}
					details={volunteerDetails}
					note={'note' in volunteerForm ? volunteerForm.note : undefined}
					actionLabel="Explore ongoing programmes"
					actionHref="/work"
					resetLabel="Submit another volunteer enquiry"
					onReset={() => (dismissedVolunteer = true)}
				/>
			{:else}
				<form
					method="POST"
					action="?/volunteer"
					novalidate
					use:enhance={makeEnhance('volunteer')}
					class="space-y-5 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-subtle)] p-6 text-[var(--cre-text-primary)] sm:p-8"
				>
					<h3 class="text-xl font-bold text-[var(--cre-text-primary)]">
						Volunteer &amp; internship expression of interest
					</h3>

					<FormErrorSummary
						errors={volunteerErrors}
						heading={volunteerSummary}
						fieldLabels={volunteerFieldLabels}
						idPrefix="vol-"
						bind:summaryEl={volunteerErrorEl}
					/>

					<div class="sr-only" aria-hidden="true">
						<label for="vol-website">Leave blank</label>
						<input id="vol-website" name="website" type="text" tabindex="-1" autocomplete="off" />
					</div>

					<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
						<FormField
							id="vol-fullName"
							label="Full name"
							required
							error={volunteerErrors.fullName}
						>
							<input
								id="vol-fullName"
								name="fullName"
								type="text"
								required
								autocomplete="name"
								value={volunteerValues.fullName ?? ''}
								aria-invalid={volunteerErrors.fullName ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'vol-fullName',
									false,
									Boolean(volunteerErrors.fullName)
								)}
								class={getInputClass(Boolean(volunteerErrors.fullName))}
							/>
						</FormField>

						<FormField
							id="vol-email"
							label="Email address"
							required
							error={volunteerErrors.email}
						>
							<input
								id="vol-email"
								name="email"
								type="email"
								required
								autocomplete="email"
								value={volunteerValues.email ?? ''}
								aria-invalid={volunteerErrors.email ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'vol-email',
									false,
									Boolean(volunteerErrors.email)
								)}
								class={getInputClass(Boolean(volunteerErrors.email))}
							/>
						</FormField>

						<FormField
							id="vol-phone"
							label="Phone number"
							hint="Optional — 10 to 13 digits."
							error={volunteerErrors.phone}
						>
							<input
								id="vol-phone"
								name="phone"
								type="tel"
								autocomplete="tel"
								value={volunteerValues.phone ?? ''}
								aria-invalid={volunteerErrors.phone ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'vol-phone',
									true,
									Boolean(volunteerErrors.phone)
								)}
								class={getInputClass(Boolean(volunteerErrors.phone))}
							/>
						</FormField>

						<FormField
							id="vol-track"
							label="Preferred track"
							required
							error={volunteerErrors.track}
						>
							<select
								id="vol-track"
								name="track"
								required
								value={volunteerValues.track || VOLUNTEER_TRACKS[0].id}
								aria-invalid={volunteerErrors.track ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'vol-track',
									false,
									Boolean(volunteerErrors.track)
								)}
								class={getInputClass(Boolean(volunteerErrors.track))}
							>
								{#each VOLUNTEER_TRACKS as track (track.id)}
									<option value={track.id}>{track.title}</option>
								{/each}
							</select>
						</FormField>

						<FormField
							id="vol-location"
							label="Current city and state"
							required
							error={volunteerErrors.location}
						>
							<input
								id="vol-location"
								name="location"
								type="text"
								required
								placeholder="Guwahati, Assam"
								value={volunteerValues.location ?? ''}
								aria-invalid={volunteerErrors.location ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'vol-location',
									false,
									Boolean(volunteerErrors.location)
								)}
								class={getInputClass(Boolean(volunteerErrors.location))}
							/>
						</FormField>

						<FormField
							id="vol-availability"
							label="Availability"
							required
							hint="For example: weekends, June–August 2027, or remote."
							error={volunteerErrors.availability}
						>
							<input
								id="vol-availability"
								name="availability"
								type="text"
								required
								value={volunteerValues.availability ?? ''}
								aria-invalid={volunteerErrors.availability ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'vol-availability',
									true,
									Boolean(volunteerErrors.availability)
								)}
								class={getInputClass(Boolean(volunteerErrors.availability))}
							/>
						</FormField>

						<FormField
							id="vol-background"
							label="Background or skills"
							hint="Optional — degree, veterinary training, languages, or research skills."
							error={volunteerErrors.background}
							class="sm:col-span-2"
						>
							<input
								id="vol-background"
								name="background"
								type="text"
								value={volunteerValues.background ?? ''}
								aria-invalid={volunteerErrors.background ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'vol-background',
									true,
									Boolean(volunteerErrors.background)
								)}
								class={getInputClass(Boolean(volunteerErrors.background))}
							/>
						</FormField>

						<FormField
							id="vol-motivation"
							label="Why you want to participate"
							required
							hint="Minimum 20 characters."
							error={volunteerErrors.motivation}
							class="sm:col-span-2"
						>
							<textarea
								id="vol-motivation"
								name="motivation"
								rows="4"
								required
								aria-invalid={volunteerErrors.motivation ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'vol-motivation',
									true,
									Boolean(volunteerErrors.motivation)
								)}
								class={getInputClass(Boolean(volunteerErrors.motivation))}
								>{volunteerValues.motivation ?? ''}</textarea
							>
						</FormField>
					</div>

					<div class="space-y-1.5">
						<label
							for="vol-consent"
							class="flex min-h-[var(--cre-touch-min)] cursor-pointer items-start gap-3 py-1.5 text-sm leading-relaxed text-[var(--cre-text-primary)]"
						>
							<input
								id="vol-consent"
								name="consent"
								type="checkbox"
								required
								checked={volunteerConsent}
								aria-invalid={volunteerErrors.consent ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'vol-consent',
									false,
									Boolean(volunteerErrors.consent)
								)}
								class="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[var(--cre-navy-900)]"
							/>
							<span>
								I consent to JH CREIndia Foundation reviewing these details to coordinate my
								volunteer or internship enquiry, in line with the
								<a
									href="/privacy"
									class="font-semibold text-[var(--cre-text-link)] underline underline-offset-2"
								>
									Privacy Policy
								</a>.
							</span>
						</label>
						{#if volunteerErrors.consent}
							<p
								id="vol-consent-error"
								role="alert"
								class="cre-field-error flex items-start gap-1.5 text-sm font-medium text-[var(--cre-error-700)]"
							>
								<svg
									class="mt-0.5 h-4 w-4 shrink-0"
									viewBox="0 0 20 20"
									fill="currentColor"
									aria-hidden="true"
								>
									<path
										fill-rule="evenodd"
										d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
										clip-rule="evenodd"
									/>
								</svg>
								<span>{volunteerErrors.consent}</span>
							</p>
						{/if}
					</div>

					<div class="pt-1">
						<Button
							type="submit"
							variant="primary"
							size="md"
							disabled={submittingForm === 'volunteer'}
						>
							{submittingForm === 'volunteer'
								? 'Sending volunteer enquiry…'
								: 'Submit volunteer enquiry'}
						</Button>
					</div>
				</form>
			{/if}
		</div>
	</div>
</Section>

<Section ground="sand" id="partner" ariaLabelledby="partner-heading">
	<div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
		<div class="min-w-0 lg:col-span-5">
			<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
				Institutional, Government &amp; CSR
			</p>
			<h2
				id="partner-heading"
				class="mt-2 text-2xl font-bold leading-tight text-[var(--cre-text-primary)] sm:text-3xl"
			>
				{CSR_PARTNERSHIP_BRIEF.heading}
			</h2>
			<p class="mt-4 text-base leading-relaxed text-[var(--cre-text-secondary)]">
				{CSR_PARTNERSHIP_BRIEF.summary}
			</p>

			<h3 class="mt-7 text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
				Typical Collaboration Deliverables
			</h3>
			<ul class="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
				{#each CSR_PARTNERSHIP_BRIEF.deliverables as item (item)}
					<li>{item}</li>
				{/each}
			</ul>

			<div class="mt-7">
				<Button href="/work" variant="secondary" size="md">View ongoing field sites</Button>
			</div>
		</div>

		<div class="min-w-0 lg:col-span-7">
			{#if partnerSuccess && partnerForm && partnerForm.success}
				<FormConfirmation
					bind:containerEl={partnerConfirmEl}
					title="Partnership inquiry recorded"
					message={'message' in partnerForm && partnerForm.message
						? partnerForm.message
						: 'Your institutional partnership enquiry has been recorded.'}
					referenceId={partnerForm.referenceId}
					details={partnerDetails}
					note={'note' in partnerForm ? partnerForm.note : undefined}
					actionLabel="Review our impact evidence"
					actionHref="/impact"
					resetLabel="Send another partnership inquiry"
					onReset={resetPartnerForm}
				/>
			{:else}
				<form
					method="POST"
					action="?/partner"
					novalidate
					use:enhance={makeEnhance('partner')}
					class="space-y-5 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6 text-[var(--cre-text-primary)] sm:p-8"
				>
					<h3 class="text-xl font-bold text-[var(--cre-text-primary)]">
						Partner, CSR &amp; sponsorship inquiry
					</h3>

					<FormErrorSummary
						errors={partnerErrors}
						heading={partnerSummary}
						fieldLabels={partnerFieldLabels}
						idPrefix="ptr-"
						bind:summaryEl={partnerErrorEl}
					/>

					<div class="sr-only" aria-hidden="true">
						<label for="ptr-website">Leave blank</label>
						<input id="ptr-website" name="website" type="text" tabindex="-1" autocomplete="off" />
					</div>

					<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
						<FormField
							id="ptr-contactName"
							label="Primary contact name"
							required
							error={partnerErrors.contactName}
						>
							<input
								bind:this={partnerContactEl}
								id="ptr-contactName"
								name="contactName"
								type="text"
								required
								autocomplete="name"
								value={partnerValues.contactName ?? ''}
								aria-invalid={partnerErrors.contactName ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'ptr-contactName',
									false,
									Boolean(partnerErrors.contactName)
								)}
								class={getInputClass(Boolean(partnerErrors.contactName))}
							/>
						</FormField>

						<FormField
							id="ptr-organisation"
							label="Organisation or department"
							required
							error={partnerErrors.organisation}
						>
							<input
								id="ptr-organisation"
								name="organisation"
								type="text"
								required
								autocomplete="organization"
								value={partnerValues.organisation ?? ''}
								aria-invalid={partnerErrors.organisation ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'ptr-organisation',
									false,
									Boolean(partnerErrors.organisation)
								)}
								class={getInputClass(Boolean(partnerErrors.organisation))}
							/>
						</FormField>

						<FormField
							id="ptr-email"
							label="Work email address"
							required
							error={partnerErrors.email}
						>
							<input
								id="ptr-email"
								name="email"
								type="email"
								required
								autocomplete="email"
								value={partnerValues.email ?? ''}
								aria-invalid={partnerErrors.email ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'ptr-email',
									false,
									Boolean(partnerErrors.email)
								)}
								class={getInputClass(Boolean(partnerErrors.email))}
							/>
						</FormField>

						<FormField
							id="ptr-phone"
							label="Phone number"
							hint="Optional — 10 to 13 digits."
							error={partnerErrors.phone}
						>
							<input
								id="ptr-phone"
								name="phone"
								type="tel"
								autocomplete="tel"
								value={partnerValues.phone ?? ''}
								aria-invalid={partnerErrors.phone ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'ptr-phone',
									true,
									Boolean(partnerErrors.phone)
								)}
								class={getInputClass(Boolean(partnerErrors.phone))}
							/>
						</FormField>

						<FormField
							id="ptr-partnerType"
							label="Partnership category"
							required
							error={partnerErrors.partnerType}
						>
							<select
								id="ptr-partnerType"
								name="partnerType"
								required
								bind:value={selectedPartnerType}
								aria-invalid={partnerErrors.partnerType ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'ptr-partnerType',
									false,
									Boolean(partnerErrors.partnerType)
								)}
								class={getInputClass(Boolean(partnerErrors.partnerType))}
							>
								<option value="csr">CSR Programme</option>
								<option value="government">Government / Municipal Department</option>
								<option value="academic">Academic or Research Institution</option>
								<option value="ngo">Civil-Society / NGO Partner</option>
								<option value="vaccination-sponsorship">Vaccination Drive Sponsorship</option>
							</select>
						</FormField>

						<FormField
							id="ptr-districtOrRegion"
							label="District or region"
							hint="Optional — state, district, or municipal ward."
							error={partnerErrors.districtOrRegion}
						>
							<input
								id="ptr-districtOrRegion"
								name="districtOrRegion"
								type="text"
								value={partnerValues.districtOrRegion ?? ''}
								aria-invalid={partnerErrors.districtOrRegion ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'ptr-districtOrRegion',
									true,
									Boolean(partnerErrors.districtOrRegion)
								)}
								class={getInputClass(Boolean(partnerErrors.districtOrRegion))}
							/>
						</FormField>

						<FormField
							id="ptr-focusArea"
							label="Focus area or programme interest"
							required
							error={partnerErrors.focusArea}
							class="sm:col-span-2"
						>
							<input
								id="ptr-focusArea"
								name="focusArea"
								type="text"
								required
								bind:value={selectedFocusArea}
								placeholder="District Mass Vaccination Drive"
								aria-invalid={partnerErrors.focusArea ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'ptr-focusArea',
									false,
									Boolean(partnerErrors.focusArea)
								)}
								class={getInputClass(Boolean(partnerErrors.focusArea))}
							/>
						</FormField>

						<FormField
							id="ptr-message"
							label="Proposed collaboration"
							required
							hint="Minimum 20 characters outlining goals, location, or timeline."
							error={partnerErrors.message}
							class="sm:col-span-2"
						>
							<textarea
								id="ptr-message"
								name="message"
								rows="4"
								required
								aria-invalid={partnerErrors.message ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'ptr-message',
									true,
									Boolean(partnerErrors.message)
								)}
								class={getInputClass(Boolean(partnerErrors.message))}
								>{partnerValues.message ?? ''}</textarea
							>
						</FormField>
					</div>

					<div class="space-y-1.5">
						<label
							for="ptr-consent"
							class="flex min-h-[var(--cre-touch-min)] cursor-pointer items-start gap-3 py-1.5 text-sm leading-relaxed text-[var(--cre-text-primary)]"
						>
							<input
								id="ptr-consent"
								name="consent"
								type="checkbox"
								required
								checked={partnerConsent}
								aria-invalid={partnerErrors.consent ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'ptr-consent',
									false,
									Boolean(partnerErrors.consent)
								)}
								class="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[var(--cre-navy-900)]"
							/>
							<span>
								I consent to JH CREIndia Foundation contacting me regarding this partnership
								enquiry, in line with the
								<a
									href="/privacy"
									class="font-semibold text-[var(--cre-text-link)] underline underline-offset-2"
								>
									Privacy Policy
								</a>.
							</span>
						</label>
						{#if partnerErrors.consent}
							<p
								id="ptr-consent-error"
								role="alert"
								class="cre-field-error flex items-start gap-1.5 text-sm font-medium text-[var(--cre-error-700)]"
							>
								<svg
									class="mt-0.5 h-4 w-4 shrink-0"
									viewBox="0 0 20 20"
									fill="currentColor"
									aria-hidden="true"
								>
									<path
										fill-rule="evenodd"
										d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
										clip-rule="evenodd"
									/>
								</svg>
								<span>{partnerErrors.consent}</span>
							</p>
						{/if}
					</div>

					<div class="pt-1">
						<Button
							type="submit"
							variant="primary"
							size="md"
							disabled={submittingForm === 'partner'}
						>
							{submittingForm === 'partner'
								? 'Sending partnership inquiry…'
								: 'Send partnership inquiry'}
						</Button>
					</div>
				</form>
			{/if}
		</div>
	</div>
</Section>

<Section ground="navy" id="newsletter" ariaLabelledby="newsletter-heading">
	<div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
		<div class="min-w-0 lg:col-span-5">
			<p class="text-xs font-bold uppercase tracking-[0.12em] text-[#DBE9F8] sm:text-sm">
				Quarterly Bulletin
			</p>
			<h2
				id="newsletter-heading"
				class="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl"
			>
				Subscribe to Views &amp; Voices
			</h2>
			<p class="mt-4 max-w-[55ch] text-base leading-relaxed text-[#EFF5FC]">
				Receive field dispatches, peer-reviewed research highlights, and rabies-elimination updates
				from our team. Four published issues of Views &amp; Voices are already available in our
				open archive.
			</p>
			<div class="mt-6">
				<a
					href="/resources"
					class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center justify-center rounded-[var(--cre-radius-md)] border-[1.5px] border-white/80 bg-transparent px-4 py-2 text-sm font-bold text-white no-underline hover:bg-white/10"
				>
					Browse Views &amp; Voices issues
				</a>
			</div>
		</div>

		<div class="min-w-0 lg:col-span-7">
			{#if newsletterSuccess && newsletterForm && newsletterForm.success}
				<FormConfirmation
					bind:containerEl={newsletterConfirmEl}
					title="Newsletter preference recorded"
					message={'message' in newsletterForm && newsletterForm.message
						? newsletterForm.message
						: 'Welcome to Views & Voices. Your newsletter preference has been recorded.'}
					referenceId={newsletterForm.referenceId}
					details={newsletterDetails}
					note={'note' in newsletterForm ? newsletterForm.note : undefined}
					actionLabel="Open Resources archive"
					actionHref="/resources"
					resetLabel="Update another email preference"
					onReset={() => (dismissedNewsletter = true)}
				/>
			{:else}
				<form
					method="POST"
					action="?/newsletter"
					novalidate
					use:enhance={makeEnhance('newsletter')}
					class="space-y-5 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6 text-[var(--cre-text-primary)] sm:p-8"
				>
					<FormErrorSummary
						errors={newsletterErrors}
						heading={newsletterSummary}
						fieldLabels={newsletterFieldLabels}
						idPrefix="nws-"
						bind:summaryEl={newsletterErrorEl}
					/>

					<div class="sr-only" aria-hidden="true">
						<label for="nws-website">Leave blank</label>
						<input id="nws-website" name="website" type="text" tabindex="-1" autocomplete="off" />
					</div>

					<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
						<FormField
							id="nws-firstName"
							label="First name"
							hint="Optional"
							error={newsletterErrors.firstName}
						>
							<input
								id="nws-firstName"
								name="firstName"
								type="text"
								autocomplete="given-name"
								value={newsletterValues.firstName ?? ''}
								aria-invalid={newsletterErrors.firstName ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'nws-firstName',
									true,
									Boolean(newsletterErrors.firstName)
								)}
								class={getInputClass(Boolean(newsletterErrors.firstName))}
							/>
						</FormField>

						<FormField
							id="nws-email"
							label="Email address"
							required
							error={newsletterErrors.email}
						>
							<input
								id="nws-email"
								name="email"
								type="email"
								required
								autocomplete="email"
								value={newsletterValues.email ?? ''}
								aria-invalid={newsletterErrors.email ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'nws-email',
									false,
									Boolean(newsletterErrors.email)
								)}
								class={getInputClass(Boolean(newsletterErrors.email))}
							/>
						</FormField>

						<FormField
							id="nws-interest"
							label="Topic preference"
							error={newsletterErrors.interest}
							class="sm:col-span-2"
						>
							<select
								id="nws-interest"
								name="interest"
								value={newsletterValues.interest || 'all'}
								aria-invalid={newsletterErrors.interest ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'nws-interest',
									false,
									Boolean(newsletterErrors.interest)
								)}
								class={getInputClass(Boolean(newsletterErrors.interest))}
							>
								<option value="all">All updates</option>
								<option value="research">Research &amp; publications</option>
								<option value="field">Field stories &amp; campaigns</option>
								<option value="events">Events &amp; workshops</option>
							</select>
						</FormField>
					</div>

					<div class="space-y-1.5">
						<label
							for="nws-consent"
							class="flex min-h-[var(--cre-touch-min)] cursor-pointer items-start gap-3 py-1.5 text-sm leading-relaxed text-[var(--cre-text-primary)]"
						>
							<input
								id="nws-consent"
								name="consent"
								type="checkbox"
								required
								checked={newsletterConsent}
								aria-invalid={newsletterErrors.consent ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'nws-consent',
									false,
									Boolean(newsletterErrors.consent)
								)}
								class="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[var(--cre-navy-900)]"
							/>
							<span>
								I consent to receive quarterly Views &amp; Voices bulletins and field updates, as
								described in the
								<a
									href="/privacy"
									class="font-semibold text-[var(--cre-text-link)] underline underline-offset-2"
								>
									Privacy Policy
								</a>.
							</span>
						</label>
						{#if newsletterErrors.consent}
							<p
								id="nws-consent-error"
								role="alert"
								class="cre-field-error flex items-start gap-1.5 text-sm font-medium text-[var(--cre-error-700)]"
							>
								<svg
									class="mt-0.5 h-4 w-4 shrink-0"
									viewBox="0 0 20 20"
									fill="currentColor"
									aria-hidden="true"
								>
									<path
										fill-rule="evenodd"
										d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-8-5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-1.5 0v-4.5A.75.75 0 0 1 10 5Zm0 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
										clip-rule="evenodd"
									/>
								</svg>
								<span>{newsletterErrors.consent}</span>
							</p>
						{/if}
					</div>

					<div class="pt-1">
						<Button
							type="submit"
							variant="accent"
							size="md"
							disabled={submittingForm === 'newsletter'}
						>
							{submittingForm === 'newsletter'
								? 'Recording preference…'
								: 'Subscribe to Views & Voices'}
						</Button>
					</div>
				</form>
			{/if}
		</div>
	</div>
</Section>

<style>
	:global([data-theme='dark']) .cre-field-error {
		color: #fca5a5;
	}
</style>
