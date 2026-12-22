<script lang="ts">
	import { enhance } from '$app/forms';
	import { tick } from 'svelte';
	import type { ActionData } from './$types';
	import { FormConfirmation, FormErrorSummary, FormField } from '$lib/components/forms';
	import { Button, Section } from '$lib/components/ui';
	import { SITE_INFO } from '$lib/config/site';
	import { CONTACT_EXTENDED } from '$lib/data/conversion';
	import { getFieldDescribedBy, getInputClass } from '$lib/validation/forms';

	let { form = null }: { form?: ActionData | null } = $props();

	let submitting = $state(false);
	let dismissedRef = $state<string | null>(null);
	let summaryEl = $state<HTMLElement | null>(null);
	let confirmEl = $state<HTMLElement | null>(null);

	const fieldLabels: Record<string, string> = {
		name: 'Your name',
		email: 'Email address',
		phone: 'Phone number',
		organisation: 'Organisation or project',
		subject: 'Subject',
		message: 'Message',
		consent: 'Privacy consent'
	};

	const contactFailure = $derived(
		form && form.formId === 'contact' && form.success === false ? form : null
	);
	const contactSuccess = $derived(
		form &&
			form.formId === 'contact' &&
			form.success === true &&
			form.referenceId !== dismissedRef
			? form
			: null
	);

	const errors = $derived<Record<string, string>>(contactFailure?.errors ?? {});
	const values = $derived<Record<string, string>>(contactFailure?.values ?? {});
	const errorHeading = $derived(
		contactFailure?.summary ?? 'Please review the highlighted fields before submitting.'
	);
	const consentChecked = $derived(
		['on', 'true', 'yes'].includes((values.consent ?? '').toLowerCase())
	);

	const successDetails = $derived(
		contactSuccess && 'subject' in contactSuccess && contactSuccess.subject
			? [{ label: 'Subject', value: contactSuccess.subject }]
			: []
	);
	const successNote = $derived(
		contactSuccess && 'note' in contactSuccess ? contactSuccess.note : undefined
	);

	const consentDescribedBy = $derived(
		['contact-consent-note', errors.consent ? 'contact-consent-error' : null]
			.filter(Boolean)
			.join(' ')
	);
</script>

<svelte:head>
	<title>Contact CreIndia — IIT Guwahati | JH CreIndia Foundation</title>
	<meta
		name="description"
		content="Contact JH CreIndia Foundation at IIT Guwahati for One Health research collaborations, district rabies elimination enquiries, media requests, and donor support."
	/>
	<meta property="og:title" content="Contact CreIndia — IIT Guwahati | JH CreIndia Foundation" />
	<meta
		property="og:description"
		content="Reach JH CreIndia Foundation by email, telephone, WhatsApp, or validated enquiry form. Hosted within the IIT Guwahati public-health ecosystem."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://CREIndia.org/contact" />
	<link rel="canonical" href="https://CREIndia.org/contact" />
</svelte:head>

<Section ground="mist" ariaLabelledby="contact-hero-heading" padded={false} class="py-14 md:py-20">
	<div class="max-w-3xl" data-enter>
		<p class="text-xs font-bold uppercase tracking-[0.12em] text-[var(--cre-text-brand)] sm:text-sm">
			{SITE_INFO.legalName} · Section 8 Non-Profit
		</p>
		<h1
			id="contact-hero-heading"
			class="mt-4 text-3xl font-bold leading-[1.1] text-[var(--cre-text-brand)] sm:text-5xl"
		>
			Contact CreIndia
		</h1>
		<p class="mt-5 max-w-[62ch] text-base leading-relaxed text-[var(--cre-text-secondary)] sm:text-lg">
			Reach our team at IIT Guwahati for One Health research collaborations, district rabies
			elimination enquiries, media requests, and donor support. {CONTACT_EXTENDED.responseExpectation}
		</p>
	</div>
</Section>

<Section ground="canvas" ariaLabelledby="contact-details-heading">
	<div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
		<div class="lg:col-span-5">
			<div
				class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-6 sm:p-8"
			>
				<h2
					id="contact-details-heading"
					class="text-2xl font-bold leading-snug text-[var(--cre-text-brand)]"
				>
					Direct contact details
				</h2>
				<p class="mt-2 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
					{SITE_INFO.legalName} operates from the IIT Guwahati public-health ecosystem in Assam.
				</p>

				<dl class="mt-6 divide-y divide-[var(--cre-border-subtle)]">
					<div class="pb-5">
						<dt class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--cre-text-muted)]">
							Address
						</dt>
						<dd class="mt-1.5 text-base leading-relaxed text-[var(--cre-text-primary)]">
							<span class="block font-semibold">{SITE_INFO.legalName}</span>
							<span class="block">{SITE_INFO.address}</span>
						</dd>
					</div>

					<div class="py-4">
						<dt class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--cre-text-muted)]">
							Email
						</dt>
						<dd class="mt-1">
							<a
								href={SITE_INFO.emailHref}
								class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-base font-semibold text-[var(--cre-text-link)]"
							>
								{SITE_INFO.email}
							</a>
						</dd>
					</div>

					<div class="py-4">
						<dt class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--cre-text-muted)]">
							Telephone
						</dt>
						<dd class="mt-1">
							<a
								href={SITE_INFO.phoneHref}
								class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-base font-semibold text-[var(--cre-text-link)]"
							>
								{SITE_INFO.phoneDisplay}
							</a>
						</dd>
					</div>

					<div class="pt-4">
						<dt class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--cre-text-muted)]">
							WhatsApp
						</dt>
						<dd class="mt-1">
							<a
								href={CONTACT_EXTENDED.whatsappHref}
								target="_blank"
								rel="noopener noreferrer"
								class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-base font-semibold text-[var(--cre-text-link)]"
							>
								Message {CONTACT_EXTENDED.whatsappDisplay} on WhatsApp<span class="sr-only">
									(opens in a new tab)</span
								>
							</a>
						</dd>
					</div>
				</dl>

				<div class="mt-6 border-t border-[var(--cre-border-subtle)] pt-6">
					<h3 class="text-sm font-bold text-[var(--cre-text-brand)]">Quick routing</h3>
					<ul class="mt-2 space-y-1">
						<li>
							<a
								href="/donate"
								class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-sm font-semibold text-[var(--cre-text-link)]"
							>
								Donate or request a receipt
							</a>
						</li>
						<li>
							<a
								href="/get-involved"
								class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center text-sm font-semibold text-[var(--cre-text-link)]"
							>
								Volunteer or partner with us
							</a>
						</li>
					</ul>
				</div>
			</div>
		</div>

		<div class="lg:col-span-7">
			<div
				class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6 sm:p-8"
			>
				<h2
					id="contact-form-heading"
					class="text-2xl font-bold leading-snug text-[var(--cre-text-brand)]"
				>
					Send an enquiry
				</h2>
				<p class="mt-2 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
					Fields marked with an asterisk (*) are required. We use your details only to answer this
					enquiry.
				</p>

				{#if contactSuccess}
					<div class="mt-6">
						<FormConfirmation
							bind:containerEl={confirmEl}
							title="Enquiry recorded"
							message={contactSuccess.message}
							referenceId={contactSuccess.referenceId}
							details={successDetails}
							note={successNote}
							resetLabel="Send another message"
							onReset={() => {
								dismissedRef = contactSuccess.referenceId;
							}}
						/>
					</div>
				{:else}
					<form
						method="POST"
						novalidate
						aria-labelledby="contact-form-heading"
						class="mt-6 space-y-5"
						use:enhance={() => {
							submitting = true;
							dismissedRef = null;
							return async ({ result, update }) => {
								submitting = false;
								await update({ reset: result.type === 'success' });
								await tick();
								if (result.type === 'success') {
									confirmEl?.focus();
								} else if (result.type === 'failure') {
									summaryEl?.focus();
								}
							};
						}}
					>
						<FormErrorSummary
							bind:summaryEl
							{errors}
							heading={errorHeading}
							{fieldLabels}
							idPrefix="contact-"
						/>

						<div class="sr-only" aria-hidden="true">
							<label for="contact-website">Leave this field blank</label>
							<input
								id="contact-website"
								name="website"
								type="text"
								tabindex="-1"
								autocomplete="off"
							/>
						</div>

						<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
							<FormField id="contact-name" label="Your name" required error={errors.name}>
								<input
									id="contact-name"
									name="name"
									type="text"
									autocomplete="name"
									required
									value={values.name ?? ''}
									aria-invalid={errors.name ? 'true' : undefined}
									aria-describedby={getFieldDescribedBy(
										'contact-name',
										false,
										Boolean(errors.name)
									)}
									class={getInputClass(Boolean(errors.name))}
								/>
							</FormField>

							<FormField id="contact-email" label="Email address" required error={errors.email}>
								<input
									id="contact-email"
									name="email"
									type="email"
									autocomplete="email"
									required
									value={values.email ?? ''}
									aria-invalid={errors.email ? 'true' : undefined}
									aria-describedby={getFieldDescribedBy(
										'contact-email',
										false,
										Boolean(errors.email)
									)}
									class={getInputClass(Boolean(errors.email))}
								/>
							</FormField>
						</div>

						<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
							<FormField
								id="contact-phone"
								label="Phone number (optional)"
								hint="10 to 13 digits, for example +91 9181936406."
								error={errors.phone}
							>
								<input
									id="contact-phone"
									name="phone"
									type="tel"
									autocomplete="tel"
									value={values.phone ?? ''}
									aria-invalid={errors.phone ? 'true' : undefined}
									aria-describedby={getFieldDescribedBy(
										'contact-phone',
										true,
										Boolean(errors.phone)
									)}
									class={getInputClass(Boolean(errors.phone))}
								/>
							</FormField>

							<FormField
								id="contact-organisation"
								label="Organisation or project (optional)"
								error={errors.organisation}
							>
								<input
									id="contact-organisation"
									name="organisation"
									type="text"
									autocomplete="organization"
									value={values.organisation ?? ''}
									aria-invalid={errors.organisation ? 'true' : undefined}
									aria-describedby={getFieldDescribedBy(
										'contact-organisation',
										false,
										Boolean(errors.organisation)
									)}
									class={getInputClass(Boolean(errors.organisation))}
								/>
							</FormField>
						</div>

						<FormField id="contact-subject" label="Subject" required error={errors.subject}>
							<input
								id="contact-subject"
								name="subject"
								type="text"
								required
								value={values.subject ?? ''}
								aria-invalid={errors.subject ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'contact-subject',
									false,
									Boolean(errors.subject)
								)}
								class={getInputClass(Boolean(errors.subject))}
							/>
						</FormField>

						<FormField
							id="contact-message"
							label="Message"
							required
							hint="Include at least 15 characters with relevant dates, district, or topic."
							error={errors.message}
						>
							<textarea
								id="contact-message"
								name="message"
								rows="5"
								required
								value={values.message ?? ''}
								aria-invalid={errors.message ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'contact-message',
									true,
									Boolean(errors.message)
								)}
								class="{getInputClass(Boolean(errors.message))} resize-y"
							></textarea>
						</FormField>

						<FormField
							id="contact-consent"
							label="Privacy consent"
							required
							error={errors.consent}
						>
							<div class="flex min-h-[var(--cre-touch-min)] items-start gap-3 pt-1">
								<input
									id="contact-consent"
									name="consent"
									type="checkbox"
									value="on"
									required
									checked={consentChecked}
									aria-invalid={errors.consent ? 'true' : undefined}
									aria-describedby={consentDescribedBy}
									class="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-[var(--cre-border-default)] accent-[var(--cre-navy-900)]"
								/>
								<p
									id="contact-consent-note"
									class="text-sm leading-relaxed text-[var(--cre-text-secondary)]"
								>
									I agree that {SITE_INFO.legalName} may use these details to respond to my enquiry,
									as described in the
									<a
										href="/privacy"
										class="cre-link font-semibold text-[var(--cre-text-link)]"
									>
										Privacy Policy
									</a>.
								</p>
							</div>
						</FormField>

						<div class="pt-2">
							<Button type="submit" variant="primary" disabled={submitting}>
								{submitting ? 'Sending message...' : 'Send message to CreIndia'}
							</Button>
						</div>
					</form>
				{/if}
			</div>
		</div>
	</div>
</Section>

<Section ground="mist" ariaLabelledby="contact-map-heading">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
		<div>
			<h2
				id="contact-map-heading"
				class="text-2xl font-bold leading-snug text-[var(--cre-text-brand)] sm:text-3xl"
			>
				Find us at IIT Guwahati
			</h2>
			<p class="mt-2 max-w-[65ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				{CONTACT_EXTENDED.addressLine} (26.196772, 91.696194).
			</p>
		</div>
	</div>

	<div
		class="mt-6 overflow-hidden rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)]"
	>
		<iframe
			src={CONTACT_EXTENDED.mapEmbedUrl}
			title={CONTACT_EXTENDED.mapTitle}
			loading="lazy"
			referrerpolicy="no-referrer-when-downgrade"
			class="block h-[380px] w-full border-0 md:h-[420px]"
		></iframe>
	</div>

	<p class="mt-3">
		<a
			href={CONTACT_EXTENDED.mapExternalUrl}
			target="_blank"
			rel="noopener noreferrer"
			class="cre-link inline-flex min-h-[var(--cre-touch-min)] items-center gap-1.5 text-sm font-semibold text-[var(--cre-text-link)]"
		>
			Open IIT Guwahati in Google Maps<span class="sr-only"> (opens in a new tab)</span>
		</a>
	</p>
</Section>
