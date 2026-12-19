import type { PageLoad } from './$types';
import { BLOG_POSTS, NEWS_EVENTS } from '$lib/data/news';
import { PUBLICATION_COUNT } from '$lib/data/publications';
import { NEWSLETTERS, PRESS_FEATURES } from '$lib/data/resources';

export const load: PageLoad = () => {
	const hinduPressDoc = PRESS_FEATURES.find((item) => item.publication === 'The Hindu');
	if (!hinduPressDoc) {
		throw new Error('Missing required The Hindu press feature in PRESS_FEATURES');
	}

	return {
		newsItems: NEWS_EVENTS,
		fieldEssays: BLOG_POSTS,
		newsletters: NEWSLETTERS,
		hinduPressDoc,
		publicationCount: PUBLICATION_COUNT
	};
};
