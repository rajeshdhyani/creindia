import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import {
	createReferenceId,
	isHoneypotTriggered,
	validateContactForm
} from '$lib/validation/forms';

export const actions = {
	default: async ({ request }) => {
		const formData = await request.formData();

		if (isHoneypotTriggered(formData)) {
			return {
				formId: 'contact' as const,
				success: true as const,
				referenceId: createReferenceId('MSG'),
				message: 'Your message has been received.'
			};
		}

		const result = validateContactForm(formData);

		if (!result.ok) {
			console.info({
				event: 'contact_validation_failed',
				fieldCount: Object.keys(result.errors).length
			});
			return fail(400, {
				formId: 'contact' as const,
				success: false as const,
				values: result.values,
				errors: result.errors,
				summary: result.summary
			});
		}

		const referenceId = createReferenceId('MSG');
		console.info({
			event: 'contact_message_recorded',
			referenceId,
			hasOrganisation: Boolean(result.data.organisation)
		});

		return {
			formId: 'contact' as const,
			success: true as const,
			referenceId,
			message:
				'Thank you for reaching out to JH CreIndia Foundation. Your enquiry has been recorded.',
			subject: result.data.subject,
			note: 'Save this reference ID. Automated inbox delivery is not enabled in this preview build; for urgent field or media enquiries please email info@creindia.org or call (+91) 9181936406.'
		};
	}
} satisfies Actions;
