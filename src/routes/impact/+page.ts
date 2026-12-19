import {
	ALL_PARTNERS,
	FAQS,
	FIELD_SITES,
	PRIMARY_METRICS,
	SECONDARY_METRICS,
	type ImpactMetric
} from '$lib/data';
import type { PageLoad } from './$types';

const HEADLINE_METRIC_IDS = [
	'dogs-vaccinated',
	'unique-dog-profiles',
	'people-reached',
	'publications'
] as const;

export const load: PageLoad = () => {
	const metricPool: readonly ImpactMetric[] = [...PRIMARY_METRICS, ...SECONDARY_METRICS];
	const headlineMetrics = HEADLINE_METRIC_IDS.map((id) =>
		metricPool.find((metric) => metric.id === id)
	).filter((metric): metric is ImpactMetric => metric !== undefined);

	return {
		headlineMetrics,
		secondaryMetrics: SECONDARY_METRICS,
		fieldSites: FIELD_SITES,
		collaborators: ALL_PARTNERS,
		faqs: FAQS
	};
};
