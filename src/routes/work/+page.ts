import type { PageLoad } from './$types';
import {
	ENUMERATION_PLATFORM,
	ENUMERATION_STEPS,
	FIELD_SITES,
	ORGANIZATION,
	PROGRAMMES
} from '$lib/data';

export const load: PageLoad = () => {
	return {
		programmes: PROGRAMMES,
		fieldSites: FIELD_SITES,
		enumerationSteps: ENUMERATION_STEPS,
		enumerationPlatform: ENUMERATION_PLATFORM,
		flagshipGrant: ORGANIZATION.flagshipGrant,
		trackingTailsProject: ORGANIZATION.trackingTailsProject
	};
};
