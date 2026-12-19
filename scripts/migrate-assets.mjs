/**
 * CRE India — Deterministic Asset Migration Script
 *
 * Copy-only script that migrates:
 *   1. The 6 official v2.0 C-monogram SVGs from .gsd/reference/brand/logos/ -> new-site/static/brand/logos/
 *   2. Curated active media from assets/images/ -> new-site/static/media/
 *      (excluding .DS_Store, .heic/.HEIC, logo/ legacy v1 logo, and gif/ obsolete marquee GIFs)
 *   3. Dog profile screenshots from img/Dog_1/ -> new-site/static/media/dog-1/
 *      (strictly excluding unused stock template photos in img/ root)
 *   4. All PDFs & cover JPGs from assets/pdf/ (Newsletter/, report/, doc/) -> new-site/static/docs/
 *
 * Never modifies or deletes legacy files. Normalizes U+202F narrow no-break spaces
 * to "-" and trims stray leading/trailing whitespace on path segments.
 * Hard-fails on any source path containing assets/video or ending in .mp4/.mov/.heic/.DS_Store.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, '..', '..');
const STATIC_ROOT = path.join(REPO_ROOT, 'new-site', 'static');

const OFFICIAL_LOGOS = [
	'creindia-logo-horizontal.svg',
	'creindia-logo-primary.svg',
	'creindia-logo-symbol.svg',
	'creindia-logo-symbol-bw.svg',
	'creindia-logo-symbol-on-blue.svg',
	'creindia-logo-motion-endcard.svg'
];

const EXCLUDED_IMAGE_DIRS = new Set(['logo', 'gif']);
const ALLOWED_IMAGE_ROOT_FILES = new Set(['1.png']);
const ALLOWED_PDF_DIRS = ['Newsletter', 'report', 'doc'];

const renamed = [];

function normalizeSegment(segment) {
	const trimmed = segment.trim();
	const normalized = trimmed.replace(/\u202f/g, '-');
	return normalized;
}

function assertSafeSource(srcPath) {
	const posix = srcPath.replace(/\\/g, '/');
	if (posix.includes('assets/video')) {
		throw new Error(`SAFETY GUARD: Refusing to migrate video directory path: ${srcPath}`);
	}
	if (/\.(mp4|mov|heic)$/i.test(posix)) {
		throw new Error(`SAFETY GUARD: Refusing to migrate disallowed file type: ${srcPath}`);
	}
	if (path.basename(srcPath) === '.DS_Store') {
		throw new Error(`SAFETY GUARD: Refusing to migrate .DS_Store file: ${srcPath}`);
	}
}

function copyChecked(srcPath, destPath) {
	assertSafeSource(srcPath);
	fs.mkdirSync(path.dirname(destPath), { recursive: true });
	fs.copyFileSync(srcPath, destPath);
}

function copyDirRecursive(srcDir, destDir, rootLabel) {
	if (!fs.existsSync(srcDir)) {
		throw new Error(`Expected source directory does not exist: ${srcDir}`);
	}
	const entries = fs.readdirSync(srcDir, { withFileTypes: true }).sort((a, b) =>
		a.name.localeCompare(b.name)
	);

	for (const entry of entries) {
		if (entry.name === '.DS_Store' || /\.heic$/i.test(entry.name)) continue;

		const srcPath = path.join(srcDir, entry.name);
		const safeName = normalizeSegment(entry.name);
		const destPath = path.join(destDir, safeName);

		if (safeName !== entry.name) {
			renamed.push({
				from: path.relative(REPO_ROOT, srcPath),
				to: path.relative(REPO_ROOT, destPath)
			});
		}

		if (entry.isDirectory()) {
			copyDirRecursive(srcPath, destPath, rootLabel);
		} else if (entry.isFile()) {
			copyChecked(srcPath, destPath);
		}
	}
}

function summarizeFolder(dirPath) {
	let files = 0;
	let bytes = 0;

	function walk(current) {
		for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
			const full = path.join(current, entry.name);
			if (entry.isDirectory()) {
				walk(full);
			} else if (entry.isFile()) {
				files += 1;
				bytes += fs.statSync(full).size;
			}
		}
	}

	if (fs.existsSync(dirPath)) {
		walk(dirPath);
	}

	return {
		files,
		bytes,
		mb: (bytes / (1024 * 1024)).toFixed(2)
	};
}

function main() {
	// 1. Official v2.0 C-monogram SVG logos
	const logosSrc = path.join(REPO_ROOT, '.gsd', 'reference', 'brand', 'logos');
	const logosDest = path.join(STATIC_ROOT, 'brand', 'logos');
	for (const fileName of OFFICIAL_LOGOS) {
		const src = path.join(logosSrc, fileName);
		if (!fs.existsSync(src)) {
			throw new Error(`Missing official brand SVG logo: ${src}`);
		}
		copyChecked(src, path.join(logosDest, fileName));
	}

	// 2. Curated active legacy media from assets/images/
	const imagesSrc = path.join(REPO_ROOT, 'assets', 'images');
	const mediaDest = path.join(STATIC_ROOT, 'media');
	const imageEntries = fs.readdirSync(imagesSrc, { withFileTypes: true }).sort((a, b) =>
		a.name.localeCompare(b.name)
	);

	for (const entry of imageEntries) {
		if (entry.name === '.DS_Store' || /\.heic$/i.test(entry.name)) continue;

		if (entry.isDirectory()) {
			if (EXCLUDED_IMAGE_DIRS.has(entry.name)) {
				continue;
			}
			const srcSub = path.join(imagesSrc, entry.name);
			const destSub = path.join(mediaDest, normalizeSegment(entry.name));
			if (normalizeSegment(entry.name) !== entry.name) {
				renamed.push({
					from: path.relative(REPO_ROOT, srcSub),
					to: path.relative(REPO_ROOT, destSub)
				});
			}
			copyDirRecursive(srcSub, destSub, 'media');
		} else if (entry.isFile() && ALLOWED_IMAGE_ROOT_FILES.has(entry.name)) {
			copyChecked(
				path.join(imagesSrc, entry.name),
				path.join(mediaDest, normalizeSegment(entry.name))
			);
		}
	}

	// 3. Active dog profile screenshots from img/Dog_1/ -> static/media/dog-1/
	const dogSrc = path.join(REPO_ROOT, 'img', 'Dog_1');
	const dogDest = path.join(mediaDest, 'dog-1');
	copyDirRecursive(dogSrc, dogDest, 'media/dog-1');

	// 4. All PDFs and cover thumbnail JPGs from assets/pdf/ -> static/docs/
	const pdfSrc = path.join(REPO_ROOT, 'assets', 'pdf');
	const docsDest = path.join(STATIC_ROOT, 'docs');
	for (const dirName of ALLOWED_PDF_DIRS) {
		const srcSub = path.join(pdfSrc, dirName);
		if (!fs.existsSync(srcSub)) continue;
		const destSub = path.join(docsDest, normalizeSegment(dirName));
		copyDirRecursive(srcSub, destSub, 'docs');
	}

	// 5. Log normalized/renamed paths
	if (renamed.length > 0) {
		console.log(`Normalized ${renamed.length} filename(s):`);
		for (const item of renamed) {
			console.log(`  ${item.from} -> ${item.to}`);
		}
	}

	// 6. Summary per target folder
	const summary = {
		'static/brand/logos': summarizeFolder(logosDest),
		'static/media': summarizeFolder(mediaDest),
		'static/docs': summarizeFolder(docsDest)
	};

	console.log('\nMigration summary:');
	for (const [label, stats] of Object.entries(summary)) {
		console.log(`  ${label}: ${stats.files} files (${stats.mb} MB)`);
	}
}

main();
