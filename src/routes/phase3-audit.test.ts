// @vitest-environment node
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import fs from 'node:fs';
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import path from 'node:path';
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { FIELD_SITES, PROGRAMMES } from '$lib/data';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_ROOT = path.resolve(__dirname, '..', '..');
const STATIC_ROOT = path.join(SITE_ROOT, 'static');

const PHASE3_ROUTE_DIRS = [
	'src/routes/about',
	'src/routes/work',
	'src/routes/impact',
	'src/routes/resources',
	'src/routes/news'
];

const PHASE3_COMPONENT_DIRS = [
	'src/lib/components/about',
	'src/lib/components/work',
	'src/lib/components/impact',
	'src/lib/components/resources',
	'src/lib/components/news'
];

const EXPECTED_PAGE_ROUTES = [
	'src/routes/about/+page.svelte',
	'src/routes/work/+page.svelte',
	'src/routes/work/[slug]/+page.svelte',
	'src/routes/impact/+page.svelte',
	'src/routes/resources/+page.svelte',
	'src/routes/news/+page.svelte'
];

const ALLOWED_STATIC_ROUTES = new Set([
	'/',
	'/about',
	'/work',
	'/impact',
	'/resources',
	'/news',
	'/get-involved',
	'/donate',
	'/contact',
	'/privacy'
]);

const KNOWN_WORK_SLUGS = new Set([
	...PROGRAMMES.map((programme) => programme.slug),
	...FIELD_SITES.map((site) => site.slug)
]);

const DYNAMIC_WORK_HREF_REGEX = /^\/work\/\{[a-zA-Z0-9_.]+\}$/;

const DEFENSIVE_BLOCKLIST_LINE_REGEX =
	/^\s*if\s*\(\s*normalized\.(?:includes|endsWith)\(\s*['"](?:no photo\.jpeg|\.heic)['"]\s*\)\s*\)\s*return\s+false;\s*$/i;

function walkSourceFiles(relDir: string): string[] {
	const absDir = path.join(SITE_ROOT, relDir);
	if (!fs.existsSync(absDir)) {
		throw new Error(`Missing expected Phase 3 directory: ${relDir}`);
	}

	const results: string[] = [];
	const entries = fs.readdirSync(absDir, { withFileTypes: true });
	for (const entry of entries) {
		const relPath = path.posix.join(relDir, entry.name);
		const absPath = path.join(SITE_ROOT, relPath);
		if (entry.isDirectory()) {
			results.push(...walkSourceFiles(relPath));
		} else if (
			(entry.name.endsWith('.svelte') || entry.name.endsWith('.ts')) &&
			!entry.name.endsWith('.test.ts') &&
			!entry.name.endsWith('.spec.ts')
		) {
			results.push(relPath);
		}
	}

	return results.sort();
}

function readSource(relPath: string): string {
	return fs.readFileSync(path.join(SITE_ROOT, relPath), 'utf8');
}

/**
 * Strip HTML, block, and line comments while keeping string literals (including https:// URLs) intact.
 */
function stripComments(source: string): string {
	let output = '';
	let i = 0;
	let quote: "'" | '"' | '`' | null = null;

	while (i < source.length) {
		const ch = source[i];
		const next = source[i + 1];

		if (quote) {
			output += ch;
			if (ch === '\\' && i + 1 < source.length) {
				output += source[i + 1];
				i += 2;
				continue;
			}
			if (ch === quote) {
				quote = null;
			}
			i += 1;
			continue;
		}

		if (ch === '<' && source.startsWith('<!--', i)) {
			const end = source.indexOf('-->', i + 4);
			i = end === -1 ? source.length : end + 3;
			output += ' ';
			continue;
		}

		if (ch === '/' && next === '*') {
			const end = source.indexOf('*/', i + 2);
			i = end === -1 ? source.length : end + 2;
			output += ' ';
			continue;
		}

		if (ch === '/' && next === '/') {
			const end = source.indexOf('\n', i + 2);
			i = end === -1 ? source.length : end;
			output += ' ';
			continue;
		}

		if (ch === "'" || ch === '"' || ch === '`') {
			quote = ch;
		}

		output += ch;
		i += 1;
	}

	return output;
}

/**
 * Remove <style> blocks and extract opening HTML/Svelte tags so same-element class checks
 * account for multi-line attributes without crossing element boundaries.
 */
function extractOpeningTags(source: string): string[] {
	const cleaned = stripComments(source).replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
	const tags: string[] = [];
	let i = 0;

	while (i < cleaned.length) {
		if (cleaned[i] !== '<' || cleaned[i + 1] === '/' || cleaned[i + 1] === '!') {
			i += 1;
			continue;
		}

		const nameMatch = /^<([a-zA-Z][\w:-]*)/.exec(cleaned.slice(i));
		if (!nameMatch) {
			i += 1;
			continue;
		}

		let j = i + nameMatch[0].length;
		let braceDepth = 0;
		let quote: "'" | '"' | '`' | null = null;

		while (j < cleaned.length) {
			const ch = cleaned[j];
			if (quote) {
				if (ch === '\\' && j + 1 < cleaned.length) {
					j += 2;
					continue;
				}
				if (ch === quote) quote = null;
				j += 1;
				continue;
			}
			if (ch === "'" || ch === '"' || ch === '`') {
				quote = ch;
			} else if (ch === '{') {
				braceDepth += 1;
			} else if (ch === '}') {
				braceDepth = Math.max(0, braceDepth - 1);
			} else if (ch === '>' && braceDepth === 0) {
				tags.push(cleaned.slice(i, j + 1));
				i = j + 1;
				break;
			}
			j += 1;
		}

		if (j >= cleaned.length) break;
	}

	return tags;
}

const routeFiles = PHASE3_ROUTE_DIRS.flatMap(walkSourceFiles);
const componentFiles = PHASE3_COMPONENT_DIRS.flatMap(walkSourceFiles);
const allSourceFiles = [...routeFiles, ...componentFiles];
const pageFiles = allSourceFiles.filter((file) => file.endsWith('/+page.svelte')).sort();

describe('Phase 3 cross-route audit', () => {
	it('discovers all 6 Phase 3 +page.svelte routes and component source files', () => {
		expect(pageFiles).toEqual([...EXPECTED_PAGE_ROUTES].sort());
		expect(componentFiles.length).toBeGreaterThanOrEqual(5);
	});

	it('gives every Phase 3 +page.svelte complete SEO metadata, no <main>, and container rhythm', () => {
		const failures: string[] = [];

		for (const file of pageFiles) {
			const content = readSource(file);

			if (!content.includes('<svelte:head>')) failures.push(`${file}: missing <svelte:head>`);
			if (!/<title>[\s\S]*?<\/title>/i.test(content)) failures.push(`${file}: missing <title>`);
			if (!/meta\s+name="description"/i.test(content))
				failures.push(`${file}: missing meta name="description"`);
			if (!/property="og:title"/i.test(content))
				failures.push(`${file}: missing property="og:title"`);
			if (!/property="og:description"/i.test(content))
				failures.push(`${file}: missing property="og:description"`);
			if (/<main\b/i.test(stripComments(content)))
				failures.push(`${file}: contains forbidden <main> tag (owned by root layout)`);
			if (!content.includes('cre-container') && !/<Section\b/.test(content))
				failures.push(`${file}: must use .cre-container directly or via <Section>`);
		}

		expect(failures).toEqual([]);
	});

	it('contains zero banned words, placeholders, apologetic captions, or "stray/strays" copy', () => {
		const bannedWordRegexes: Array<{ label: string; regex: RegExp }> = [
			{ label: 'synergy', regex: /\bsynergy\b/i },
			{ label: 'elevate', regex: /\belevate\b/i },
			{ label: 'game-changer', regex: /\bgame-changer\b/i },
			{ label: 'seamless', regex: /\bseamless\b/i },
			{ label: 'Trading Account', regex: /\bTrading Account\b/i },
			{ label: 'Learn more', regex: /\bLearn more\b/i },
			{ label: 'Read more', regex: /\bRead more\b/i },
			{ label: 'Click here', regex: /\bClick here\b/i },
			{ label: 'This is the heading', regex: /\bThis is the heading\b/i }
		];

		const violations: string[] = [];

		for (const file of allSourceFiles) {
			const raw = readSource(file);
			const noComments = stripComments(raw);

			for (const { label, regex } of bannedWordRegexes) {
				if (regex.test(raw)) {
					violations.push(`${file}: banned phrase "${label}"`);
				}
			}

			if (/\bstrays?\b/i.test(noComments)) {
				violations.push(`${file}: uses "stray/strays" outside comments (use "free-roaming dogs")`);
			}

			if (/\[X\]/.test(raw)) {
				violations.push(`${file}: contains [X] placeholder`);
			}

			if (/\[CIN\]/.test(raw)) {
				violations.push(`${file}: contains [CIN] placeholder`);
			}

			if (/<figcaption\b/i.test(noComments)) {
				violations.push(`${file}: contains forbidden <figcaption> tag`);
			}

			if (/href\s*=\s*["'](?:#|)["']/i.test(noComments)) {
				violations.push(`${file}: contains empty or "#" href placeholder`);
			}
		}

		expect(violations).toEqual([]);
	});

	it('contains zero legacy uncleaned assets, expired presigned URLs, Svelte 4 syntax, or white-on-Saffron regressions', () => {
		const violations: string[] = [];

		for (const file of allSourceFiles) {
			const raw = readSource(file);
			const noComments = stripComments(raw);
			// Ignore explicit defensive runtime blocklist guards in TeamDirectory.svelte (verified by about.test.ts)
			const assetCheckSource = noComments
				.split(/\r?\n/)
				.filter((line) => !DEFENSIVE_BLOCKLIST_LINE_REGEX.test(line))
				.join('\n');

			for (const forbiddenAsset of [
				{ label: 'No Photo.jpeg', regex: /No Photo\.jpeg/i },
				{ label: '.heic', regex: /\.heic\b/i },
				{ label: 'Kamrup Metro/1.jpeg', regex: /Kamrup Metro\/1\.jpeg/i }
			]) {
				if (forbiddenAsset.regex.test(assetCheckSource)) {
					violations.push(`${file}: forbidden pattern "${forbiddenAsset.label}"`);
				}
			}

			for (const forbidden of [
				{ label: 'amazonaws.com', regex: /amazonaws\.com/i },
				{ label: 'cloudfront.net', regex: /cloudfront\.net/i },
				{ label: 'X-Amz-Expires=', regex: /X-Amz-Expires=/i },
				{ label: 'Expires=', regex: /[?&]Expires=/i },
				{ label: 'export let', regex: /\bexport\s+let\b/ },
				{ label: '<slot', regex: /<slot\b/ },
				{ label: 'on:click', regex: /\bon:click\b/ },
				{ label: '$app/stores', regex: /\$app\/stores\b/ }
			]) {
				if (forbidden.regex.test(raw)) {
					violations.push(`${file}: forbidden pattern "${forbidden.label}"`);
				}
			}

			if (file.endsWith('.svelte')) {
				for (const tag of extractOpeningTags(raw)) {
					if (tag.includes('bg-[var(--cre-saffron-500)]') && /\btext-white\b/.test(tag)) {
						violations.push(`${file}: white text on Action Saffron element -> ${tag.slice(0, 120)}`);
					}
				}
			} else {
				const stringLiterals = noComments.matchAll(/(['"`])((?:\\.|(?!\1).)*)\1/g);
				for (const match of stringLiterals) {
					const val = match[2];
					if (val.includes('bg-[var(--cre-saffron-500)]') && /\btext-white\b/.test(val)) {
						violations.push(`${file}: white text on Action Saffron class string -> ${val.slice(0, 120)}`);
					}
				}
			}
		}

		expect(violations).toEqual([]);
	});

	it('resolves every static literal /media/, /docs/, and /brand/ asset path to an existing file in new-site/static/', () => {
		const missing: string[] = [];
		const assetRegex = /['"`](\/(?:media|docs|brand)\/[^'"`\n\r${}]+)['"`]/g;
		const seen = new Set<string>();

		for (const file of allSourceFiles) {
			const noComments = stripComments(readSource(file));
			for (const match of noComments.matchAll(assetRegex)) {
				const rawAsset = match[1].split(/[?#]/)[0];
				if (rawAsset.endsWith('/')) continue;

				let decodedAsset = rawAsset;
				try {
					decodedAsset = decodeURIComponent(rawAsset);
				} catch {
					missing.push(`${file}: malformed URI encoding in ${rawAsset}`);
					continue;
				}

				const key = `${file} -> ${decodedAsset}`;
				if (seen.has(key)) continue;
				seen.add(key);

				const absAsset = path.join(STATIC_ROOT, decodedAsset.replace(/^\/+/, ''));
				if (!fs.existsSync(absAsset)) {
					missing.push(`${file}: missing static file ${decodedAsset}`);
				}
			}
		}

		expect(missing).toEqual([]);
	});

	it('validates all internal href="/..." route literals resolve to known Phase 1–4 routes', () => {
		const invalid: string[] = [];
		const hrefRegex = /\bhref\s*=\s*["'](\/[^"']*)["']/g;

		for (const file of allSourceFiles) {
			const noComments = stripComments(readSource(file));
			for (const match of noComments.matchAll(hrefRegex)) {
				const rawHref = match[1];
				const cleanPath = rawHref.split(/[?#]/)[0];

				if (
					cleanPath.startsWith('/media/') ||
					cleanPath.startsWith('/docs/') ||
					cleanPath.startsWith('/brand/')
				) {
					let decoded = cleanPath;
					try {
						decoded = decodeURIComponent(cleanPath);
					} catch {
						invalid.push(`${file}: malformed asset href ${rawHref}`);
						continue;
					}
					const absAsset = path.join(STATIC_ROOT, decoded.replace(/^\/+/, ''));
					if (!fs.existsSync(absAsset)) {
						invalid.push(`${file}: asset href missing on disk ${rawHref}`);
					}
					continue;
				}

				if (ALLOWED_STATIC_ROUTES.has(cleanPath)) continue;

				if (cleanPath.startsWith('/work/')) {
					const slug = cleanPath.slice('/work/'.length);
					if (
						DYNAMIC_WORK_HREF_REGEX.test(cleanPath) ||
						(slug.length > 0 && !slug.includes('/') && KNOWN_WORK_SLUGS.has(slug))
					) {
						continue;
					}
					invalid.push(`${file}: unknown /work/ slug href "${rawHref}"`);
					continue;
				}

				invalid.push(`${file}: unknown internal route href "${rawHref}"`);
			}
		}

		expect(invalid).toEqual([]);
	});
});
