import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import { FIELD_SITES, PROGRAMMES } from '$lib/data';

export const load: PageLoad = ({ params }) => {
	const programme = PROGRAMMES.find((item) => item.slug === params.slug);
	if (programme) {
		const relatedSites = FIELD_SITES.filter((site) =>
			programme.relatedSiteSlugs.includes(site.slug)
		);
		const otherProgrammes = PROGRAMMES.filter((item) => item.slug !== programme.slug);
		return {
			kind: 'programme' as const,
			item: programme,
			relatedSites,
			otherProgrammes
		};
	}

	const fieldSite = FIELD_SITES.find((item) => item.slug === params.slug);
	if (fieldSite) {
		const relatedProgrammes = PROGRAMMES.filter((item) =>
			item.relatedSiteSlugs.includes(fieldSite.slug)
		);
		const otherSites = FIELD_SITES.filter((item) => item.slug !== fieldSite.slug);
		return {
			kind: 'fieldSite' as const,
			item: fieldSite,
			relatedProgrammes,
			otherSites
		};
	}

	throw error(404, 'Programme or field site not found');
};
