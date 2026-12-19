import { isActionFailure } from '@sveltejs/kit';
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CONTACT_EXTENDED, PRIVACY_EFFECTIVE_DATE, PRIVACY_SECTIONS } from '$lib/data/conversion';
import { actions } from './contact/+page.server';
import ContactPage from './contact/+page.svelte';
import PrivacyPage from './privacy/+page.svelte';

type ContactDefaultAction = NonNullable<typeof actions.default>;
type ContactActionEvent = Parameters<ContactDefaultAction>[0];

function createActionEvent(formData: FormData): ContactActionEvent {
	return {
		request: new Request('http://localhost/contact', {
			method: 'POST',
			body: formData
		})
	} as ContactActionEvent;
}

function makeFormData(entries: Record<string, string>): FormData {
	const formData = new FormData();
	for (const [key, value] of Object.entries(entries)) {
		formData.set(key, value);
	}
	return formData;
}

afterEach(() => {
	vi.restoreAllMocks();
});

describe('/contact server action', () => {
	it('returns HTTP 400 failure with required field errors and preserved values on empty submission', async () => {
		const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
		const defaultAction = actions.default;
		expect(defaultAction).toBeDefined();

		const res = await defaultAction!(
			createActionEvent(
				makeFormData({
					name: '',
					email: '',
					phone: '',
					organisation: 'Assam Public Health Unit',
					subject: '',
					message: ''
				})
			)
		);

		expect(isActionFailure(res)).toBe(true);
		if (res && 'status' in res) {
			expect(res.status).toBe(400);
			expect(res.data.formId).toBe('contact');
			expect(res.data.success).toBe(false);
			expect(Object.keys(res.data.errors).sort()).toEqual([
				'consent',
				'email',
				'message',
				'name',
				'subject'
			]);
			expect(res.data.values.organisation).toBe('Assam Public Health Unit');
		}

		expect(infoSpy).toHaveBeenCalledTimes(1);
		expect(infoSpy).toHaveBeenCalledWith({
			event: 'contact_validation_failed',
			fieldCount: 5
		});
	});

	it('returns specific field errors for invalid email, short message, and invalid phone', async () => {
		const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

		const res = await actions.default!(
			createActionEvent(
				makeFormData({
					name: 'Ananya Das',
					email: 'not-an-email',
					phone: '123',
					organisation: 'Kamrup District Office',
					subject: 'Vaccination camp',
					message: 'hi',
					consent: 'on'
				})
			)
		);

		expect(isActionFailure(res)).toBe(true);
		if (res && 'status' in res) {
			expect(res.status).toBe(400);
			expect(res.data.errors.email).toMatch(/valid email/i);
			expect(res.data.errors.message).toMatch(/at least 15 characters/i);
			expect(res.data.errors.phone).toMatch(/10 to 13 digit/i);
			expect(res.data.errors.name).toBeUndefined();
			expect(res.data.errors.subject).toBeUndefined();
			expect(res.data.errors.consent).toBeUndefined();
			expect(res.data.values.email).toBe('not-an-email');
			expect(res.data.values.message).toBe('hi');
			expect(res.data.values.phone).toBe('123');
		}

		expect(infoSpy).toHaveBeenCalledWith({
			event: 'contact_validation_failed',
			fieldCount: 3
		});
	});

	it('records valid enquiry with MSG reference ID and logs zero PII', async () => {
		const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});
		const submittedName = 'Dr. Rohan Kalita';
		const submittedEmail = 'rohan.kalita@example.org';
		const submittedPhone = '+91 9876543210';
		const submittedMessage = 'We would like to discuss a district rabies vaccination camp in Kamrup.';

		const res = await actions.default!(
			createActionEvent(
				makeFormData({
					name: submittedName,
					email: submittedEmail,
					phone: submittedPhone,
					organisation: 'State Veterinary Directorate',
					subject: 'District rabies collaboration',
					message: submittedMessage,
					consent: 'on'
				})
			)
		);

		expect(isActionFailure(res)).toBe(false);
		expect(res).toMatchObject({
			formId: 'contact',
			success: true,
			subject: 'District rabies collaboration'
		});
		if (res && !('status' in res) && res.success) {
			expect(res.referenceId).toMatch(/^MSG-\d{8}-[A-F0-9]{6}$/);
			expect(infoSpy).toHaveBeenCalledTimes(1);
			expect(infoSpy).toHaveBeenCalledWith({
				event: 'contact_message_recorded',
				referenceId: res.referenceId,
				hasOrganisation: true
			});
		}

		const loggedPayload = JSON.stringify(infoSpy.mock.calls);
		expect(loggedPayload).not.toContain(submittedName);
		expect(loggedPayload).not.toContain(submittedEmail);
		expect(loggedPayload).not.toContain(submittedPhone);
		expect(loggedPayload).not.toContain(submittedMessage);
	});

	it('returns harmless success without logging when honeypot website field is filled', async () => {
		const infoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

		const res = await actions.default!(
			createActionEvent(
				makeFormData({
					website: 'https://spam-bot.invalid',
					name: '',
					email: ''
				})
			)
		);

		expect(isActionFailure(res)).toBe(false);
		expect(res).toMatchObject({
			formId: 'contact',
			success: true,
			message: 'Your message has been received.'
		});
		if (res && !('status' in res) && res.success) {
			expect(res.referenceId).toMatch(/^MSG-\d{8}-[A-F0-9]{6}$/);
		}
		expect(infoSpy).not.toHaveBeenCalled();
	});
});

describe('/contact page rendering', () => {
	it('displays verified IIT Guwahati contact details, WhatsApp, quick links, and accessible lazy map', () => {
		const { container } = render(ContactPage);

		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Contact CreIndia');
		expect(container.textContent).toContain('IIT Guwahati');
		expect(container.innerHTML).not.toContain('7738088699');

		const emailLink = screen.getByRole('link', { name: 'info@creindia.org' });
		expect(emailLink).toHaveAttribute('href', 'mailto:info@creindia.org');

		const phoneLink = screen.getByRole('link', { name: '(+91) 9181936406' });
		expect(phoneLink).toHaveAttribute('href', 'tel:+919181936406');

		const whatsappLink = screen.getByRole('link', { name: /WhatsApp/i });
		expect(whatsappLink).toHaveAttribute('href', 'https://wa.me/919181936406');
		expect(whatsappLink).toHaveAttribute('target', '_blank');
		expect(whatsappLink).toHaveAttribute('rel', 'noopener noreferrer');

		expect(screen.getByRole('link', { name: /Donate or request a receipt/i })).toHaveAttribute(
			'href',
			'/donate'
		);
		expect(screen.getByRole('link', { name: /Volunteer or partner with us/i })).toHaveAttribute(
			'href',
			'/get-involved'
		);

		const iframe = container.querySelector('iframe');
		expect(iframe).not.toBeNull();
		expect(iframe).toHaveAttribute('loading', 'lazy');
		expect(iframe).toHaveAttribute('referrerpolicy', 'no-referrer-when-downgrade');
		expect(iframe?.getAttribute('title')?.trim().length).toBeGreaterThan(0);
		expect(iframe?.getAttribute('src')).toContain('26.196772');
		expect(iframe?.getAttribute('src')).toContain('91.696194');

		const mapFallbackLink = screen.getByRole('link', {
			name: /Open IIT Guwahati in Google Maps/i
		});
		expect(mapFallbackLink).toHaveAttribute('href', CONTACT_EXTENDED.mapExternalUrl);
		expect(mapFallbackLink).toHaveAttribute('rel', 'noopener noreferrer');
	});

	it('uses type="tel" for phone input and sets id and name on all form controls', () => {
		const { container } = render(ContactPage);

		const phoneInput = container.querySelector('#contact-phone');
		expect(phoneInput).not.toBeNull();
		expect(phoneInput).toHaveAttribute('type', 'tel');
		expect(phoneInput).toHaveAttribute('name', 'phone');
		expect(container.querySelector('input[type="phone"]')).toBeNull();

		const controls = container.querySelectorAll('form input, form textarea');
		expect(controls.length).toBeGreaterThanOrEqual(8);
		controls.forEach((control) => {
			expect(control.getAttribute('id')?.trim().length).toBeGreaterThan(0);
			expect(control.getAttribute('name')?.trim().length).toBeGreaterThan(0);
		});
	});

	it('renders role="alert" summary, aria-invalid flags, and preserved values on failure form prop', () => {
		const { container } = render(ContactPage, {
			form: {
				formId: 'contact',
				success: false,
				summary: 'Please review 2 highlighted fields before submitting.',
				errors: {
					email: 'Enter a valid email address so we can reply.',
					message: 'Write your message in at least 15 characters (up to 2,500).'
				},
				values: {
					name: 'Meera Bora',
					email: 'bad-email',
					phone: '+91 9181936406',
					organisation: 'Guwahati School Network',
					subject: 'Bite-prevention workshop',
					message: 'Short',
					consent: 'on'
				}
			}
		});

		const alerts = screen.getAllByRole('alert');
		expect(alerts.length).toBeGreaterThanOrEqual(3);
		const summary = alerts[0];
		expect(summary).toHaveTextContent('Please review 2 highlighted fields before submitting.');
		expect(within(summary).getByRole('link', { name: /Email address/i })).toHaveAttribute(
			'href',
			'#contact-email'
		);
		expect(within(summary).getByRole('link', { name: /Message/i })).toHaveAttribute(
			'href',
			'#contact-message'
		);

		expect(container.querySelector('#contact-email')).toHaveAttribute('aria-invalid', 'true');
		expect(container.querySelector('#contact-message')).toHaveAttribute('aria-invalid', 'true');
		expect(container.querySelector('#contact-name')).not.toHaveAttribute('aria-invalid', 'true');

		expect(container.querySelector('#contact-name')).toHaveValue('Meera Bora');
		expect(container.querySelector('#contact-email')).toHaveValue('bad-email');
		expect(container.querySelector('#contact-phone')).toHaveValue('+91 9181936406');
		expect(container.querySelector('#contact-organisation')).toHaveValue('Guwahati School Network');
		expect(container.querySelector('#contact-subject')).toHaveValue('Bite-prevention workshop');
		expect(container.querySelector('#contact-message')).toHaveValue('Short');
		expect(container.querySelector('#contact-consent')).toBeChecked();
	});

	it('renders role="status" confirmation with reference ID and allows sending another message', async () => {
		render(ContactPage, {
			form: {
				formId: 'contact',
				success: true,
				referenceId: 'MSG-20261219-AB12CD',
				subject: 'Research enquiry',
				message:
					'Thank you for reaching out to JH CreIndia Foundation. Your enquiry has been recorded.',
				note: 'Save this reference ID.'
			}
		});

		const status = screen.getByRole('status');
		expect(status).toHaveTextContent('MSG-20261219-AB12CD');
		expect(status).toHaveTextContent('Research enquiry');

		await fireEvent.click(screen.getByRole('button', { name: 'Send another message' }));
		expect(screen.getByRole('button', { name: 'Send message to CreIndia' })).toBeInTheDocument();
	});
});

describe('/privacy page rendering', () => {
	it('renders legal identity, effective date, Section 8 disclosure, and contact links', () => {
		const { container } = render(PrivacyPage);

		const h1s = screen.getAllByRole('heading', { level: 1 });
		expect(h1s).toHaveLength(1);
		expect(h1s[0]).toHaveTextContent('Privacy, data ethics and donor transparency');

		const text = container.textContent ?? '';
		expect(text).toContain(PRIVACY_EFFECTIVE_DATE);
		expect(text).toContain('19 December 2026');
		expect(text).toContain('JH CreIndia Foundation');
		expect(text).toContain('Section 8');
		expect(text).toContain('info@creindia.org');

		expect(screen.getByRole('link', { name: 'info@creindia.org' })).toHaveAttribute(
			'href',
			'mailto:info@creindia.org'
		);
		expect(screen.getByRole('link', { name: 'Contact CreIndia' })).toHaveAttribute(
			'href',
			'/contact'
		);
		expect(screen.getByRole('link', { name: 'Donate to the mission' })).toHaveAttribute(
			'href',
			'/donate'
		);
	});

	it('links every jump link in "On this page" nav to a rendered section ID', () => {
		const { container } = render(PrivacyPage);

		const toc = screen.getByRole('navigation', { name: 'On this page' });
		const jumpLinks = within(toc).getAllByRole('link');
		expect(jumpLinks).toHaveLength(PRIVACY_SECTIONS.length);

		for (const link of jumpLinks) {
			const href = link.getAttribute('href') ?? '';
			expect(href.startsWith('#')).toBe(true);
			const targetId = href.slice(1);
			const section = container.querySelector(`section#${targetId}`);
			expect(section).not.toBeNull();
		}
	});

	it('contains zero placeholder registration tokens, legacy phone numbers, or banned words', () => {
		const { container } = render(PrivacyPage);
		const text = container.textContent ?? '';

		expect(text).not.toContain('[X]');
		expect(text).not.toContain('[CIN]');
		expect(text).not.toContain('[80G]');
		expect(text).not.toContain('[12A]');
		expect(text).not.toContain('7738088699');
		expect(text).not.toMatch(/\b(synergy|elevate|game-changer|seamless)\b/i);
	});
});
