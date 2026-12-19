import { VOLUNTEER_TRACKS, type VolunteerTrack } from '$lib/data/conversion';

export type FieldErrors = Record<string, string>;
export type FormValues = Record<string, string>;

export type ValidationResult<T> =
	| { ok: true; data: T; values: FormValues }
	| { ok: false; errors: FieldErrors; values: FormValues; summary: string };

export type ReferencePrefix = 'DON' | 'VOL' | 'PTR' | 'NWS' | 'MSG';
export type DonorType = 'individual' | 'csr' | 'institution';
export type VolunteerTrackId = VolunteerTrack['id'];
export type PartnerType =
	| 'csr'
	| 'government'
	| 'academic'
	| 'ngo'
	| 'vaccination-sponsorship';
export type NewsletterInterest = 'all' | 'research' | 'field' | 'events';

export interface DonationReceiptData {
	fullName: string;
	email: string;
	donorType: DonorType;
	amountInr: number;
	transactionDate: string;
	utrReference: string;
	consent: true;
	phone?: string;
	pan?: string;
	organisation?: string;
	notes?: string;
}

export interface VolunteerFormData {
	fullName: string;
	email: string;
	track: VolunteerTrackId;
	location: string;
	availability: string;
	motivation: string;
	consent: true;
	phone?: string;
	background?: string;
}

export interface PartnerFormData {
	contactName: string;
	organisation: string;
	email: string;
	partnerType: PartnerType;
	focusArea: string;
	message: string;
	consent: true;
	phone?: string;
	districtOrRegion?: string;
}

export interface NewsletterFormData {
	email: string;
	consent: true;
	firstName?: string;
	interest: NewsletterInterest;
}

export interface ContactFormData {
	name: string;
	email: string;
	subject: string;
	message: string;
	consent: true;
	phone?: string;
	organisation?: string;
}

const VALID_DONOR_TYPES = new Set<DonorType>(['individual', 'csr', 'institution']);
const VALID_VOLUNTEER_TRACKS = new Set<VolunteerTrackId>(VOLUNTEER_TRACKS.map((track) => track.id));
const VALID_PARTNER_TYPES = new Set<PartnerType>([
	'csr',
	'government',
	'academic',
	'ngo',
	'vaccination-sponsorship'
]);
const VALID_NEWSLETTER_INTERESTS = new Set<NewsletterInterest>([
	'all',
	'research',
	'field',
	'events'
]);

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const UTR_REGEX = /^[A-Za-z0-9-]{6,40}$/;
const ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;
const EMAIL_REGEX =
	/^([A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+)@([A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})$/;

const ONE_DAY_MS = 86_400_000;
const MAX_DONATION_INR = 100_000_000;

export function cleanText(value: FormDataEntryValue | null | undefined, maxLen = 2000): string {
	if (typeof value !== 'string') {
		return '';
	}
	return value
		.replace(/\0/g, '')
		.replace(/\r\n?/g, '\n')
		.trim()
		.slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
	if (!email || email.length > 254 || /\s/.test(email)) {
		return false;
	}
	const match = EMAIL_REGEX.exec(email);
	if (!match) {
		return false;
	}
	const localPart = match[1];
	if (localPart.startsWith('.') || localPart.endsWith('.') || localPart.includes('..')) {
		return false;
	}
	return true;
}

export function isValidIndianPhone(phone: string): boolean {
	if (!phone || !/^(?:\(\+\d{1,3}\)|\+\d{1,3})?[\d\s()-]+$/.test(phone)) {
		return false;
	}
	const digits = phone.replace(/\D/g, '');
	return digits.length >= 10 && digits.length <= 13;
}

export function maskPan(pan: string): string {
	const normalized = pan.replace(/\s+/g, '').toUpperCase();
	if (!normalized) {
		return '';
	}
	if (normalized.length <= 4) {
		return 'X'.repeat(normalized.length);
	}
	return `${'X'.repeat(5)}${normalized.slice(5)}`;
}

export function getFieldDescribedBy(
	id: string,
	hasHint: boolean,
	hasError: boolean
): string | undefined {
	const ids: string[] = [];
	if (hasHint) {
		ids.push(`${id}-hint`);
	}
	if (hasError) {
		ids.push(`${id}-error`);
	}
	return ids.length > 0 ? ids.join(' ') : undefined;
}

export function getInputClass(hasError: boolean): string {
	const base =
		'w-full min-h-[var(--cre-touch-min)] rounded-[var(--cre-radius-md)] border px-3.5 py-2.5 text-base transition-colors duration-150';
	if (hasError) {
		return `${base} border-[var(--cre-error-700)] bg-[var(--cre-error-50)] text-[var(--cre-ink-900)] placeholder:text-[var(--cre-slate-700)]`;
	}
	return `${base} border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] text-[var(--cre-text-primary)] placeholder:text-[var(--cre-text-muted)] hover:border-[var(--cre-border-strong)]`;
}

export function createReferenceId(prefix: ReferencePrefix, now: Date = new Date()): string {
	const year = String(now.getUTCFullYear());
	const month = String(now.getUTCMonth() + 1).padStart(2, '0');
	const day = String(now.getUTCDate()).padStart(2, '0');

	let hex = '';
	const cryptoObj = globalThis.crypto;
	if (cryptoObj && typeof cryptoObj.randomUUID === 'function') {
		hex = cryptoObj.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
	} else if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
		const bytes = new Uint8Array(3);
		cryptoObj.getRandomValues(bytes);
		hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
			.join('')
			.toUpperCase();
	} else {
		const fallback = (now.getTime() ^ Math.floor(Math.random() * 0xffffff)) >>> 0;
		hex = fallback.toString(16).padStart(6, '0').slice(0, 6).toUpperCase();
	}

	return `${prefix}-${year}${month}${day}-${hex}`;
}

export function isHoneypotTriggered(formData: FormData): boolean {
	return cleanText(formData.get('website'), 500).length > 0;
}

function isConsentChecked(value: string): boolean {
	return ['on', 'true', 'yes'].includes(value.toLowerCase());
}

function isValidTransactionDate(dateStr: string, now: Date = new Date()): boolean {
	const match = ISO_DATE_REGEX.exec(dateStr);
	if (!match) {
		return false;
	}
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const parsed = new Date(Date.UTC(year, month - 1, day));
	if (
		parsed.getUTCFullYear() !== year ||
		parsed.getUTCMonth() !== month - 1 ||
		parsed.getUTCDate() !== day
	) {
		return false;
	}

	// Allow +1 day UTC tolerance so same-day IST (UTC+5:30) donations do not fail on a UTC server.
	const todayUtcMidnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
	return parsed.getTime() <= todayUtcMidnight + ONE_DAY_MS;
}

function failureResult<T>(errors: FieldErrors, values: FormValues): ValidationResult<T> {
	const count = Object.keys(errors).length;
	const summary =
		count === 1
			? 'Please review 1 highlighted field before submitting.'
			: `Please review ${count} highlighted fields before submitting.`;
	return { ok: false, errors, values, summary };
}

export function validateDonationReceipt(
	formData: FormData,
	now: Date = new Date()
): ValidationResult<DonationReceiptData> {
	const fullName = cleanText(formData.get('fullName'), 120);
	const email = cleanText(formData.get('email'), 254);
	const donorType = cleanText(formData.get('donorType'), 40);
	const amountRaw = cleanText(formData.get('amountInr'), 30);
	const transactionDate = cleanText(formData.get('transactionDate'), 20);
	const utrReference = cleanText(formData.get('utrReference'), 40);
	const consentRaw = cleanText(formData.get('consent'), 10);
	const phone = cleanText(formData.get('phone'), 30);
	const pan = cleanText(formData.get('pan'), 20).toUpperCase();
	const organisation = cleanText(formData.get('organisation'), 160);
	const notes = cleanText(formData.get('notes'), 1000);

	const values: FormValues = {
		fullName,
		email,
		donorType,
		amountInr: amountRaw,
		transactionDate,
		utrReference,
		consent: consentRaw,
		phone,
		pan,
		organisation,
		notes
	};

	const errors: FieldErrors = {};

	if (fullName.length < 2 || fullName.length > 120) {
		errors.fullName = 'Enter the donor full name (2 to 120 characters).';
	}
	if (!isValidEmail(email)) {
		errors.email = 'Enter a valid email address for the receipt acknowledgement.';
	}
	if (!VALID_DONOR_TYPES.has(donorType as DonorType)) {
		errors.donorType = 'Select whether this contribution is Individual, CSR, or Institutional.';
	}

	const normalizedAmount = amountRaw.replace(/,/g, '').trim();
	const parsedAmount = normalizedAmount ? Number(normalizedAmount) : Number.NaN;
	if (!Number.isFinite(parsedAmount) || parsedAmount <= 0 || parsedAmount > MAX_DONATION_INR) {
		errors.amountInr = 'Enter a positive donation amount in INR (up to 10,00,00,000).';
	}

	if (!isValidTransactionDate(transactionDate, now)) {
		errors.transactionDate = 'Enter a valid transaction date that is not in the future.';
	}
	if (!UTR_REGEX.test(utrReference)) {
		errors.utrReference = 'Enter a valid UPI UTR or reference ID (6 to 40 letters, digits, or hyphens).';
	}
	if (phone && !isValidIndianPhone(phone)) {
		errors.phone = 'Enter a valid 10 to 13 digit phone number (optional).';
	}
	if (pan && !PAN_REGEX.test(pan)) {
		errors.pan = 'Enter a valid 10-character PAN (for example ABCDE1234F) or leave blank.';
	}
	if (!isConsentChecked(consentRaw)) {
		errors.consent = 'Confirm consent so we can process your receipt acknowledgement request.';
	}

	if (Object.keys(errors).length > 0) {
		return failureResult(errors, values);
	}

	return {
		ok: true,
		values,
		data: {
			fullName,
			email,
			donorType: donorType as DonorType,
			amountInr: parsedAmount,
			transactionDate,
			utrReference,
			consent: true,
			...(phone ? { phone } : {}),
			...(pan ? { pan } : {}),
			...(organisation ? { organisation } : {}),
			...(notes ? { notes } : {})
		}
	};
}

export function validateVolunteerForm(formData: FormData): ValidationResult<VolunteerFormData> {
	const fullName = cleanText(formData.get('fullName'), 120);
	const email = cleanText(formData.get('email'), 254);
	const track = cleanText(formData.get('track'), 60);
	const location = cleanText(formData.get('location'), 120);
	const availability = cleanText(formData.get('availability'), 120);
	const motivation = cleanText(formData.get('motivation'), 1500);
	const consentRaw = cleanText(formData.get('consent'), 10);
	const phone = cleanText(formData.get('phone'), 30);
	const background = cleanText(formData.get('background'), 500);

	const values: FormValues = {
		fullName,
		email,
		track,
		location,
		availability,
		motivation,
		consent: consentRaw,
		phone,
		background
	};

	const errors: FieldErrors = {};

	if (fullName.length < 2 || fullName.length > 120) {
		errors.fullName = 'Enter your full name (2 to 120 characters).';
	}
	if (!isValidEmail(email)) {
		errors.email = 'Enter a valid email address so our coordinator can reply.';
	}
	if (!VALID_VOLUNTEER_TRACKS.has(track as VolunteerTrackId)) {
		errors.track = 'Select a volunteering or internship track.';
	}
	if (location.length < 2 || location.length > 120) {
		errors.location = 'Enter your current city and state (2 to 120 characters).';
	}
	if (availability.length < 2 || availability.length > 120) {
		errors.availability = 'Share when you are available to participate (2 to 120 characters).';
	}
	if (motivation.length < 20 || motivation.length > 1500) {
		errors.motivation = 'Describe your interest in at least 20 characters (up to 1,500).';
	}
	if (phone && !isValidIndianPhone(phone)) {
		errors.phone = 'Enter a valid 10 to 13 digit phone number (optional).';
	}
	if (!isConsentChecked(consentRaw)) {
		errors.consent = 'Confirm consent so our team can review your volunteer expression of interest.';
	}

	if (Object.keys(errors).length > 0) {
		return failureResult(errors, values);
	}

	return {
		ok: true,
		values,
		data: {
			fullName,
			email,
			track: track as VolunteerTrackId,
			location,
			availability,
			motivation,
			consent: true,
			...(phone ? { phone } : {}),
			...(background ? { background } : {})
		}
	};
}

export function validatePartnerForm(formData: FormData): ValidationResult<PartnerFormData> {
	const contactName = cleanText(formData.get('contactName'), 120);
	const organisation = cleanText(formData.get('organisation'), 160);
	const email = cleanText(formData.get('email'), 254);
	const partnerType = cleanText(formData.get('partnerType'), 40);
	const focusArea = cleanText(formData.get('focusArea'), 160);
	const message = cleanText(formData.get('message'), 2000);
	const consentRaw = cleanText(formData.get('consent'), 10);
	const phone = cleanText(formData.get('phone'), 30);
	const districtOrRegion = cleanText(formData.get('districtOrRegion'), 160);

	const values: FormValues = {
		contactName,
		organisation,
		email,
		partnerType,
		focusArea,
		message,
		consent: consentRaw,
		phone,
		districtOrRegion
	};

	const errors: FieldErrors = {};

	if (contactName.length < 2 || contactName.length > 120) {
		errors.contactName = 'Enter the primary contact name (2 to 120 characters).';
	}
	if (organisation.length < 2 || organisation.length > 160) {
		errors.organisation = 'Enter the organisation or department name (2 to 160 characters).';
	}
	if (!isValidEmail(email)) {
		errors.email = 'Enter a valid institutional or work email address.';
	}
	if (!VALID_PARTNER_TYPES.has(partnerType as PartnerType)) {
		errors.partnerType = 'Select the partnership category that best describes your organisation.';
	}
	if (focusArea.length < 2 || focusArea.length > 160) {
		errors.focusArea = 'Specify a focus area or programme interest (2 to 160 characters).';
	}
	if (message.length < 20 || message.length > 2000) {
		errors.message = 'Outline your proposed collaboration in at least 20 characters (up to 2,000).';
	}
	if (phone && !isValidIndianPhone(phone)) {
		errors.phone = 'Enter a valid 10 to 13 digit phone number (optional).';
	}
	if (!isConsentChecked(consentRaw)) {
		errors.consent = 'Confirm consent so we can respond to your partnership enquiry.';
	}

	if (Object.keys(errors).length > 0) {
		return failureResult(errors, values);
	}

	return {
		ok: true,
		values,
		data: {
			contactName,
			organisation,
			email,
			partnerType: partnerType as PartnerType,
			focusArea,
			message,
			consent: true,
			...(phone ? { phone } : {}),
			...(districtOrRegion ? { districtOrRegion } : {})
		}
	};
}

export function validateNewsletterForm(formData: FormData): ValidationResult<NewsletterFormData> {
	const email = cleanText(formData.get('email'), 254);
	const firstName = cleanText(formData.get('firstName'), 80);
	const interestRaw = cleanText(formData.get('interest'), 30) || 'all';
	const consentRaw = cleanText(formData.get('consent'), 10);

	const values: FormValues = {
		email,
		firstName,
		interest: interestRaw,
		consent: consentRaw
	};

	const errors: FieldErrors = {};

	if (!isValidEmail(email)) {
		errors.email = 'Enter a valid email address to subscribe to newsletter updates.';
	}
	if (!VALID_NEWSLETTER_INTERESTS.has(interestRaw as NewsletterInterest)) {
		errors.interest = 'Select a valid update topic preference.';
	}
	if (!isConsentChecked(consentRaw)) {
		errors.consent = 'Confirm consent to receive Views & Voices newsletters and field updates.';
	}

	if (Object.keys(errors).length > 0) {
		return failureResult(errors, values);
	}

	return {
		ok: true,
		values,
		data: {
			email,
			consent: true,
			interest: interestRaw as NewsletterInterest,
			...(firstName ? { firstName } : {})
		}
	};
}

export function validateContactForm(formData: FormData): ValidationResult<ContactFormData> {
	const name = cleanText(formData.get('name'), 120);
	const email = cleanText(formData.get('email'), 254);
	const subject = cleanText(formData.get('subject'), 160);
	const message = cleanText(formData.get('message'), 2500);
	const consentRaw = cleanText(formData.get('consent'), 10);
	const phone = cleanText(formData.get('phone'), 30);
	const organisation = cleanText(formData.get('organisation'), 160);

	const values: FormValues = {
		name,
		email,
		subject,
		message,
		consent: consentRaw,
		phone,
		organisation
	};

	const errors: FieldErrors = {};

	if (name.length < 2 || name.length > 120) {
		errors.name = 'Enter your name (2 to 120 characters).';
	}
	if (!isValidEmail(email)) {
		errors.email = 'Enter a valid email address so we can reply.';
	}
	if (subject.length < 3 || subject.length > 160) {
		errors.subject = 'Enter a clear subject line (3 to 160 characters).';
	}
	if (message.length < 15 || message.length > 2500) {
		errors.message = 'Write your message in at least 15 characters (up to 2,500).';
	}
	if (phone && !isValidIndianPhone(phone)) {
		errors.phone = 'Enter a valid 10 to 13 digit phone number (optional).';
	}
	if (!isConsentChecked(consentRaw)) {
		errors.consent = 'Confirm consent so we can respond to your message.';
	}

	if (Object.keys(errors).length > 0) {
		return failureResult(errors, values);
	}

	return {
		ok: true,
		values,
		data: {
			name,
			email,
			subject,
			message,
			consent: true,
			...(phone ? { phone } : {}),
			...(organisation ? { organisation } : {})
		}
	};
}
