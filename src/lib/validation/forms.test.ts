// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import { existsSync } from 'node:fs';
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import { resolve } from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
	FormConfirmation,
	FormErrorSummary,
	FormField,
	UpiCopyBox
} from '$lib/components/forms';
import {
	CONTACT_EXTENDED,
	CSR_PARTNERSHIP_BRIEF,
	DONATION_IMPACT_AREAS,
	PRIVACY_EFFECTIVE_DATE,
	PRIVACY_SECTIONS,
	SECTION_8_DISCLOSURE,
	SPONSORSHIP_OPTIONS,
	UPI_DETAILS,
	VOLUNTEER_CONTEXT_NOTE,
	VOLUNTEER_TRACKS
} from '$lib/data/conversion';
import {
	cleanText,
	createReferenceId,
	getFieldDescribedBy,
	getInputClass,
	isHoneypotTriggered,
	isValidEmail,
	isValidIndianPhone,
	maskPan,
	validateContactForm,
	validateDonationReceipt,
	validateNewsletterForm,
	validatePartnerForm,
	validateVolunteerForm
} from '$lib/validation/forms';

function makeFormData(entries: Record<string, string>): FormData {
	const formData = new FormData();
	for (const [key, value] of Object.entries(entries)) {
		formData.append(key, value);
	}
	return formData;
}

describe('conversion.ts integrity', () => {
	const allConversionExports = {
		UPI_DETAILS,
		CONTACT_EXTENDED,
		SECTION_8_DISCLOSURE,
		DONATION_IMPACT_AREAS,
		CSR_PARTNERSHIP_BRIEF,
		VOLUNTEER_CONTEXT_NOTE,
		VOLUNTEER_TRACKS,
		SPONSORSHIP_OPTIONS,
		PRIVACY_EFFECTIVE_DATE,
		PRIVACY_SECTIONS
	};
	const serialized = JSON.stringify(allConversionExports);

	it('exports official UPI metadata pointing to existing /media/official assets', () => {
		const rootDir = (globalThis as unknown as { process: { cwd: () => string } }).process.cwd();

		expect(UPI_DETAILS.accountName).toBe('JH CreIndia Foundation');
		expect(UPI_DETAILS.upiId).toBe('CREIndia@sbi');
		expect(UPI_DETAILS.qrImage).toMatch(/^\/media\/official\/.+\.png$/);
		expect(UPI_DETAILS.upiBannerImage).toMatch(/^\/media\/official\/.+\.png$/);
		expect(existsSync(resolve(rootDir, `static${UPI_DETAILS.qrImage}`))).toBe(true);
		expect(existsSync(resolve(rootDir, `static${UPI_DETAILS.upiBannerImage}`))).toBe(true);
	});

	it('uses the verified primary WhatsApp number and excludes legacy secondary numbers', () => {
		expect(CONTACT_EXTENDED.whatsappHref).toBe('https://wa.me/919181936406');
		expect(serialized).not.toContain('7738088699');
		expect(serialized).not.toContain('7738-088-699');
		expect(CONTACT_EXTENDED.mapEmbedUrl).toContain('26.196772');
		expect(CONTACT_EXTENDED.mapEmbedUrl).toContain('91.696194');
	});

	it('exports complete donation impact, CSR, volunteer, sponsorship, and privacy datasets', () => {
		expect(DONATION_IMPACT_AREAS).toHaveLength(4);
		expect(VOLUNTEER_TRACKS).toHaveLength(4);
		expect(SPONSORSHIP_OPTIONS).toHaveLength(3);
		expect(CSR_PARTNERSHIP_BRIEF.credentials.length).toBeGreaterThanOrEqual(4);
		expect(CSR_PARTNERSHIP_BRIEF.deliverables.length).toBeGreaterThanOrEqual(3);

		expect(PRIVACY_SECTIONS.length).toBeGreaterThanOrEqual(6);
		const ids = PRIVACY_SECTIONS.map((section) => section.id);
		expect(new Set(ids).size).toBe(ids.length);
		for (const section of PRIVACY_SECTIONS) {
			expect(section.title.trim().length).toBeGreaterThan(0);
			expect(section.paragraphs.length).toBeGreaterThan(0);
			for (const paragraph of section.paragraphs) {
				expect(paragraph.trim().length).toBeGreaterThan(20);
			}
		}
	});

	it('contains zero placeholder tokens, invented certificate numbers, or banned copy', () => {
		// Bracketed placeholders such as X, CIN, 80G, or 12A
		expect(serialized).not.toMatch(/\[(?:X|CIN|80G|12A)\]/i);
		// Indian CIN format: U/L + 5 digits + 2 letters + 4 digits + 3 letters + 6 digits
		expect(serialized).not.toMatch(/\b[UL]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b/);
		// Common invented 12A/80G certificate numbers
		expect(serialized).not.toMatch(/\b(?:80G|12A)\s*(?:no\.?|number|#|:)\s*[A-Z0-9/-]+/i);

		const bannedPatterns = [
			/\bsynergy\b/i,
			/\belevate\b/i,
			/\bgame-changer\b/i,
			/\bseamless\b/i,
			/\bstrays?\b/i,
			/\blearn more\b/i,
			/\bread more\b/i,
			/\bclick here\b/i,
			/\bexplore more\b/i
		];
		for (const pattern of bannedPatterns) {
			expect(serialized).not.toMatch(pattern);
		}
	});
});

describe('forms.ts helpers and validators', () => {
	const fixedNow = new Date('2026-12-19T12:00:00Z');

	it('normalizes text, validates emails and phones, masks PAN, and checks honeypot', () => {
		expect(cleanText('  hello\r\nworld\0  ')).toBe('hello\nworld');
		expect(cleanText(null)).toBe('');
		expect(cleanText('abcdef', 3)).toBe('abc');

		expect(isValidEmail('info@CREIndia.org')).toBe(true);
		expect(isValidEmail('bad email@CREIndia.org')).toBe(false);
		expect(isValidEmail('missing@domain')).toBe(false);
		expect(isValidEmail('.lead@domain.org')).toBe(false);

		expect(isValidIndianPhone('(+91) 9181936406')).toBe(true);
		expect(isValidIndianPhone('+91 91819-36406')).toBe(true);
		expect(isValidIndianPhone('9181936406')).toBe(true);
		expect(isValidIndianPhone('918+1936406')).toBe(false);
		expect(isValidIndianPhone('12345')).toBe(false);
		expect(isValidIndianPhone('abc9181936406')).toBe(false);

		const masked = maskPan('abcde1234f');
		expect(masked).toBe('XXXXX1234F');
		expect(masked).not.toBe('ABCDE1234F');

		expect(getFieldDescribedBy('email', false, false)).toBeUndefined();
		expect(getFieldDescribedBy('email', true, false)).toBe('email-hint');
		expect(getFieldDescribedBy('email', false, true)).toBe('email-error');
		expect(getFieldDescribedBy('email', true, true)).toBe('email-hint email-error');

		expect(getInputClass(false)).toContain('min-h-[var(--cre-touch-min)]');
		expect(getInputClass(true)).toContain('border-[var(--cre-error-700)]');

		expect(createReferenceId('DON', fixedNow)).toMatch(/^DON-20261219-[0-9A-F]{6}$/);
		expect(isHoneypotTriggered(makeFormData({ website: '' }))).toBe(false);
		expect(isHoneypotTriggered(makeFormData({ website: 'https://spam.invalid' }))).toBe(true);
	});

	describe('validateDonationReceipt', () => {
		it('rejects empty submission with all required per-field errors', () => {
			const result = validateDonationReceipt(new FormData(), fixedNow);
			expect(result.ok).toBe(false);
			if (!result.ok) {
				for (const field of [
					'fullName',
					'email',
					'donorType',
					'amountInr',
					'transactionDate',
					'utrReference',
					'consent'
				]) {
					expect(result.errors[field]).toBeTruthy();
				}
			}
		});

		it('rejects zero/negative amounts, malformed PAN, and future dates while preserving values', () => {
			const result = validateDonationReceipt(
				makeFormData({
					fullName: 'Ananya Das',
					email: 'ananya@example.org',
					donorType: 'individual',
					amountInr: '-500',
					transactionDate: '2026-12-22',
					utrReference: 'UTR123456789',
					pan: 'ABC123',
					consent: 'on'
				}),
				fixedNow
			);

			expect(result.ok).toBe(false);
			if (!result.ok) {
				expect(result.errors.amountInr).toBeTruthy();
				expect(result.errors.transactionDate).toBeTruthy();
				expect(result.errors.pan).toBeTruthy();
				expect(result.values.fullName).toBe('Ananya Das');
				expect(result.values.email).toBe('ananya@example.org');
			}

			const zeroAmount = validateDonationReceipt(
				makeFormData({
					fullName: 'Ananya Das',
					email: 'ananya@example.org',
					donorType: 'individual',
					amountInr: '0',
					transactionDate: '2026-12-19',
					utrReference: 'UTR123456789',
					consent: 'on'
				}),
				fixedNow
			);
			expect(zeroAmount.ok).toBe(false);
		});

		it('accepts valid donation receipt, IST +1 day tolerance, comma amount, and uppercases PAN', () => {
			const result = validateDonationReceipt(
				makeFormData({
					fullName: '  Rohan Sharma  ',
					email: 'rohan@example.org',
					donorType: 'csr',
					organisation: 'Assam Community Trust',
					amountInr: '25,000',
					transactionDate: '2026-12-20',
					utrReference: 'SBI-20261220-9911',
					pan: 'abcde1234f',
					phone: '+91 9876543210',
					notes: 'For Udalguri vaccination camp',
					consent: 'on'
				}),
				fixedNow
			);

			expect(result.ok).toBe(true);
			if (result.ok) {
				expect(result.data.fullName).toBe('Rohan Sharma');
				expect(result.data.amountInr).toBe(25000);
				expect(result.data.pan).toBe('ABCDE1234F');
				expect(result.data.donorType).toBe('csr');
			}
		});
	});

	it('validates volunteer form submissions', () => {
		const invalid = validateVolunteerForm(
			makeFormData({
				fullName: 'A',
				email: 'not-an-email',
				track: 'unknown-track',
				location: '',
				availability: '',
				motivation: 'Too short'
			})
		);
		expect(invalid.ok).toBe(false);
		if (!invalid.ok) {
			expect(invalid.errors.fullName).toBeTruthy();
			expect(invalid.errors.email).toBeTruthy();
			expect(invalid.errors.track).toBeTruthy();
			expect(invalid.errors.location).toBeTruthy();
			expect(invalid.errors.availability).toBeTruthy();
			expect(invalid.errors.motivation).toBeTruthy();
			expect(invalid.errors.consent).toBeTruthy();
		}

		const valid = validateVolunteerForm(
			makeFormData({
				fullName: 'Priya Kalita',
				email: 'priya@example.org',
				track: 'field-outreach',
				location: 'Guwahati, Assam',
				availability: 'Weekends, Jan–Mar 2027',
				motivation: 'I would like to assist community rabies awareness workshops in local schools.',
				phone: '9876543210',
				background: 'MPH student',
				consent: 'true'
			})
		);
		expect(valid.ok).toBe(true);
		if (valid.ok) {
			expect(valid.data.track).toBe('field-outreach');
			expect(valid.data.background).toBe('MPH student');
		}
	});

	it('validates partner/CSR form submissions', () => {
		const invalid = validatePartnerForm(
			makeFormData({
				contactName: '',
				organisation: '',
				email: 'bad',
				partnerType: 'commercial',
				focusArea: '',
				message: 'Hi there'
			})
		);
		expect(invalid.ok).toBe(false);
		if (!invalid.ok) {
			expect(invalid.errors.contactName).toBeTruthy();
			expect(invalid.errors.organisation).toBeTruthy();
			expect(invalid.errors.email).toBeTruthy();
			expect(invalid.errors.partnerType).toBeTruthy();
			expect(invalid.errors.focusArea).toBeTruthy();
			expect(invalid.errors.message).toBeTruthy();
			expect(invalid.errors.consent).toBeTruthy();
		}

		const valid = validatePartnerForm(
			makeFormData({
				contactName: 'Dr. Kavita Rao',
				organisation: 'North East Health Foundation',
				email: 'kavita@example.org',
				partnerType: 'vaccination-sponsorship',
				focusArea: 'District Mass Vaccination Drive',
				districtOrRegion: 'Udalguri, Assam',
				message:
					'We are exploring a multi-month district vaccination drive supported by GPS and QR tracking.',
				consent: 'yes'
			})
		);
		expect(valid.ok).toBe(true);
		if (valid.ok) {
			expect(valid.data.partnerType).toBe('vaccination-sponsorship');
			expect(valid.data.districtOrRegion).toBe('Udalguri, Assam');
		}
	});

	it('validates newsletter form submissions and defaults interest to all', () => {
		const invalid = validateNewsletterForm(
			makeFormData({ email: 'nope', interest: 'invalid' })
		);
		expect(invalid.ok).toBe(false);
		if (!invalid.ok) {
			expect(invalid.errors.email).toBeTruthy();
			expect(invalid.errors.interest).toBeTruthy();
			expect(invalid.errors.consent).toBeTruthy();
		}

		const valid = validateNewsletterForm(
			makeFormData({
				email: 'reader@example.org',
				firstName: '  Arjun  ',
				consent: 'on'
			})
		);
		expect(valid.ok).toBe(true);
		if (valid.ok) {
			expect(valid.data.interest).toBe('all');
			expect(valid.data.firstName).toBe('Arjun');
		}
	});

	it('validates contact form submissions', () => {
		const invalid = validateContactForm(
			makeFormData({
				name: '',
				email: 'invalid',
				subject: 'Hi',
				message: 'Short note',
				phone: '123'
			})
		);
		expect(invalid.ok).toBe(false);
		if (!invalid.ok) {
			expect(invalid.errors.name).toBeTruthy();
			expect(invalid.errors.email).toBeTruthy();
			expect(invalid.errors.subject).toBeTruthy();
			expect(invalid.errors.message).toBeTruthy();
			expect(invalid.errors.phone).toBeTruthy();
			expect(invalid.errors.consent).toBeTruthy();
		}

		const valid = validateContactForm(
			makeFormData({
				name: 'Meera Nair',
				email: 'meera@example.org',
				subject: 'School workshop request',
				message: 'We would like to request Assamese bite-prevention posters for two rural schools.',
				consent: 'on'
			})
		);
		expect(valid.ok).toBe(true);
		if (valid.ok) {
			expect(valid.data.subject).toBe('School workshop request');
		}
	});
});

describe('Accessible form components', () => {
	const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
	const originalExecCommandDescriptor = Object.getOwnPropertyDescriptor(document, 'execCommand');

	afterEach(() => {
		if (originalClipboardDescriptor) {
			Object.defineProperty(navigator, 'clipboard', originalClipboardDescriptor);
		} else {
			Object.defineProperty(navigator, 'clipboard', {
				configurable: true,
				value: undefined
			});
		}

		if (originalExecCommandDescriptor) {
			Object.defineProperty(document, 'execCommand', originalExecCommandDescriptor);
		} else {
			Object.defineProperty(document, 'execCommand', {
				configurable: true,
				value: undefined
			});
		}

		vi.restoreAllMocks();
	});

	it('FormField pairs label, required indicator, hint, and role="alert" error with icon', () => {
		const { container } = render(FormField, {
			id: 'email',
			label: 'Email address',
			required: true,
			hint: 'Used only to reply to your request.',
			error: 'Enter a valid email address.',
			children: createRawSnippet(() => ({
				render: () => '<input id="email" type="email" />'
			}))
		});

		const label = container.querySelector('label[for="email"]');
		expect(label).not.toBeNull();
		expect(label?.textContent).toContain('(required)');

		expect(document.getElementById('email-hint')).toHaveTextContent(
			'Used only to reply to your request.'
		);

		const alert = screen.getByRole('alert');
		expect(alert).toHaveAttribute('id', 'email-error');
		expect(alert).toHaveTextContent('Enter a valid email address.');
		expect(alert.querySelector('svg[aria-hidden="true"]')).not.toBeNull();
	});

	it('FormErrorSummary stays hidden when empty and links each field when errors exist', () => {
		const emptyRender = render(FormErrorSummary, { errors: {} });
		expect(emptyRender.container.querySelector('[role="alert"]')).toBeNull();
		emptyRender.unmount();

		render(FormErrorSummary, {
			errors: { email: 'Enter a valid email.', utrReference: 'Enter UTR ID.' },
			fieldLabels: { email: 'Email', utrReference: 'UTR reference' },
			idPrefix: 'donate-'
		});

		const alert = screen.getByRole('alert');
		expect(alert).toHaveAttribute('tabindex', '-1');
		const emailLink = screen.getByRole('link', { name: /Email: Enter a valid email\./ });
		const utrLink = screen.getByRole('link', { name: /UTR reference: Enter UTR ID\./ });
		expect(emailLink).toHaveAttribute('href', '#donate-email');
		expect(utrLink).toHaveAttribute('href', '#donate-utrReference');
	});

	it('FormConfirmation renders status region, reference ID, details, and reset action', async () => {
		const onReset = vi.fn();
		render(FormConfirmation, {
			title: 'Receipt request received',
			message: 'Thank you for supporting JH CreIndia Foundation.',
			referenceId: 'DON-20261219-ABC123',
			details: [
				{ label: 'Donor', value: 'Ananya Das' },
				{ label: 'Masked PAN', value: 'XXXXX1234F' }
			],
			note: 'Our team replies within 2 to 3 working days.',
			onReset
		});

		const status = screen.getByRole('status');
		expect(status).toHaveAttribute('aria-live', 'polite');
		expect(status).toHaveTextContent('DON-20261219-ABC123');
		expect(status).toHaveTextContent('Ananya Das');
		expect(status).toHaveTextContent('XXXXX1234F');

		await fireEvent.click(screen.getByRole('button', { name: 'Submit another response' }));
		expect(onReset).toHaveBeenCalledTimes(1);
	});

	it('UpiCopyBox copies CREIndia@sbi via Clipboard API and announces status', async () => {
		const writeText = vi.fn().mockResolvedValue(undefined);
		Object.defineProperty(navigator, 'clipboard', {
			configurable: true,
			value: { writeText }
		});

		render(UpiCopyBox, { upiId: 'CREIndia@sbi' });
		expect(screen.getByText('CREIndia@sbi')).toBeInTheDocument();

		await fireEvent.click(screen.getByRole('button', { name: 'Copy UPI ID' }));

		await waitFor(() => {
			expect(writeText).toHaveBeenCalledWith('CREIndia@sbi');
			expect(screen.getByRole('button', { name: 'UPI ID copied' })).toBeInTheDocument();
			expect(screen.getByRole('status')).toHaveTextContent('Copied CREIndia@sbi to your clipboard.');
		});
	});

	it('UpiCopyBox falls back to manual-copy guidance when clipboard APIs are unavailable', async () => {
		Object.defineProperty(navigator, 'clipboard', {
			configurable: true,
			value: undefined
		});
		Object.defineProperty(document, 'execCommand', {
			configurable: true,
			value: undefined
		});

		render(UpiCopyBox, { upiId: 'CREIndia@sbi' });
		await fireEvent.click(screen.getByRole('button', { name: 'Copy UPI ID' }));

		await waitFor(() => {
			expect(screen.getByRole('status')).toHaveTextContent(
				'Select the UPI ID above and press Ctrl+C (Cmd+C on Mac) to copy.'
			);
		});
	});

	it('UpiCopyBox falls back to execCommand when Clipboard API rejects', async () => {
		const writeText = vi.fn().mockRejectedValue(new Error('Permission denied'));
		const execCommand = vi.fn().mockReturnValue(true);
		Object.defineProperty(navigator, 'clipboard', {
			configurable: true,
			value: { writeText }
		});
		Object.defineProperty(document, 'execCommand', {
			configurable: true,
			value: execCommand
		});

		render(UpiCopyBox, { upiId: 'CREIndia@sbi' });
		await fireEvent.click(screen.getByRole('button', { name: 'Copy UPI ID' }));

		await waitFor(() => {
			expect(execCommand).toHaveBeenCalledWith('copy');
			expect(screen.getByRole('button', { name: 'UPI ID copied' })).toBeInTheDocument();
			expect(screen.getByRole('status')).toHaveTextContent('Copied CREIndia@sbi to your clipboard.');
		});
	});
});
