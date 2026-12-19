import type { PageLoad } from './$types';
import type { SpotlightCard } from '$lib/components/home';
import {
	CORE_FIELD_SITES,
	LOGO_PARTNERS,
	METRICS_LAST_UPDATED,
	NAMED_FUNDERS_AND_PARTNERS,
	NEWS_EVENTS,
	ORGANIZATION,
	PRESS_FEATURES,
	PRIMARY_METRICS,
	PROGRAMMES,
	PUBLICATIONS
} from '$lib/data';

function buildHomepageSpotlight(): SpotlightCard[] {
	const natureEvent = NEWS_EVENTS.find((event) => event.id === 'nature-2026');
	if (!natureEvent) {
		throw new Error('Missing required NewsEvent for homepage spotlight: nature-2026');
	}

	const featuredPub = PUBLICATIONS.find((pub) => pub.id === 'pub-51');
	if (!featuredPub) {
		throw new Error('Missing required Publication for homepage spotlight: pub-51');
	}

	const hinduPress = PRESS_FEATURES[0];
	if (!hinduPress) {
		throw new Error('Missing required PressFeature for homepage spotlight: PRESS_FEATURES[0]');
	}

	return [
		{
			id: natureEvent.id,
			typeLabel: natureEvent.categoryLabel,
			badgeVariant: 'info',
			dateDisplay: natureEvent.dateDisplay,
			title: natureEvent.headline,
			summary: natureEvent.summary,
			href: `/news#${natureEvent.id}`,
			external: false,
			ctaLabel: 'Read conference update',
			imageUrl: natureEvent.imageUrl,
			imageAlt: natureEvent.imageAlt
		},
		{
			id: featuredPub.id,
			typeLabel: 'Peer-Reviewed Research',
			badgeVariant: 'teal',
			dateDisplay: `${featuredPub.year} · ${featuredPub.venue}`,
			title: featuredPub.title,
			summary: `Published in ${featuredPub.venue} by ${featuredPub.authors}.`,
			href: featuredPub.url,
			external: true,
			ctaLabel: 'Read journal article',
			monogramFallbackLabel: featuredPub.doi ? `DOI: ${featuredPub.doi}` : featuredPub.venue
		},
		{
			id: hinduPress.id,
			typeLabel: 'National Press',
			badgeVariant: 'warning',
			dateDisplay: hinduPress.dateDisplay,
			title: `${hinduPress.publication}: “${hinduPress.title}”`,
			summary: hinduPress.summary,
			href: hinduPress.pdfUrl,
			external: true,
			ctaLabel: 'Open press feature',
			monogramFallbackLabel: `${hinduPress.publication} · National Edition PDF`
		}
	];
}

export const load: PageLoad = () => {
	return {
		metrics: PRIMARY_METRICS,
		metricsLastUpdated: METRICS_LAST_UPDATED,
		programmes: PROGRAMMES,
		fieldSites: CORE_FIELD_SITES,
		logoPartners: LOGO_PARTNERS,
		namedPartners: NAMED_FUNDERS_AND_PARTNERS,
		spotlight: buildHomepageSpotlight(),
		organization: ORGANIZATION
	};
};
