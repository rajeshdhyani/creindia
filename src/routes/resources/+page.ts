import type { PageLoad } from './$types';
import { PUBLICATIONS } from '$lib/data/publications';
import {
	ECHOES_STORIES,
	IEC_ASSETS,
	NEWSLETTERS,
	PRESS_FEATURES,
	TECHNICAL_REPORTS
} from '$lib/data/resources';

export type ResourceTabQuery = 'publications' | 'newsletters' | 'reports' | 'echoes' | 'iec';

const VALID_TABS: ReadonlySet<ResourceTabQuery> = new Set([
	'publications',
	'newsletters',
	'reports',
	'echoes',
	'iec'
]);

export const load: PageLoad = ({ url }) => {
	const rawTab = url?.searchParams.get('tab')?.toLowerCase() ?? '';
	const initialTab: ResourceTabQuery = VALID_TABS.has(rawTab as ResourceTabQuery)
		? (rawTab as ResourceTabQuery)
		: 'publications';

	const scrollTarget: 'newsletters' | 'reports' | null =
		initialTab === 'newsletters'
			? 'newsletters'
			: initialTab === 'reports'
				? 'reports'
				: null;

	return {
		initialTab,
		scrollTarget,
		publications: PUBLICATIONS,
		newsletters: NEWSLETTERS,
		reports: TECHNICAL_REPORTS,
		pressDocs: PRESS_FEATURES,
		echoes: ECHOES_STORIES,
		iecAssets: IEC_ASSETS
	};
};
