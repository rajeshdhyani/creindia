/**
 * CRE India — Verified Content Data Barrel Export
 *
 * Re-exports all 10 typed content modules and their public interfaces.
 * Explicit named re-exports prevent accidental wildcard symbol collisions.
 */

export {
	DONATE_CTA,
	ORGANIZATION,
	PORTAL_LINKS,
	SITE_INFO,
	SOCIAL_LINKS
} from './organization';
export type {
	Coordinates,
	FlagshipGrant,
	OrganizationProfile,
	StrategicPillar,
	TaglineTranslation,
	TrackingTailsProject,
	UpiDetails
} from './organization';

export {
	METRICS_LAST_UPDATED,
	METRICS_SUMMARY_NOTE,
	PRIMARY_METRICS,
	SECONDARY_METRICS
} from './metrics';
export type { ImpactMetric, MetricCategory, MetricGroup } from './metrics';

export { FAQS } from './faqs';
export type { FaqCategory, FaqItem } from './faqs';

export { PROGRAMMES } from './programmes';
export type { Programme, ProgrammeIconKey, ProgrammeThemeColor } from './programmes';

export {
	CORE_FIELD_SITES,
	ENUMERATION_PLATFORM,
	ENUMERATION_STEPS,
	FIELD_SITES
} from './field-sites';
export type {
	EnumerationPlatform,
	EnumerationStep,
	FieldSite,
	FieldSiteImage,
	FieldSiteStatus
} from './field-sites';

export { ALL_PARTNERS, LOGO_PARTNERS, NAMED_FUNDERS_AND_PARTNERS } from './partners';
export type { Partner, PartnerCategory } from './partners';

export {
	FEATURED_PUBLICATIONS,
	PUBLICATION_COUNT,
	PUBLICATION_TOPIC_LABELS,
	PUBLICATION_YEARS,
	PUBLICATIONS
} from './publications';
export type { Publication, PublicationTopic } from './publications';

export {
	ECHOES_STORIES,
	IEC_ASSETS,
	IEC_LANGUAGES,
	IEC_REQUEST_NOTE,
	NEWSLETTERS,
	OUTREACH_LANGUAGE_NOTES,
	PRESS_FEATURES,
	TECHNICAL_REPORTS
} from './resources';
export type {
	EchoesStory,
	IecAsset,
	IecFormat,
	IecLanguage,
	NewsletterIssue,
	OutreachLanguageNotes,
	PressFeature,
	TechnicalReport
} from './resources';

export { TEAM_GROUPS, TEAM_MEMBERS } from './team';
export type { TeamGroup, TeamGroupMeta, TeamMember } from './team';

export {
	BLOG_POSTS,
	HOMEPAGE_SPOTLIGHT,
	HOMEPAGE_SPOTLIGHT_META,
	NEWS_EVENTS
} from './news';
export type {
	BlogPost,
	BlogSourceType,
	NewsCategory,
	NewsEvent,
	SpotlightItem
} from './news';
