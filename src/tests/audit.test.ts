// @vitest-environment node
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import fs from 'node:fs';
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import path from 'node:path';
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..');
const srcDir = path.join(projectRoot, 'src');
const routesDir = path.join(srcDir, 'routes');
const libDir = path.join(srcDir, 'lib');
const staticDir = path.join(projectRoot, 'static');
const testsDir = path.join(srcDir, 'tests');

const WALK_DIRS = [
	routesDir,
	path.join(libDir, 'components'),
	path.join(libDir, 'data'),
	path.join(libDir, 'config'),
	path.join(libDir, 'validation')
];

const EXPECTED_IA_ROUTES = [
	'/',
	'/about',
	'/work',
	'/work/[slug]',
	'/impact',
	'/resources',
	'/news',
	'/get-involved',
	'/donate',
	'/contact',
	'/privacy'
];

const PHASE4_FORM_DIRS = [
	path.join(routesDir, 'donate'),
	path.join(routesDir, 'get-involved'),
	path.join(routesDir, 'contact'),
	path.join(libDir, 'components', 'forms')
];

const DEFENSIVE_BLOCKLIST_LINE_REGEX =
	/^\s*if\s*\(\s*normalized\.(?:includes|endsWith)\(\s*['"](?:no photo\.jpeg|\.heic)['"]\s*\)\s*\)\s*return\s+false;\s*$/i;

function toRelPosix(absPath: string): string {
	return path.relative(projectRoot, absPath).split(path.sep).join('/');
}

function getLineNumber(text: string, index: number): number {
	let line = 1;
	for (let i = 0; i < index && i < text.length; i += 1) {
		if (text.charCodeAt(i) === 10) line += 1;
	}
	return line;
}

function snippetAt(text: string, index: number, length = 100): string {
	const lineStart = text.lastIndexOf('\n', index) + 1;
	const lineEnd = text.indexOf('\n', index);
	const raw = text.slice(lineStart, lineEnd === -1 ? text.length : lineEnd).trim();
	return raw.length > length ? `${raw.slice(0, length)}…` : raw;
}

function walkSourceFiles(dir: string): string[] {
	if (!fs.existsSync(dir)) return [];
	const results: string[] = [];
	const entries = fs.readdirSync(dir, { withFileTypes: true });
	for (const entry of entries) {
		const absPath = path.join(dir, entry.name);
		if (absPath === testsDir || absPath.startsWith(testsDir + path.sep)) continue;
		if (entry.isDirectory()) {
			results.push(...walkSourceFiles(absPath));
		} else if (
			/\.(svelte|ts|js)$/.test(entry.name) &&
			!entry.name.endsWith('.test.ts') &&
			!entry.name.endsWith('.spec.ts')
		) {
			results.push(absPath);
		}
	}
	return results.sort();
}

/**
 * Strip HTML, block, and line comments while preserving newlines (so line numbers stay exact)
 * and preserving string literals (including https:// URLs).
 */
function stripCommentsPreserveLines(source: string): string {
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
			if (ch === quote) quote = null;
			i += 1;
			continue;
		}

		if (ch === '<' && source.startsWith('<!--', i)) {
			const end = source.indexOf('-->', i + 4);
			const stop = end === -1 ? source.length : end + 3;
			output += source.slice(i, stop).replace(/[^\n]/g, ' ');
			i = stop;
			continue;
		}

		if (ch === '/' && next === '*') {
			const end = source.indexOf('*/', i + 2);
			const stop = end === -1 ? source.length : end + 2;
			output += source.slice(i, stop).replace(/[^\n]/g, ' ');
			i = stop;
			continue;
		}

		if (ch === '/' && next === '/') {
			const end = source.indexOf('\n', i + 2);
			const stop = end === -1 ? source.length : end;
			output += source.slice(i, stop).replace(/[^\n]/g, ' ');
			i = stop;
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

interface ParsedTag {
	name: string;
	raw: string;
	index: number;
	endIndex: number;
	selfClosing: boolean;
}

/**
 * Extract opening HTML/Svelte tags (ignoring <script>/<style> bodies and comments),
 * respecting quoted attributes and nested Svelte `{...}` expressions.
 */
function extractOpeningTags(source: string): ParsedTag[] {
	const cleaned = stripCommentsPreserveLines(source)
		.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (m) => m.replace(/[^\n]/g, ' '))
		.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, (m) => m.replace(/[^\n]/g, ' '));

	const tags: ParsedTag[] = [];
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
				const raw = cleaned.slice(i, j + 1);
				const selfClosing = /\/\s*>$/.test(raw);
				tags.push({
					name: nameMatch[1],
					raw,
					index: i,
					endIndex: j + 1,
					selfClosing
				});
				i = j + 1;
				break;
			}
			j += 1;
		}

		if (j >= cleaned.length) break;
	}

	return tags;
}

function collectRoutesFromDisk(): {
	exactRoutes: Set<string>;
	dynamicPatterns: RegExp[];
} {
	const exactRoutes = new Set<string>();
	const dynamicPatterns: RegExp[] = [];

	function walk(dir: string, segs: string[]) {
		const entries = fs.readdirSync(dir, { withFileTypes: true });
		for (const entry of entries) {
			const abs = path.join(dir, entry.name);
			if (entry.isDirectory()) {
				// Skip SvelteKit route group wrappers like (marketing)
				const nextSegs = /^\(.*\)$/.test(entry.name) ? segs : [...segs, entry.name];
				walk(abs, nextSegs);
			} else if (entry.name === '+page.svelte') {
				const routePath = segs.length === 0 ? '/' : `/${segs.join('/')}`;
				exactRoutes.add(routePath);
				if (segs.some((s) => s.includes('['))) {
					const pattern = segs
						.map((s) => {
							if (/^\[\[\.\.\.[^\]]+\]\]$/.test(s)) return '(?:.+)?';
							if (/^\[\.\.\.[^\]]+\]$/.test(s)) return '.+';
							if (/^\[[^\]]+\]$/.test(s)) return '[^/]+';
							return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
						})
						.join('/');
					dynamicPatterns.push(new RegExp(`^/${pattern}$`));
				}
			}
		}
	}

	walk(routesDir, []);
	return { exactRoutes, dynamicPatterns };
}

function readAllFiles(): Array<{ absPath: string; relPath: string; raw: string; stripped: string }> {
	const uniquePaths = Array.from(new Set(WALK_DIRS.flatMap(walkSourceFiles))).sort();
	return uniquePaths.map((absPath) => {
		const raw = fs.readFileSync(absPath, 'utf8');
		return {
			absPath,
			relPath: toRelPosix(absPath),
			raw,
			stripped: stripCommentsPreserveLines(raw)
		};
	});
}

function extractElementInnerText(
	strippedSource: string,
	openTag: ParsedTag
): string {
	if (openTag.selfClosing) return '';
	const closeTag = `</${openTag.name}`;
	const closeIdx = strippedSource.indexOf(closeTag, openTag.endIndex);
	if (closeIdx === -1) return '';
	return strippedSource
		.slice(openTag.endIndex, closeIdx)
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

function resolveComponentImportFiles(fromFile: string, source: string): string[] {
	const resolved: string[] = [];
	const importRegex = /import\s+(?:\{([^}]+)\}|([A-Za-z_]\w*))\s+from\s+['"]([^'"]+)['"]/g;

	for (const match of source.matchAll(importRegex)) {
		const namedList = match[1];
		const defaultName = match[2];
		const specifier = match[3];

		let baseAbs: string | null = null;
		if (specifier.startsWith('$lib/')) {
			baseAbs = path.join(libDir, specifier.slice('$lib/'.length));
		} else if (specifier.startsWith('.')) {
			baseAbs = path.resolve(path.dirname(fromFile), specifier);
		}
		if (!baseAbs) continue;

		if (baseAbs.endsWith('.svelte') && fs.existsSync(baseAbs)) {
			resolved.push(baseAbs);
			continue;
		}
		if (fs.existsSync(`${baseAbs}.svelte`)) {
			resolved.push(`${baseAbs}.svelte`);
			continue;
		}

		// Barrel index.ts re-export resolution
		const barrelPath = fs.existsSync(path.join(baseAbs, 'index.ts'))
			? path.join(baseAbs, 'index.ts')
			: fs.existsSync(`${baseAbs}.ts`)
				? `${baseAbs}.ts`
				: null;
		if (!barrelPath || !namedList) {
			if (defaultName && fs.existsSync(baseAbs) && baseAbs.endsWith('.svelte')) {
				resolved.push(baseAbs);
			}
			continue;
		}

		const requested = new Set(
			namedList
				.split(',')
				.map((item) => item.trim().split(/\s+as\s+/)[0].trim())
				.filter(Boolean)
		);
		const barrelSrc = fs.readFileSync(barrelPath, 'utf8');
		const reexportRegex = /export\s+\{\s*default\s+as\s+([A-Za-z_]\w*)\s*\}\s+from\s+['"]([^'"]+)['"]/g;
		for (const reMatch of barrelSrc.matchAll(reexportRegex)) {
			if (!requested.has(reMatch[1])) continue;
			const target = path.resolve(path.dirname(barrelPath), reMatch[2]);
			if (fs.existsSync(target)) {
				resolved.push(target);
			}
		}
	}

	return resolved;
}

function pageTreeHasH1(pageAbsPath: string, rawPage: string): boolean {
	if (extractOpeningTags(rawPage).some((t) => t.name === 'h1')) {
		return true;
	}
	const visited = new Set<string>([pageAbsPath]);
	const queue = resolveComponentImportFiles(pageAbsPath, stripCommentsPreserveLines(rawPage));
	while (queue.length > 0) {
		const nextFile = queue.shift()!;
		if (visited.has(nextFile) || !nextFile.endsWith('.svelte')) continue;
		visited.add(nextFile);
		const compRaw = fs.readFileSync(nextFile, 'utf8');
		if (extractOpeningTags(compRaw).some((t) => t.name === 'h1')) {
			return true;
		}
	}
	return false;
}

const files = readAllFiles();
const pageFiles = files.filter((f) => path.basename(f.absPath) === '+page.svelte');
const { exactRoutes, dynamicPatterns } = collectRoutesFromDisk();

describe('Phase 4 comprehensive anti-slop, accessibility & link-integrity audit', () => {
	it('discovers all expected 10+ IA routes on disk', () => {
		expect(files.length).toBeGreaterThan(30);
		const missingRoutes = EXPECTED_IA_ROUTES.filter((route) => !exactRoutes.has(route));
		expect(missingRoutes, `Missing +page.svelte routes: ${missingRoutes.join(', ')}`).toEqual([]);
	});

	it('contains zero banned/slop words or template leftovers across src/', () => {
		const rules: Array<{ label: string; regex: RegExp }> = [
			{ label: 'synergy', regex: /\bsynergy\b/gi },
			{ label: 'elevate', regex: /\belevate\b/gi },
			{ label: 'game-changer', regex: /\bgame-changer\b/gi },
			{ label: 'seamless', regex: /\bseamless\b/gi },
			{
				label: 'How To Create A Trading Account',
				regex: /How To Create A Trading Account/gi
			},
			{ label: 'David James', regex: /\bDavid James\b/gi },
			{ label: 'This is the heading', regex: /This is the heading/gi },
			{
				label: 'Launch edition covering key updates and initiatives',
				regex: /Launch edition covering key updates and initiatives/gi
			}
		];

		const violations: string[] = [];
		for (const file of files) {
			for (const rule of rules) {
				rule.regex.lastIndex = 0;
				for (const match of file.stripped.matchAll(rule.regex)) {
					const idx = match.index ?? 0;
					const line = getLineNumber(file.stripped, idx);
					violations.push(
						`${file.relPath}:${line} [${rule.label}] -> ${snippetAt(file.stripped, idx)}`
					);
				}
			}
		}

		expect(violations).toEqual([]);
	});

	it('contains zero generic CTA labels in <a>/<Button> elements or label/ctaLabel/cta literals', () => {
		const genericCtaRegex = /\b(learn more|read more|click here|explore more)\b/gi;
		const propLiteralRegex = /\b(?:ctaLabel|cta|label)\s*[:=]\s*(['"`])((?:\\.|(?!\1).)*)\1/g;
		const violations: string[] = [];

		for (const file of files) {
			if (file.relPath.endsWith('.svelte')) {
				for (const tag of extractOpeningTags(file.raw)) {
					if (tag.name === 'a' || tag.name === 'Button') {
						const inner = extractElementInnerText(file.stripped, tag);
						genericCtaRegex.lastIndex = 0;
						if (genericCtaRegex.test(inner)) {
							const line = getLineNumber(file.stripped, tag.index);
							violations.push(
								`${file.relPath}:${line} [generic <${tag.name}> CTA] -> "${inner.slice(0, 100)}"`
							);
						}
					}
				}
			}

			propLiteralRegex.lastIndex = 0;
			for (const match of file.stripped.matchAll(propLiteralRegex)) {
				const value = match[2];
				genericCtaRegex.lastIndex = 0;
				if (genericCtaRegex.test(value)) {
					const idx = match.index ?? 0;
					const line = getLineNumber(file.stripped, idx);
					violations.push(
						`${file.relPath}:${line} [generic CTA prop] -> ${snippetAt(file.stripped, idx)}`
					);
				}
			}
		}

		expect(violations).toEqual([]);
	});

	it('contains zero [X], [CIN], [80G], or [12A] placeholder tokens', () => {
		const placeholderRegex = /\[X\]|\[\s*CIN\s*\]|\[\s*80G\s*\]|\[\s*12A\s*\]/gi;
		const violations: string[] = [];

		for (const file of files) {
			placeholderRegex.lastIndex = 0;
			for (const match of file.raw.matchAll(placeholderRegex)) {
				const idx = match.index ?? 0;
				const line = getLineNumber(file.raw, idx);
				violations.push(
					`${file.relPath}:${line} [placeholder ${match[0]}] -> ${snippetAt(file.raw, idx)}`
				);
			}
		}

		expect(violations).toEqual([]);
	});

	it('contains zero expired AWS S3 or CloudFront presigned URLs', () => {
		const s3Regex =
			/X-Amz-Signature|X-Amz-Expires|Expires=|amazonaws\.com|d1wqtxts1xzle7\.cloudfront\.net/gi;
		const violations: string[] = [];

		for (const file of files) {
			s3Regex.lastIndex = 0;
			for (const match of file.raw.matchAll(s3Regex)) {
				const idx = match.index ?? 0;
				const line = getLineNumber(file.raw, idx);
				violations.push(
					`${file.relPath}:${line} [expired/presigned URL token ${match[0]}] -> ${snippetAt(file.raw, idx)}`
				);
			}
		}

		expect(violations).toEqual([]);
	});

	it('contains zero dead links, wrong phone links, banned asset extensions, narrow NBSP, or legacy logo paths', () => {
		const rules: Array<{ label: string; regex: RegExp; checkRaw?: boolean }> = [
			{ label: 'dead href="#"', regex: /\bhref\s*=\s*["']#["']/gi },
			{ label: 'empty href=""', regex: /\bhref\s*=\s*["']["']/gi },
			{
				label: 'wrong phone tel:7738088699',
				regex: /tel:\+?91[\s-]?7738[\s-]?088[\s-]?699/gi
			},
			{ label: '.mp4 asset reference', regex: /\.mp4\b/gi },
			{ label: '.mov asset reference', regex: /\.mov\b/gi },
			{ label: '.heic asset reference', regex: /\.heic\b/gi },
			{ label: '.DS_Store reference', regex: /\.DS_Store/gi },
			{ label: 'narrow no-break space U+202F', regex: /\u202f/g, checkRaw: true },
			{ label: 'legacy assets/images/logo/ path', regex: /assets\/images\/logo\//gi }
		];

		const violations: string[] = [];
		for (const file of files) {
			const sanitizedStripped = file.stripped
				.split(/\r?\n/)
				.map((line) => (DEFENSIVE_BLOCKLIST_LINE_REGEX.test(line) ? '' : line))
				.join('\n');

			for (const rule of rules) {
				const target = rule.checkRaw ? file.raw : sanitizedStripped;
				rule.regex.lastIndex = 0;
				for (const match of target.matchAll(rule.regex)) {
					const idx = match.index ?? 0;
					const line = getLineNumber(target, idx);
					violations.push(
						`${file.relPath}:${line} [${rule.label}] -> ${snippetAt(target, idx)}`
					);
				}
			}
		}

		expect(violations).toEqual([]);
	});

	it('enforces WCAG Saffron contrast (no white text on Action Saffron background)', () => {
		const saffronBgRegex = /bg-(?:\[var\(--cre-saffron-500\)\]|cre-saffron-500)\b/;
		const whiteTextRegex = /\btext-white\b/;
		const violations: string[] = [];

		for (const file of files) {
			if (file.relPath.endsWith('.svelte')) {
				for (const tag of extractOpeningTags(file.raw)) {
					const classAttrMatches = [
						...tag.raw.matchAll(/\bclass\s*=\s*(?:"([^"]*)"|'([^']*)'|\{([\s\S]*?)\})/g)
					];
					for (const match of classAttrMatches) {
						const cls = match[1] ?? match[2] ?? match[3] ?? '';
						if (saffronBgRegex.test(cls) && whiteTextRegex.test(cls)) {
							const line = getLineNumber(file.stripped, tag.index);
							violations.push(
								`${file.relPath}:${line} [white-on-Saffron contrast violation] -> ${cls.slice(0, 120)}`
							);
						}
					}
				}
			} else {
				const stringLiterals = file.stripped.matchAll(/(['"`])((?:\\.|(?!\1).)*)\1/g);
				for (const match of stringLiterals) {
					const val = match[2];
					if (saffronBgRegex.test(val) && whiteTextRegex.test(val)) {
						const idx = match.index ?? 0;
						const line = getLineNumber(file.stripped, idx);
						violations.push(
							`${file.relPath}:${line} [white-on-Saffron string] -> ${val.slice(0, 120)}`
						);
					}
				}
			}
		}

		expect(violations).toEqual([]);
	});

	it('validates every internal static href="/..." resolves to a real SvelteKit route', () => {
		const hrefRegex = /\bhref\s*=\s*["'](\/[^"']*)["']/g;
		const violations: string[] = [];

		for (const file of files) {
			hrefRegex.lastIndex = 0;
			for (const match of file.stripped.matchAll(hrefRegex)) {
				const rawHref = match[1];
				if (rawHref.startsWith('//')) continue;
				const cleanPath = rawHref.split(/[?#]/)[0] || '/';
				if (
					cleanPath.startsWith('/media/') ||
					cleanPath.startsWith('/docs/') ||
					cleanPath.startsWith('/brand/')
				) {
					continue;
				}
				const normalized = cleanPath.length > 1 ? cleanPath.replace(/\/+$/, '') : cleanPath;
				const matchesStatic = exactRoutes.has(normalized);
				const matchesDynamic = dynamicPatterns.some((re) => re.test(normalized));
				if (!matchesStatic && !matchesDynamic) {
					const idx = match.index ?? 0;
					const line = getLineNumber(file.stripped, idx);
					violations.push(
						`${file.relPath}:${line} [broken internal route href="${rawHref}"] -> ${snippetAt(file.stripped, idx)}`
					);
				}
			}
		}

		expect(violations).toEqual([]);
	});

	it('validates every /media/..., /docs/..., and /brand/... static asset reference exists on disk', () => {
		const assetRegex = /(['"`])(\/(?:media|docs|brand)\/[^'"`\n\r]+)\1/g;
		const extRegex = /\.[a-z0-9]{2,5}$/i;
		const checked = new Set<string>();
		const violations: string[] = [];

		for (const file of files) {
			assetRegex.lastIndex = 0;
			for (const match of file.stripped.matchAll(assetRegex)) {
				const rawAsset = match[2];
				if (rawAsset.includes('${') || rawAsset.includes('{')) continue;
				const cleanPath = rawAsset.split(/[?#]/)[0];
				if (cleanPath.endsWith('/') || !extRegex.test(cleanPath)) continue;

				let decodedPath: string;
				try {
					decodedPath = decodeURIComponent(cleanPath);
				} catch {
					const idx = match.index ?? 0;
					const line = getLineNumber(file.stripped, idx);
					violations.push(`${file.relPath}:${line} [malformed asset URI "${rawAsset}"]`);
					continue;
				}

				const key = `${file.relPath}::${decodedPath}`;
				if (checked.has(key)) continue;
				checked.add(key);

				const absAsset = path.join(staticDir, decodedPath.replace(/^\/+/, ''));
				if (!fs.existsSync(absAsset)) {
					const idx = match.index ?? 0;
					const line = getLineNumber(file.stripped, idx);
					violations.push(`${file.relPath}:${line} [missing static file "${decodedPath}"]`);
				}
			}
		}

		expect(checked.size).toBeGreaterThan(20);
		expect(violations).toEqual([]);
	});

	it('enforces accessibility hygiene: target="_blank" rel, img alt, iframe title/lazy, h1 per route, named Phase 4 form controls', () => {
		const violations: string[] = [];

		for (const file of files) {
			if (!file.relPath.endsWith('.svelte')) continue;

			const tags = extractOpeningTags(file.raw);
			for (const tag of tags) {
				const line = getLineNumber(file.stripped, tag.index);

				// 1. target="_blank" anchors must include noopener and noreferrer
				if (tag.name === 'a' && /\btarget\s*=\s*["']_blank["']/i.test(tag.raw)) {
					const relMatch = /\brel\s*=\s*["']([^"']*)["']/i.exec(tag.raw);
					const rel = (relMatch?.[1] ?? '').toLowerCase();
					if (!rel.includes('noopener') || !rel.includes('noreferrer')) {
						violations.push(
							`${file.relPath}:${line} [target="_blank" missing noopener/noreferrer] -> ${tag.raw.slice(0, 120)}`
						);
					}
				}

				// 2. All <img> tags must carry an alt= attribute (empty alt="" allowed for decorative images)
				if (tag.name === 'img' && !/\balt\s*=/i.test(tag.raw)) {
					violations.push(
						`${file.relPath}:${line} [<img> missing alt attribute] -> ${tag.raw.slice(0, 120)}`
					);
				}

				// 3. All <iframe> tags must carry title= and loading="lazy"
				if (tag.name === 'iframe') {
					if (!/\btitle\s*=/i.test(tag.raw)) {
						violations.push(
							`${file.relPath}:${line} [<iframe> missing title attribute] -> ${tag.raw.slice(0, 120)}`
						);
					}
					if (!/\bloading\s*=\s*["']lazy["']/i.test(tag.raw)) {
						violations.push(
							`${file.relPath}:${line} [<iframe> missing loading="lazy"] -> ${tag.raw.slice(0, 120)}`
						);
					}
				}

				// 4. Phase 4 form controls (excluding type="hidden") must have a name= attribute
				const inPhase4Forms = PHASE4_FORM_DIRS.some((dir) =>
					file.absPath.startsWith(dir + path.sep)
				);
				if (
					inPhase4Forms &&
					(tag.name === 'input' || tag.name === 'select' || tag.name === 'textarea')
				) {
					const isHidden = /\btype\s*=\s*["']hidden["']/i.test(tag.raw);
					const hasNameAttr = /\bname\s*=|\{name\}/.test(tag.raw);
					if (!isHidden && !hasNameAttr) {
						violations.push(
							`${file.relPath}:${line} [Phase 4 <${tag.name}> missing name attribute] -> ${tag.raw.slice(0, 120)}`
						);
					}
				}
			}
		}

		// 5. Every +page.svelte route must render a semantic <h1> (directly or via an imported section component)
		for (const page of pageFiles) {
			if (!pageTreeHasH1(page.absPath, page.raw)) {
				violations.push(`${page.relPath}:1 [route missing semantic <h1>]`);
			}
		}

		expect(violations).toEqual([]);
	});
});
