// @vitest-environment node
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import fs from 'node:fs';
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import path from 'node:path';
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
	ALL_PARTNERS,
	BLOG_POSTS,
	CORE_FIELD_SITES,
	ECHOES_STORIES,
	ENUMERATION_PLATFORM,
	ENUMERATION_STEPS,
	FAQS,
	FEATURED_PUBLICATIONS,
	FIELD_SITES,
	HOMEPAGE_SPOTLIGHT,
	HOMEPAGE_SPOTLIGHT_META,
	IEC_ASSETS,
	IEC_LANGUAGES,
	IEC_REQUEST_NOTE,
	LOGO_PARTNERS,
	METRICS_LAST_UPDATED,
	METRICS_SUMMARY_NOTE,
	NAMED_FUNDERS_AND_PARTNERS,
	NEWS_EVENTS,
	NEWSLETTERS,
	ORGANIZATION,
	OUTREACH_LANGUAGE_NOTES,
	PRESS_FEATURES,
	PRIMARY_METRICS,
	PROGRAMMES,
	PUBLICATION_COUNT,
	PUBLICATION_TOPIC_LABELS,
	PUBLICATION_YEARS,
	PUBLICATIONS,
	SECONDARY_METRICS,
	TEAM_GROUPS,
	TEAM_MEMBERS,
	TECHNICAL_REPORTS
} from '$lib/data';

const ALL_DATA_EXPORTS = {
	ORGANIZATION,
	METRICS_LAST_UPDATED,
	METRICS_SUMMARY_NOTE,
	PRIMARY_METRICS,
	SECONDARY_METRICS,
	FAQS,
	PROGRAMMES,
	FIELD_SITES,
	CORE_FIELD_SITES,
	ENUMERATION_STEPS,
	ENUMERATION_PLATFORM,
	LOGO_PARTNERS,
	NAMED_FUNDERS_AND_PARTNERS,
	ALL_PARTNERS,
	PUBLICATION_TOPIC_LABELS,
	PUBLICATIONS,
	PUBLICATION_YEARS,
	FEATURED_PUBLICATIONS,
	PUBLICATION_COUNT,
	NEWSLETTERS,
	TECHNICAL_REPORTS,
	PRESS_FEATURES,
	ECHOES_STORIES,
	IEC_LANGUAGES,
	IEC_ASSETS,
	IEC_REQUEST_NOTE,
	OUTREACH_LANGUAGE_NOTES,
	TEAM_GROUPS,
	TEAM_MEMBERS,
	NEWS_EVENTS,
	BLOG_POSTS,
	HOMEPAGE_SPOTLIGHT_META,
	HOMEPAGE_SPOTLIGHT
};

const SERIALIZED_ALL_DATA = JSON.stringify(ALL_DATA_EXPORTS);
const STATIC_DIR = fileURLToPath(new URL('../../../static', import.meta.url));
const ASSET_URL_PATTERN = /^\/(?:media|docs|brand)\/.+/;

function collectAssetPaths(value: unknown, result: Set<string>): void {
	if (typeof value === 'string') {
		if (ASSET_URL_PATTERN.test(value)) {
			result.add(value);
		}
		return;
	}
	if (Array.isArray(value)) {
		for (const item of value) {
			collectAssetPaths(item, result);
		}
		return;
	}
	if (value && typeof value === 'object') {
		for (const nested of Object.values(value as Record<string, unknown>)) {
			collectAssetPaths(nested, result);
		}
	}
}

function walkFiles(dir: string): string[] {
	const entries = fs.readdirSync(dir, { withFileTypes: true });
	const files: string[] = [];
	for (const entry of entries) {
		const fullPath = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			files.push(...walkFiles(fullPath));
		} else {
			files.push(fullPath);
		}
	}
	return files;
}

describe('Publications (51 verified papers)', () => {
	it('contains exactly 51 publications with unique IDs pub-01..pub-51', () => {
		expect(PUBLICATIONS.length).toBe(51);
		expect(PUBLICATION_COUNT).toBe(51);

		const ids = PUBLICATIONS.map((pub) => pub.id);
		expect(new Set(ids).size).toBe(51);

		const expectedIds = Array.from(
			{ length: 51 },
			(_, idx) => `pub-${String(idx + 1).padStart(2, '0')}`
		);
		expect([...ids].sort()).toEqual(expectedIds);
	});

	it('uses valid permanent HTTPS URLs with zero expired or scraped hosts', () => {
		const forbiddenUrlPattern =
			/amazonaws\.com|cloudfront\.net|X-Amz-|Expires=|academia\.edu\/download|scholar\.google\.com/i;

		for (const pub of PUBLICATIONS) {
			expect(pub.url.startsWith('https://'), `${pub.id} URL must start with https://`).toBe(true);
			expect(() => new URL(pub.url), `${pub.id} URL must parse cleanly`).not.toThrow();
			expect(pub.url, `${pub.id} URL must not match expired/forbidden host`).not.toMatch(
				forbiddenUrlPattern
			);
		}
	});

	it('confirms all 5 specific bibliographic repairs from legacy audit', () => {
		const byId = new Map(PUBLICATIONS.map((pub) => [pub.id, pub]));

		const pub46 = byId.get('pub-46');
		expect(pub46).toBeDefined();
		expect(`${pub46?.doi ?? ''} ${pub46?.url ?? ''}`).toContain('10.3138/jvme-2024-0060');

		const pub45 = byId.get('pub-45');
		expect(pub45).toBeDefined();
		expect(pub45?.title.startsWith('Demographics')).toBe(true);
		expect(pub45?.title).not.toMatch(/^Emographics/i);

		const pub09 = byId.get('pub-09');
		expect(pub09).toBeDefined();
		expect(pub09?.url).toMatch(/murdoch.*54047|researchportal\.murdoch\.edu\.au.*54047/i);

		const pub16 = byId.get('pub-16');
		expect(pub16).toBeDefined();
		expect(pub16?.year).toBe(2020);

		const pub26 = byId.get('pub-26');
		expect(pub26).toBeDefined();
		expect(pub26?.authors).not.toMatch(/Dietary/i);
	});
});

describe('Metrics & Organization', () => {
	it('exports 5 primary metrics and cites sources and dates on every metric', () => {
		expect(PRIMARY_METRICS.length).toBe(5);
		expect(SECONDARY_METRICS.length).toBeGreaterThan(0);

		for (const metric of [...PRIMARY_METRICS, ...SECONDARY_METRICS]) {
			expect(metric.sourceCitation.trim().length, `${metric.id} sourceCitation`).toBeGreaterThan(0);
			expect(metric.asOf.trim().length, `${metric.id} asOf`).toBeGreaterThan(0);
		}

		const headlineValues = PRIMARY_METRICS.map((metric) => metric.displayValue);
		expect(headlineValues).toEqual(['1,325', '9,523', '51', '4', '63']);
	});

	it('has verified UPI details, valid coordinates, and zero invented CIN/12A/80G IDs', () => {
		expect(ORGANIZATION.upi.id).toBe('CREIndia@sbi');
		expect(Number.isFinite(ORGANIZATION.coordinates.lat)).toBe(true);
		expect(Number.isFinite(ORGANIZATION.coordinates.lng)).toBe(true);
		expect(ORGANIZATION.coordinates.lat).toBeGreaterThan(6);
		expect(ORGANIZATION.coordinates.lat).toBeLessThan(38);
		expect(ORGANIZATION.coordinates.lng).toBeGreaterThan(68);
		expect(ORGANIZATION.coordinates.lng).toBeLessThan(98);

		const serializedOrg = JSON.stringify(ORGANIZATION);
		expect(serializedOrg).not.toMatch(/\b[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}\b/);
		expect(serializedOrg).not.toMatch(/\[(CIN|80G|12A)\]/i);
		expect(serializedOrg).toContain('Section 8');
	});
});

describe('Programmes, Field Sites & Partners', () => {
	it('exports 6 programmes with unique slugs and verb+object CTAs', () => {
		expect(PROGRAMMES.length).toBe(6);
		const slugs = PROGRAMMES.map((programme) => programme.slug);
		expect(new Set(slugs).size).toBe(6);

		for (const programme of PROGRAMMES) {
			const words = programme.ctaLabel.trim().split(/\s+/);
			expect(words.length, `${programme.slug} CTA should be verb + object`).toBeGreaterThanOrEqual(
				2
			);
			expect(programme.ctaLabel).not.toMatch(
				/^(learn more|read more|click here|view more|submit|go)$/i
			);
		}
	});

	it('exports 6 field sites (5 core), 9 enumeration steps, and fixed Kamrup Metro media', () => {
		expect(FIELD_SITES.length).toBe(6);
		expect(CORE_FIELD_SITES.length).toBe(5);
		expect(ENUMERATION_STEPS.length).toBe(9);

		const kamrup = FIELD_SITES.find((site) => site.slug.includes('kamrup'));
		expect(kamrup).toBeDefined();
		expect(JSON.stringify(kamrup)).not.toContain('Find Us/Kamrup Metro/1.jpeg');
	});

	it('exports 5 HTTPS logo partners and at least 6 named funders/partners', () => {
		expect(LOGO_PARTNERS.length).toBe(5);
		expect(NAMED_FUNDERS_AND_PARTNERS.length).toBeGreaterThanOrEqual(6);
		expect(ALL_PARTNERS.length).toBe(LOGO_PARTNERS.length + NAMED_FUNDERS_AND_PARTNERS.length);

		for (const partner of LOGO_PARTNERS) {
			expect(partner.url, `${partner.id} url`).toBeDefined();
			expect(partner.url?.startsWith('https://'), `${partner.id} must use HTTPS`).toBe(true);
			expect(partner.url).not.toContain('http://');
		}
	});
});

describe('Resources, Team, News & FAQs', () => {
	it('exports verified counts for newsletters, reports, press features, and Echoes stories', () => {
		expect(NEWSLETTERS.length).toBe(4);
		expect(JSON.stringify(NEWSLETTERS)).not.toContain('Launch edition covering key updates');
		expect(new Set(NEWSLETTERS.map((issue) => issue.highlights.join('|'))).size).toBe(4);

		expect(TECHNICAL_REPORTS.length).toBe(3);
		expect(PRESS_FEATURES.length).toBe(1);
		expect(ECHOES_STORIES.length).toBe(7);
	});

	it('exports exactly 63 IEC assets strictly in English (22), Assamese (22), and Bodo (19)', () => {
		expect(IEC_ASSETS.length).toBe(63);
		expect(IEC_LANGUAGES).toEqual(['English', 'Assamese', 'Bodo']);

		const countsByLanguage = IEC_ASSETS.reduce<Record<string, number>>((acc, asset) => {
			acc[asset.language] = (acc[asset.language] ?? 0) + 1;
			return acc;
		}, {});

		expect(countsByLanguage).toEqual({
			English: 22,
			Assamese: 22,
			Bodo: 19
		});
		expect(JSON.stringify(IEC_ASSETS)).not.toMatch(/bengali|marathi|telugu/i);
	});

	it('exports 20 unique team members with verified Hridi Dutta and Geetika Kujur fixes', () => {
		expect(TEAM_MEMBERS.length).toBe(20);
		expect(new Set(TEAM_MEMBERS.map((member) => member.slug)).size).toBe(20);

		const serializedTeam = JSON.stringify(TEAM_MEMBERS);
		expect(serializedTeam).not.toContain('David James');
		expect(serializedTeam).not.toContain('A Tiwari');

		const hridi = TEAM_MEMBERS.find(
			(member) => member.name.includes('Hridi') && member.name.includes('Dutta')
		);
		expect(hridi).toBeDefined();
		expect(hridi?.photoUrl).toBeNull();
		expect(hridi?.email).toBeUndefined();
		expect(JSON.stringify(hridi)).not.toContain('parimala@CREIndia.org');

		const geetika = TEAM_MEMBERS.find((member) => member.name.includes('Geetika'));
		expect(geetika).toBeDefined();
		expect(geetika?.photoUrl ?? '').not.toMatch(/\.heic$/i);
		expect(JSON.stringify(geetika)).not.toMatch(/\.heic/i);
	});

	it('exports 22 news/events, 4 blog posts, and 5 repaired FAQs', () => {
		expect(NEWS_EVENTS.length).toBe(22);
		expect(BLOG_POSTS.length).toBe(4);

		expect(FAQS.length).toBe(5);
		expect(JSON.stringify(FAQS)).not.toContain('Trading Account');
		expect(FAQS[2].answer.startsWith('e ground up')).toBe(false);
		expect(FAQS[2].answer).toMatch(/^We build programmes from the ground up/);
	});
});

describe('Anti-Slop Copy & Voice Audit', () => {
	it('contains zero [X] placeholders, banned buzzwords, forbidden CTAs, or template leftovers', () => {
		expect(SERIALIZED_ALL_DATA).not.toMatch(/\[X\]/i);
		expect(SERIALIZED_ALL_DATA).not.toMatch(/\b(synergy|elevate|game-changer|seamless)\b/i);
		expect(SERIALIZED_ALL_DATA).not.toMatch(/\b(learn more|read more|click here)\b/i);
		expect(SERIALIZED_ALL_DATA).not.toContain('This is the heading');
		expect(SERIALIZED_ALL_DATA).not.toContain('Trading Account');
		expect(SERIALIZED_ALL_DATA).not.toContain('David James');
	});

	it('uses "free-roaming" terminology instead of "stray" / "strays" / "street animals"', () => {
		expect(SERIALIZED_ALL_DATA).not.toMatch(/\b(stray|strays|street animals?)\b/i);
	});
});

describe('On-Disk Static Asset Resolution', () => {
	it('resolves 100% of referenced /media/, /docs/, and /brand/ paths inside new-site/static/', () => {
		const referencedPaths = new Set<string>();
		collectAssetPaths(ALL_DATA_EXPORTS, referencedPaths);

		expect(referencedPaths.size).toBeGreaterThan(100);

		const missing: string[] = [];
		const forbiddenRefs: string[] = [];

		for (const urlPath of referencedPaths) {
			if (/\.(mp4|mov|heic)$/i.test(urlPath) || urlPath.endsWith('.DS_Store')) {
				forbiddenRefs.push(urlPath);
			}
			const diskPath = path.join(STATIC_DIR, urlPath.slice(1));
			if (!fs.existsSync(diskPath)) {
				missing.push(urlPath);
			}
		}

		expect(forbiddenRefs).toEqual([]);
		expect(missing).toEqual([]);
	});

	it('contains zero .mp4, .mov, .heic, .DS_Store, or U+202F filenames anywhere in new-site/static/', () => {
		const allStaticFiles = walkFiles(STATIC_DIR);
		expect(allStaticFiles.length).toBeGreaterThan(200);

		const badFiles = allStaticFiles.filter(
			(filePath) =>
				/\.(mp4|mov|heic)$/i.test(filePath) ||
				filePath.endsWith('.DS_Store') ||
				filePath.includes('\u202f')
		);

		expect(badFiles).toEqual([]);
	});
});
