import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import {
	createReferenceId,
	isHoneypotTriggered,
	validateNewsletterForm,
	validatePartnerForm,
	validateVolunteerForm
} from '$lib/validation/forms';

export const actions: Actions = {
	volunteer: async ({ request }) => {
		const formData = await request.formData();

		if (isHoneypotTriggered(formData)) {
			return {
				formId: 'volunteer' as const,
				success: true as const,
				referenceId: createReferenceId('VOL'),
				message: 'Request received.',
				summary: 'Request received.'
			};
		}

		const result = validateVolunteerForm(formData);

		if (!result.ok) {
			console.info(
				JSON.stringify({
					event: 'volunteer_inquiry_validation_failed',
					fieldCount: Object.keys(result.errors).length
				})
			);

			return fail(400, {
				formId: 'volunteer' as const,
				success: false as const,
				values: result.values,
				errors: result.errors,
				summary: result.summary
			});
		}

		const referenceId = createReferenceId('VOL');

		console.info(
			JSON.stringify({
				event: 'volunteer_inquiry_recorded',
				referenceId,
				track: result.data.track
			})
		);

		return {
			formId: 'volunteer' as const,
			success: true as const,
			referenceId,
			message: 'Your volunteering and internship enquiry has been recorded.',
			track: result.data.track,
			location: result.data.location,
			availability: result.data.availability,
			note: 'Save this reference ID. Because automated email dispatch is not enabled in this environment, please email info@CREIndia.org with your reference ID if you have a time-sensitive placement question.'
		};
	},

	partner: async ({ request }) => {
		const formData = await request.formData();

		if (isHoneypotTriggered(formData)) {
			return {
				formId: 'partner' as const,
				success: true as const,
				referenceId: createReferenceId('PTR'),
				message: 'Request received.',
				summary: 'Request received.'
			};
		}

		const result = validatePartnerForm(formData);

		if (!result.ok) {
			console.info(
				JSON.stringify({
					event: 'partner_inquiry_validation_failed',
					fieldCount: Object.keys(result.errors).length
				})
			);

			return fail(400, {
				formId: 'partner' as const,
				success: false as const,
				values: result.values,
				errors: result.errors,
				summary: result.summary
			});
		}

		const referenceId = createReferenceId('PTR');

		console.info(
			JSON.stringify({
				event: 'partner_inquiry_recorded',
				referenceId,
				partnerType: result.data.partnerType
			})
		);

		return {
			formId: 'partner' as const,
			success: true as const,
			referenceId,
			message: 'Your institutional partnership enquiry has been recorded.',
			organisation: result.data.organisation,
			partnerType: result.data.partnerType,
			focusArea: result.data.focusArea,
			note: 'Save this reference ID. Because automated email dispatch is not enabled in this environment, please email info@CREIndia.org with your reference ID for urgent CSR or government coordination.'
		};
	},

	newsletter: async ({ request }) => {
		const formData = await request.formData();

		if (isHoneypotTriggered(formData)) {
			return {
				formId: 'newsletter' as const,
				success: true as const,
				referenceId: createReferenceId('NWS'),
				message: 'Request received.',
				summary: 'Request received.'
			};
		}

		const result = validateNewsletterForm(formData);

		if (!result.ok) {
			console.info(
				JSON.stringify({
					event: 'newsletter_opt_in_validation_failed',
					fieldCount: Object.keys(result.errors).length
				})
			);

			return fail(400, {
				formId: 'newsletter' as const,
				success: false as const,
				values: result.values,
				errors: result.errors,
				summary: result.summary
			});
		}

		const referenceId = createReferenceId('NWS');

		console.info(
			JSON.stringify({
				event: 'newsletter_opt_in_recorded',
				referenceId,
				interest: result.data.interest
			})
		);

		return {
			formId: 'newsletter' as const,
			success: true as const,
			referenceId,
			message: 'Welcome to Views & Voices. Your newsletter preference has been recorded.',
			interest: result.data.interest,
			note: 'Save this reference ID. Automated mailing-list sync is configured at deployment; in the meantime, all published Views & Voices issues are available directly on our Resources page.'
		};
	}
};
