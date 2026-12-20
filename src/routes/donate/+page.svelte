<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import { tick } from 'svelte';
	import type { ActionData, PageData } from './$types';
	import {
		FormConfirmation,
		FormErrorSummary,
		FormField,
		UpiCopyBox
	} from '$lib/components/forms';
	import { Button, Section } from '$lib/components/ui';
	import { SITE_INFO } from '$lib/config/site';
	import {
		CSR_PARTNERSHIP_BRIEF,
		DONATION_IMPACT_AREAS,
		SECTION_8_DISCLOSURE,
		UPI_DETAILS
	} from '$lib/data/conversion';
	import { getFieldDescribedBy, getInputClass } from '$lib/validation/forms';

	interface Props {
		data?: PageData;
		form?: ActionData | null;
	}

	let { form = null }: Props = $props();

	let submitting = $state(false);
	let dismissedSuccess = $state(false);
	let errorSummaryEl = $state<HTMLElement | null>(null);
	let confirmationEl = $state<HTMLElement | null>(null);

	const donateForm = $derived(form?.formId === 'donate' ? form : null);
	const isSuccess = $derived(donateForm?.success === true && !dismissedSuccess);
	const formErrors = $derived<Record<string, string>>(
		donateForm && !donateForm.success && 'errors' in donateForm ? donateForm.errors : {}
	);
	const formValues = $derived<Record<string, string>>(
		donateForm && !donateForm.success && 'values' in donateForm ? donateForm.values : {}
	);
	const errorSummaryHeading = $derived(
		donateForm && !donateForm.success && 'summary' in donateForm
			? donateForm.summary
			: 'Please review the highlighted fields before submitting.'
	);

	const fieldLabels: Record<string, string> = {
		fullName: 'Full name',
		email: 'Email address',
		phone: 'Phone number',
		donorType: 'Donor category',
		organisation: 'Organisation name',
		amountInr: 'Donation amount (INR)',
		transactionDate: 'Transaction date',
		utrReference: 'UPI UTR or reference ID',
		pan: 'PAN',
		notes: 'Additional notes',
		consent: 'Receipt consent'
	};

	const donorTypeLabels: Record<string, string> = {
		individual: 'Individual',
		csr: 'CSR Programme',
		institution: 'Institution or Foundation'
	};

	const confirmationDetails = $derived.by(() => {
		if (!donateForm || !donateForm.success) {
			return [];
		}
		const items: { label: string; value: string }[] = [];
		if ('donorName' in donateForm && donateForm.donorName) {
			items.push({ label: 'Donor name', value: donateForm.donorName });
		}
		if ('donorType' in donateForm && donateForm.donorType) {
			items.push({
				label: 'Donor category',
				value: donorTypeLabels[donateForm.donorType] ?? donateForm.donorType
			});
		}
		if ('amountInr' in donateForm && typeof donateForm.amountInr === 'number') {
			items.push({
				label: 'Amount (INR)',
				value: `₹${donateForm.amountInr.toLocaleString('en-IN')}`
			});
		}
		if ('transactionDate' in donateForm && donateForm.transactionDate) {
			items.push({ label: 'Transaction date', value: donateForm.transactionDate });
		}
		if ('utrReference' in donateForm && donateForm.utrReference) {
			items.push({ label: 'UTR / Reference ID', value: donateForm.utrReference });
		}
		if ('maskedPan' in donateForm) {
			items.push({
				label: 'PAN status',
				value: donateForm.maskedPan ?? 'Not provided'
			});
		}
		return items;
	});

	const consentChecked = $derived(
		['on', 'true', 'yes'].includes((formValues.consent ?? '').toLowerCase())
	);

	const handleEnhance: SubmitFunction = () => {
		submitting = true;
		dismissedSuccess = false;
		return async ({ result, update }) => {
			submitting = false;
			if (result.type === 'success') {
				await update({ reset: true });
				await tick();
				confirmationEl?.focus();
			} else if (result.type === 'failure') {
				await update({ reset: false });
				await tick();
				errorSummaryEl?.focus();
			} else {
				await update();
			}
		};
	};

	function resetToForm() {
		dismissedSuccess = true;
	}
</script>

<svelte:head>
	<title>Donate to JH CREIndia Foundation — CREIndia</title>
	<meta
		name="description"
		content="Support dog-mediated rabies elimination and One Health fieldwork in India via JH CREIndia Foundation's official UPI handle CREIndia@sbi and request formal donor receipt acknowledgement."
	/>
	<meta property="og:title" content="Donate to JH CREIndia Foundation — CREIndia" />
	<meta
		property="og:description"
		content="Direct UPI giving (CREIndia@sbi), Section 8 disclosure, verified field priorities, CSR partnership brief, and tax-exemption receipt acknowledgement requests."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://CREIndia.org/donate" />
	<link rel="canonical" href="https://CREIndia.org/donate" />
</svelte:head>

<Section ground="mist" ariaLabelledby="donate-hero-heading" padded={false} class="py-14 md:py-20">
	<div class="max-w-3xl" data-enter>
		<p class="text-xs font-bold uppercase tracking-[0.12em] text-[var(--cre-text-brand)] sm:text-sm">
			{SITE_INFO.legalName} · Section 8 Non-Profit
		</p>
		<h1
			id="donate-hero-heading"
			class="mt-4 text-3xl font-bold leading-[1.1] text-[var(--cre-text-brand)] sm:text-5xl"
		>
			Support rabies elimination and One Health in India
		</h1>
		<p class="mt-5 max-w-[65ch] text-base leading-relaxed text-[var(--cre-text-secondary)] sm:text-lg">
			{SECTION_8_DISCLOSURE}
		</p>
		<div class="mt-8 flex flex-wrap gap-3">
			<Button href="#upi-giving" variant="accent" size="md">Scan UPI QR to donate</Button>
			<a
				href="/get-involved#partner"
				class="cre-btn inline-flex min-h-[var(--cre-touch-min)] items-center justify-center gap-2 rounded-[var(--cre-radius-md)] border-[1.5px] border-[var(--cre-border-strong)] bg-white px-5 py-2.5 text-base font-bold leading-[1.2] text-[var(--cre-text-brand)] no-underline hover:bg-[var(--cre-bg-muted)]"
			>
				Explore CSR partnerships
			</a>
		</div>
	</div>
</Section>

<Section ground="canvas" id="upi-giving" ariaLabelledby="upi-giving-heading">
	<div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
		<div class="min-w-0 space-y-5 lg:col-span-5">
			<div class="space-y-2">
				<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
					Official UPI Giving
				</p>
				<h2
					id="upi-giving-heading"
					class="text-2xl font-bold leading-tight text-[var(--cre-text-primary)] sm:text-3xl"
				>
					Give directly to {UPI_DETAILS.accountName}
				</h2>
			</div>

			<div
				class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-default)] bg-white p-5 text-center text-[var(--cre-ink-900)]"
			>
				<img
					src={UPI_DETAILS.qrImage}
					alt={UPI_DETAILS.qrAlt}
					width="260"
					height="260"
					class="mx-auto block h-auto w-full max-w-[260px]"
				/>
				<p class="mt-3 text-sm font-semibold text-[var(--cre-ink-900)]">
					Scan with any UPI app (BHIM, Google Pay, PhonePe, Paytm)
				</p>
				<img
					src={UPI_DETAILS.upiBannerImage}
					alt={UPI_DETAILS.upiBannerAlt}
					width="240"
					height="60"
					class="mx-auto mt-3 block h-auto w-full max-w-[240px]"
				/>
			</div>

			<UpiCopyBox upiId={UPI_DETAILS.upiId} />

			<p
				class="rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-4 text-sm leading-relaxed text-[var(--cre-text-secondary)]"
			>
				JH CREIndia Foundation never asks for UPI PINs, card details, or passwords on this website.
				After completing your transfer,
				<a
					href="#receipt-request"
					class="font-semibold text-[var(--cre-text-link)] underline underline-offset-2"
				>
					request a formal receipt below
				</a>.
			</p>
		</div>

		<div class="min-w-0 lg:col-span-7">
			<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
				Where Contributions Go
			</p>
			<h2
				class="mt-2 text-2xl font-bold leading-tight text-[var(--cre-text-primary)] sm:text-3xl"
			>
				Practical public-health priorities anchored to field records
			</h2>
			<p class="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				We publish operational totals from active campaigns instead of arbitrary per-rupee slogans.
				Every contribution strengthens the four core pillars documented below.
			</p>

			<ol class="mt-8 divide-y divide-[var(--cre-border-subtle)] border-y border-[var(--cre-border-subtle)]">
				{#each DONATION_IMPACT_AREAS as area, index (area.id)}
					<li class="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-4">
						<div class="sm:col-span-1">
							<span class="font-mono text-sm font-bold text-[var(--cre-text-brand)]">
								0{index + 1}
							</span>
						</div>
						<div class="space-y-1.5 sm:col-span-11">
							<h3 class="text-lg font-bold text-[var(--cre-text-primary)]">{area.title}</h3>
							<p class="text-base leading-relaxed text-[var(--cre-text-secondary)]">
								{area.description}
							</p>
							<p class="text-sm font-semibold text-[var(--cre-text-brand)]">
								Verified context: {area.metricContext}
							</p>
						</div>
					</li>
				{/each}
			</ol>

			<div class="mt-8">
				<Button href="/impact" variant="secondary" size="md">Review full impact evidence</Button>
			</div>
		</div>
	</div>
</Section>

<Section ground="mist" id="csr-brief" ariaLabelledby="csr-brief-heading">
	<div class="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
		<div class="min-w-0 lg:col-span-5">
			<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
				Corporate & Institutional Giving
			</p>
			<h2
				id="csr-brief-heading"
				class="mt-2 text-2xl font-bold leading-tight text-[var(--cre-text-primary)] sm:text-3xl"
			>
				{CSR_PARTNERSHIP_BRIEF.heading}
			</h2>
			<p class="mt-4 max-w-[60ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				{CSR_PARTNERSHIP_BRIEF.summary}
			</p>
			<div class="mt-7 flex flex-wrap gap-3">
				<Button href="/get-involved#partner" variant="primary" size="md">
					Discuss a CSR partnership
				</Button>
				<Button href="/resources" variant="secondary" size="md">Download recent reports</Button>
			</div>
		</div>

		<div class="min-w-0 space-y-6 lg:col-span-7">
			<dl class="divide-y divide-[var(--cre-border-default)] border-y border-[var(--cre-border-default)]">
				{#each CSR_PARTNERSHIP_BRIEF.credentials as credential (credential.label)}
					<div class="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-4">
						<dt class="text-sm font-bold text-[var(--cre-text-primary)] sm:col-span-4">
							{credential.label}
						</dt>
						<dd class="text-sm leading-relaxed text-[var(--cre-text-secondary)] sm:col-span-8">
							{credential.detail}
						</dd>
					</div>
				{/each}
			</dl>
			<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)]">
				Need statutory documents before initiating a grant or bank transfer? Email
				<a
					href={SITE_INFO.emailHref}
					class="font-semibold text-[var(--cre-text-link)] underline underline-offset-2"
				>
					{SITE_INFO.email}
				</a>
				to request JH CREIndia Foundation compliance records directly.
			</p>
		</div>
	</div>
</Section>

<Section ground="sand" id="receipt-request" ariaLabelledby="receipt-request-heading">
	<div class="mx-auto max-w-3xl">
		<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
			Donor Acknowledgement
		</p>
		<h2
			id="receipt-request-heading"
			class="mt-2 text-2xl font-bold leading-tight text-[var(--cre-text-primary)] sm:text-3xl"
		>
			Request a tax-exemption receipt
		</h2>
		<p class="mt-3 max-w-[65ch] text-base leading-relaxed text-[var(--cre-text-secondary)]">
			Already transferred your contribution via UPI? Log your transaction details below so our team
			can match the UTR reference and prepare your formal receipt acknowledgement.
		</p>

		<div class="mt-8">
			{#if isSuccess && donateForm && donateForm.success}
				<FormConfirmation
					bind:containerEl={confirmationEl}
					title="Receipt request recorded"
					message={'message' in donateForm && donateForm.message
						? donateForm.message
						: 'Your tax-exemption receipt request has been recorded.'}
					referenceId={donateForm.referenceId}
					details={confirmationDetails}
					note={'note' in donateForm ? donateForm.note : undefined}
					actionLabel="Review our Privacy Policy"
					actionHref="/privacy"
					resetLabel="Submit another receipt request"
					onReset={resetToForm}
				/>
			{:else}
				<form
					method="POST"
					novalidate
					use:enhance={handleEnhance}
					class="space-y-6 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6 text-[var(--cre-text-primary)] sm:p-8"
				>
					<FormErrorSummary
						errors={formErrors}
						heading={errorSummaryHeading}
						{fieldLabels}
						idPrefix="donate-"
						bind:summaryEl={errorSummaryEl}
					/>

					<div class="sr-only" aria-hidden="true">
						<label for="donate-website">Leave blank</label>
						<input
							id="donate-website"
							name="website"
							type="text"
							tabindex="-1"
							autocomplete="off"
						/>
					</div>

					<div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
						<FormField
							id="donate-fullName"
							label="Donor full name"
							required
							error={formErrors.fullName}
						>
							<input
								id="donate-fullName"
								name="fullName"
								type="text"
								required
								autocomplete="name"
								value={formValues.fullName ?? ''}
								aria-invalid={formErrors.fullName ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-fullName',
									false,
									Boolean(formErrors.fullName)
								)}
								class={getInputClass(Boolean(formErrors.fullName))}
							/>
						</FormField>

						<FormField
							id="donate-email"
							label="Email address"
							required
							hint="Receipt correspondence will be directed here."
							error={formErrors.email}
						>
							<input
								id="donate-email"
								name="email"
								type="email"
								required
								autocomplete="email"
								value={formValues.email ?? ''}
								aria-invalid={formErrors.email ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-email',
									true,
									Boolean(formErrors.email)
								)}
								class={getInputClass(Boolean(formErrors.email))}
							/>
						</FormField>

						<FormField
							id="donate-phone"
							label="Phone number"
							hint="Optional — helpful if our team needs to clarify a UTR."
							error={formErrors.phone}
						>
							<input
								id="donate-phone"
								name="phone"
								type="tel"
								autocomplete="tel"
								value={formValues.phone ?? ''}
								aria-invalid={formErrors.phone ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-phone',
									true,
									Boolean(formErrors.phone)
								)}
								class={getInputClass(Boolean(formErrors.phone))}
							/>
						</FormField>

						<FormField
							id="donate-donorType"
							label="Donor category"
							required
							error={formErrors.donorType}
						>
							<select
								id="donate-donorType"
								name="donorType"
								required
								value={formValues.donorType || 'individual'}
								aria-invalid={formErrors.donorType ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-donorType',
									false,
									Boolean(formErrors.donorType)
								)}
								class={getInputClass(Boolean(formErrors.donorType))}
							>
								<option value="individual">Individual</option>
								<option value="csr">CSR Programme</option>
								<option value="institution">Institution or Foundation</option>
							</select>
						</FormField>

						<FormField
							id="donate-organisation"
							label="Organisation name"
							hint="Optional — include if giving on behalf of a company or trust."
							error={formErrors.organisation}
							class="sm:col-span-2"
						>
							<input
								id="donate-organisation"
								name="organisation"
								type="text"
								autocomplete="organization"
								value={formValues.organisation ?? ''}
								aria-invalid={formErrors.organisation ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-organisation',
									true,
									Boolean(formErrors.organisation)
								)}
								class={getInputClass(Boolean(formErrors.organisation))}
							/>
						</FormField>

						<FormField
							id="donate-amountInr"
							label="Donation amount (INR)"
							required
							error={formErrors.amountInr}
						>
							<input
								id="donate-amountInr"
								name="amountInr"
								type="number"
								inputmode="decimal"
								min="1"
								step="any"
								required
								value={formValues.amountInr ?? ''}
								aria-invalid={formErrors.amountInr ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-amountInr',
									false,
									Boolean(formErrors.amountInr)
								)}
								class={getInputClass(Boolean(formErrors.amountInr))}
							/>
						</FormField>

						<FormField
							id="donate-transactionDate"
							label="Transaction date"
							required
							error={formErrors.transactionDate}
						>
							<input
								id="donate-transactionDate"
								name="transactionDate"
								type="date"
								required
								autocomplete="off"
								value={formValues.transactionDate ?? ''}
								aria-invalid={formErrors.transactionDate ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-transactionDate',
									false,
									Boolean(formErrors.transactionDate)
								)}
								class={getInputClass(Boolean(formErrors.transactionDate))}
							/>
						</FormField>

						<FormField
							id="donate-utrReference"
							label="UPI UTR or reference ID"
							required
							hint="6 to 40 letters, digits, or hyphens from your UPI payment receipt."
							error={formErrors.utrReference}
						>
							<input
								id="donate-utrReference"
								name="utrReference"
								type="text"
								required
								autocomplete="off"
								value={formValues.utrReference ?? ''}
								aria-invalid={formErrors.utrReference ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-utrReference',
									true,
									Boolean(formErrors.utrReference)
								)}
								class={getInputClass(Boolean(formErrors.utrReference))}
							/>
						</FormField>

						<FormField
							id="donate-pan"
							label="PAN"
							hint="Optional — needed only if required on your tax-exemption receipt. Never logged in server records."
							error={formErrors.pan}
						>
							<input
								id="donate-pan"
								name="pan"
								type="text"
								maxlength="10"
								autocomplete="off"
								placeholder="ABCDE1234F"
								value={formValues.pan ?? ''}
								aria-invalid={formErrors.pan ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-pan',
									true,
									Boolean(formErrors.pan)
								)}
								class="{getInputClass(Boolean(formErrors.pan))} uppercase"
							/>
						</FormField>

						<FormField
							id="donate-notes"
							label="Additional notes"
							hint="Optional — mention any designated district drive or acknowledgement instructions."
							error={formErrors.notes}
							class="sm:col-span-2"
						>
							<textarea
								id="donate-notes"
								name="notes"
								rows="3"
								aria-invalid={formErrors.notes ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-notes',
									true,
									Boolean(formErrors.notes)
								)}
								class={getInputClass(Boolean(formErrors.notes))}
								>{formValues.notes ?? ''}</textarea
							>
						</FormField>
					</div>

					<div class="space-y-1.5">
						<label
							for="donate-consent"
							class="flex min-h-[var(--cre-touch-min)] cursor-pointer items-start gap-3 py-1.5 text-sm leading-relaxed text-[var(--cre-text-primary)]"
						>
							<input
								id="donate-consent"
								name="consent"
								type="checkbox"
								required
								checked={consentChecked}
								aria-invalid={formErrors.consent ? 'true' : undefined}
								aria-describedby={getFieldDescribedBy(
									'donate-consent',
									false,
									Boolean(formErrors.consent)
								)}
								class="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[var(--cre-navy-900)]"
							/>
							<span>
								I confirm these transfer details are accurate and may be used strictly to issue my
								donation receipt acknowledgement, as described in the
								<a
									href="/privacy"
									class="font-semibold text-[var(--cre-text-link)] underline underline-offset-2"
								>
									Privacy Policy
								</a>.
							</span>
						</label>
						{#if formErrors.consent}
							<p
								id="donate-consent-error"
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
								<span>{formErrors.consent}</span>
							</p>
						{/if}
					</div>

					<div class="pt-2">
						<Button type="submit" variant="primary" size="md" disabled={submitting}>
							{submitting ? 'Recording receipt request…' : 'Request donor receipt'}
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
