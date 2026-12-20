import { isActionFailure } from '@sveltejs/kit';
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { actions as donateActions } from './donate/+page.server';
import DonatePage from './donate/+page.svelte';
import type { ActionData as DonateActionData } from './donate/$types';
import { actions as getInvolvedActions } from './get-involved/+page.server';
import GetInvolvedPage from './get-involved/+page.svelte';
import type { ActionData as GetInvolvedActionData } from './get-involved/$types';

type DonateEvent = Parameters<NonNullable<typeof donateActions.default>>[0];
type VolunteerEvent = Parameters<NonNullable<typeof getInvolvedActions.volunteer>>[0];
type PartnerEvent = Parameters<NonNullable<typeof getInvolvedActions.partner>>[0];
type NewsletterEvent = Parameters<NonNullable<typeof getInvolvedActions.newsletter>>[0];

interface FailurePayload {
	formId: string;
	success: false;
	values: Record<string, string>;
	errors: Record<string, string>;
	summary: string;
}

function getFailureData(res: unknown): FailurePayload {
	return (res as { status: number; data: FailurePayload }).data;
}

function makeFormEvent<T>(fields: Record<string, string>): T {
	const formData = new FormData();
	for (const [key, value] of Object.entries(fields)) {
		formData.set(key, value);
	}
	const request = new Request('http://localhost/test', {
		method: 'POST',
		body: formData
	});
	return { request } as unknown as T;
}

describe('/donate server action and page', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('rejects empty/invalid submissions with HTTP 400, per-field errors, and preserved values', async () => {
		const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
		const action = donateActions.default!;
		const res = await action(
			makeFormEvent<DonateEvent>({
				fullName: 'A',
				email: 'invalid-email',
				donorType: 'individual',
				amountInr: '-50',
				transactionDate: '2099-01-01',
				utrReference: '12',
				consent: ''
			})
		);

		expect(isActionFailure(res)).toBe(true);
		if (!isActionFailure(res)) return;

		expect(res.status).toBe(400);
		const data = getFailureData(res);
		expect(data.formId).toBe('donate');
		expect(data.success).toBe(false);
		expect(data.errors).toMatchObject({
			fullName: expect.any(String),
			email: expect.any(String),
			amountInr: expect.any(String),
			transactionDate: expect.any(String),
			utrReference: expect.any(String),
			consent: expect.any(String)
		});
		expect(data.values).toMatchObject({
			fullName: 'A',
			email: 'invalid-email',
			utrReference: '12'
		});
		expect(infoSpy).toHaveBeenCalledTimes(1);
		const logged = infoSpy.mock.calls.flat().join(' ');
		expect(logged).not.toContain('invalid-email');
	});

	it('rejects malformed PAN values', async () => {
		vi.spyOn(console, 'info').mockImplementation(() => {});
		const action = donateActions.default!;
		const res = await action(
			makeFormEvent<DonateEvent>({
				fullName: 'Meera Nair',
				email: 'meera@example.org',
				donorType: 'individual',
				amountInr: '1500',
				transactionDate: '2026-12-01',
				utrReference: 'UTR12345678',
				pan: 'BADPAN',
				consent: 'on'
			})
		);

		expect(isActionFailure(res)).toBe(true);
		if (!isActionFailure(res)) return;
		expect(res.status).toBe(400);
		const data = getFailureData(res);
		expect(data.errors.pan).toBeTruthy();
	});

	it('accepts valid donation receipt request, masks PAN, and never logs raw PAN or PII', async () => {
		const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
		const action = donateActions.default!;
		const rawPan = 'ABCDE1234F';
		const donorEmail = 'arjun.das@example.org';
		const donorName = 'Arjun Das';
		const donorPhone = '+91 9876543210';

		const res = await action(
			makeFormEvent<DonateEvent>({
				fullName: donorName,
				email: donorEmail,
				phone: donorPhone,
				donorType: 'csr',
				organisation: 'Assam Public Health Trust',
				amountInr: '5000',
				transactionDate: '2026-12-01',
				utrReference: 'SBI9988776655',
				pan: rawPan,
				consent: 'on'
			})
		);

		expect(isActionFailure(res)).toBe(false);
		if (!res || isActionFailure(res)) return;

		expect(res.formId).toBe('donate');
		expect(res.success).toBe(true);
		expect(res.referenceId).toMatch(/^DON-\d{8}-[0-9A-F]{6}$/);
		expect('maskedPan' in res && res.maskedPan).toBe('XXXXX1234F');
		expect('maskedPan' in res && res.maskedPan).not.toBe(rawPan);

		expect(infoSpy).toHaveBeenCalledTimes(1);
		const logged = infoSpy.mock.calls.flat().join(' ');
		expect(logged).not.toContain(rawPan);
		expect(logged).not.toContain(donorEmail);
		expect(logged).not.toContain(donorName);
		expect(logged).not.toContain(donorPhone);
	});

	it('silently accepts honeypot submissions without logging', async () => {
		const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
		const action = donateActions.default!;
		const res = await action(
			makeFormEvent<DonateEvent>({
				website: 'http://spam.invalid'
			})
		);

		expect(isActionFailure(res)).toBe(false);
		if (!res || isActionFailure(res)) return;
		expect(res.success).toBe(true);
		expect(res.referenceId).toMatch(/^DON-/);
		expect(infoSpy).not.toHaveBeenCalled();
	});

	it('renders /donate hero, Section 8 disclosure, UPI QR plate, copy button, and CSR link without placeholders', () => {
		const { container } = render(DonatePage, { props: { data: {}, form: null } });

		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
			'Support rabies elimination and One Health in India'
		);
		expect(container.textContent).toContain('JH CREIndia Foundation');
		expect(container.textContent).toContain('Section 8');

		const qrImg = container.querySelector('img[src="/media/official/QR_CREIndia.png"]');
		expect(qrImg).not.toBeNull();

		expect(container.textContent).toContain('CREIndia@sbi');
		expect(screen.getByRole('button', { name: /Copy UPI ID/i })).toBeInTheDocument();

		const partnerLinks = container.querySelectorAll('a[href="/get-involved#partner"]');
		expect(partnerLinks.length).toBeGreaterThanOrEqual(1);

		expect(container.textContent).not.toMatch(/\[X\]|\[80G\]|\[12A\]|\[CIN\]/i);
	});

	it('renders alert error summary, aria-invalid attributes, and inline errors on 400 failure state', () => {
		const failureForm: DonateActionData = {
			formId: 'donate',
			success: false,
			summary: 'Please review 2 highlighted fields before submitting.',
			values: {
				fullName: 'R',
				email: 'bad-email',
				donorType: 'individual',
				amountInr: '',
				transactionDate: '',
				utrReference: '',
				consent: ''
			},
			errors: {
				fullName: 'Enter the donor full name (2 to 120 characters).',
				email: 'Enter a valid email address for the receipt acknowledgement.'
			}
		};

		render(DonatePage, { props: { data: {}, form: failureForm } });

		const alerts = screen.getAllByRole('alert');
		expect(alerts.length).toBeGreaterThanOrEqual(3);
		expect(alerts[0]).toHaveTextContent('Please review 2 highlighted fields before submitting.');

		const nameInput = screen.getByLabelText(/Donor full name/i);
		expect(nameInput).toHaveAttribute('aria-invalid', 'true');
		expect(nameInput).toHaveValue('R');

		const emailInput = screen.getByLabelText(/Email address/i);
		expect(emailInput).toHaveAttribute('aria-invalid', 'true');
		expect(emailInput).toHaveValue('bad-email');

		expect(document.getElementById('donate-fullName-error')).toHaveTextContent(
			'Enter the donor full name (2 to 120 characters).'
		);
		expect(document.getElementById('donate-email-error')).toHaveTextContent(
			'Enter a valid email address for the receipt acknowledgement.'
		);
	});

	it('renders FormConfirmation with reference ID and masked PAN on success state', () => {
		const successForm: DonateActionData = {
			formId: 'donate',
			success: true,
			referenceId: 'DON-20261219-ABCDEF',
			message: 'Your tax-exemption receipt request has been recorded.',
			donorName: 'Priya Verma',
			amountInr: 2500,
			transactionDate: '2026-12-18',
			utrReference: 'UPI44556677',
			maskedPan: 'XXXXX5678K',
			donorType: 'individual',
			note: 'Save this reference ID.'
		};

		render(DonatePage, { props: { data: {}, form: successForm } });

		const statuses = screen.getAllByRole('status');
		const confirmation = statuses.find((el) =>
			el.textContent?.includes('DON-20261219-ABCDEF')
		);
		expect(confirmation).toBeDefined();
		expect(confirmation).toHaveTextContent('XXXXX5678K');
	});
});

describe('/get-involved server actions and page', () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it('rejects invalid submissions across volunteer, partner, and newsletter with scoped formId', async () => {
		vi.spyOn(console, 'info').mockImplementation(() => {});

		const volRes = await getInvolvedActions.volunteer!(makeFormEvent<VolunteerEvent>({}));
		expect(isActionFailure(volRes)).toBe(true);
		if (isActionFailure(volRes)) {
			expect(volRes.status).toBe(400);
			expect(getFailureData(volRes).formId).toBe('volunteer');
		}

		const ptrRes = await getInvolvedActions.partner!(makeFormEvent<PartnerEvent>({}));
		expect(isActionFailure(ptrRes)).toBe(true);
		if (isActionFailure(ptrRes)) {
			expect(ptrRes.status).toBe(400);
			expect(getFailureData(ptrRes).formId).toBe('partner');
		}

		const nwsRes = await getInvolvedActions.newsletter!(makeFormEvent<NewsletterEvent>({}));
		expect(isActionFailure(nwsRes)).toBe(true);
		if (isActionFailure(nwsRes)) {
			expect(nwsRes.status).toBe(400);
			expect(getFailureData(nwsRes).formId).toBe('newsletter');
		}
	});

	it('accepts valid submissions across volunteer, partner, and newsletter with reference IDs and non-PII logs', async () => {
		const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

		const volRes = await getInvolvedActions.volunteer!(
			makeFormEvent<VolunteerEvent>({
				fullName: 'Ananya Bora',
				email: 'ananya.bora@example.org',
				track: 'field-outreach',
				location: 'Guwahati, Assam',
				availability: 'Weekends from January 2027',
				motivation: 'I would like to assist community bite-prevention workshops in Assam schools.',
				consent: 'on'
			})
		);
		expect(isActionFailure(volRes)).toBe(false);
		if (volRes && !isActionFailure(volRes)) {
			expect(volRes.success).toBe(true);
			expect(volRes.referenceId).toMatch(/^VOL-\d{8}-[0-9A-F]{6}$/);
		}

		const ptrRes = await getInvolvedActions.partner!(
			makeFormEvent<PartnerEvent>({
				contactName: 'Rohan Sharma',
				organisation: 'North East CSR Foundation',
				email: 'rohan.sharma@example.org',
				partnerType: 'vaccination-sponsorship',
				focusArea: 'District Mass Vaccination Drive',
				message: 'We would like to discuss supporting a district mass vaccination drive in 2027.',
				consent: 'on'
			})
		);
		expect(isActionFailure(ptrRes)).toBe(false);
		if (ptrRes && !isActionFailure(ptrRes)) {
			expect(ptrRes.success).toBe(true);
			expect(ptrRes.referenceId).toMatch(/^PTR-\d{8}-[0-9A-F]{6}$/);
		}

		const nwsRes = await getInvolvedActions.newsletter!(
			makeFormEvent<NewsletterEvent>({
				firstName: 'Kavita',
				email: 'kavita.roy@example.org',
				interest: 'research',
				consent: 'on'
			})
		);
		expect(isActionFailure(nwsRes)).toBe(false);
		if (nwsRes && !isActionFailure(nwsRes)) {
			expect(nwsRes.success).toBe(true);
			expect(nwsRes.referenceId).toMatch(/^NWS-\d{8}-[0-9A-F]{6}$/);
		}

		const allLogs = infoSpy.mock.calls.flat().join(' ');
		expect(allLogs).not.toContain('ananya.bora@example.org');
		expect(allLogs).not.toContain('rohan.sharma@example.org');
		expect(allLogs).not.toContain('kavita.roy@example.org');
		expect(allLogs).not.toContain('Ananya Bora');
		expect(allLogs).not.toContain('Rohan Sharma');
	});

	it('renders all 4 hub sections and pre-selects vaccination-sponsorship when clicking sponsorship CTA', async () => {
		const { container } = render(GetInvolvedPage, { props: { data: {}, form: null } });

		expect(container.querySelector('#volunteer')).not.toBeNull();
		expect(container.querySelector('#partner')).not.toBeNull();
		expect(container.querySelector('#sponsor')).not.toBeNull();
		expect(container.querySelector('#newsletter')).not.toBeNull();

		const sponsorshipButtons = screen.getAllByRole('link', {
			name: /Enquire about sponsorship/i
		});
		expect(sponsorshipButtons).toHaveLength(3);

		await fireEvent.click(sponsorshipButtons[0]);

		const partnerTypeSelect = container.querySelector('#ptr-partnerType') as HTMLSelectElement;
		expect(partnerTypeSelect.value).toBe('vaccination-sponsorship');

		const focusAreaInput = container.querySelector('#ptr-focusArea') as HTMLInputElement;
		expect(focusAreaInput.value).toBe('District Mass Vaccination Drive');

		const contactInput = container.querySelector('#ptr-contactName') as HTMLInputElement;
		expect(document.activeElement).toBe(contactInput);
	});

	it('scopes volunteer 400 validation errors strictly to the #volunteer section', () => {
		const volunteerFailure: GetInvolvedActionData = {
			formId: 'volunteer',
			success: false,
			summary: 'Please review 1 highlighted field before submitting.',
			values: {
				fullName: '',
				email: '',
				track: 'field-outreach',
				location: '',
				availability: '',
				motivation: '',
				consent: ''
			},
			errors: {
				fullName: 'Enter your full name (2 to 120 characters).'
			}
		};

		const { container } = render(GetInvolvedPage, {
			props: { data: {}, form: volunteerFailure }
		});

		const volunteerSection = container.querySelector('#volunteer') as HTMLElement;
		const partnerSection = container.querySelector('#partner') as HTMLElement;
		const newsletterSection = container.querySelector('#newsletter') as HTMLElement;

		expect(within(volunteerSection).getAllByRole('alert').length).toBeGreaterThanOrEqual(2);
		expect(within(partnerSection).queryAllByRole('alert')).toHaveLength(0);
		expect(within(newsletterSection).queryAllByRole('alert')).toHaveLength(0);
	});
});
