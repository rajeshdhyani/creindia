import { fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import {
	createReferenceId,
	isHoneypotTriggered,
	maskPan,
	validateDonationReceipt
} from '$lib/validation/forms';

export const actions: Actions = {
	default: async ({ request }) => {
		const formData = await request.formData();

		if (isHoneypotTriggered(formData)) {
			return {
				formId: 'donate' as const,
				success: true as const,
				referenceId: createReferenceId('DON'),
				message: 'Request received.',
				summary: 'Request received.'
			};
		}

		const result = validateDonationReceipt(formData);

		if (!result.ok) {
			console.info(
				JSON.stringify({
					event: 'donation_receipt_validation_failed',
					fieldCount: Object.keys(result.errors).length
				})
			);

			return fail(400, {
				formId: 'donate' as const,
				success: false as const,
				values: result.values,
				errors: result.errors,
				summary: result.summary
			});
		}

		const referenceId = createReferenceId('DON');
		const panStatus = result.data.pan ? maskPan(result.data.pan) : null;

		console.info(
			JSON.stringify({
				event: 'donation_receipt_requested',
				referenceId,
				donorType: result.data.donorType,
				amountInr: result.data.amountInr,
				hasPan: Boolean(result.data.pan)
			})
		);

		return {
			formId: 'donate' as const,
			success: true as const,
			referenceId,
			message: 'Your tax-exemption receipt request has been recorded.',
			donorName: result.data.fullName,
			amountInr: result.data.amountInr,
			transactionDate: result.data.transactionDate,
			utrReference: result.data.utrReference,
			maskedPan: panStatus,
			donorType: result.data.donorType,
			note: 'Save this reference ID. Because automated email dispatch is not enabled in this environment, please forward your reference ID and payment screenshot to info@creindia.org if you need urgent receipt verification.'
		};
	}
};
