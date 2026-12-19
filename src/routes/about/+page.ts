import type { PageLoad } from './$types';
import { ALL_PARTNERS } from '$lib/data/partners';
import { TEAM_MEMBERS } from '$lib/data/team';

export const load: PageLoad = () => {
	return {
		teamMembers: TEAM_MEMBERS,
		collaborators: ALL_PARTNERS,
		seo: {
			title: 'About Us — CRE India | JH CreIndia Foundation',
			description:
				'Learn about JH CreIndia Foundation (CRE India), our One Health mission to eliminate dog-mediated rabies in India, institutional partners, Section 8 transparency, and 20-member multidisciplinary team.',
			ogTitle: 'About Us — CRE India | JH CreIndia Foundation',
			ogDescription:
				'Evidence that works where life happens: JH CreIndia Foundation’s mission, strategic pillars, research ecosystem, and team of 20 specialists and alumni.',
			ogType: 'website',
			ogImage: '/media/banner/2.jpeg',
			canonical: 'https://creindia.org/about'
		}
	};
};
