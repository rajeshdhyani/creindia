import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SITE_ROOT = path.resolve(__dirname, '..');
const VITE_BIN = path.join(SITE_ROOT, 'node_modules', 'vite', 'bin', 'vite.js');

const HOST = '127.0.0.1';
const PORT = 4173;
const ORIGIN = `http://${HOST}:${PORT}`;

const CORE_ROUTES = [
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
];

const yesterdayIso = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);

const ACTION_CHECKS = [
	{
		name: 'donate (default)',
		path: '/donate',
		refPrefix: 'DON-',
		validFields: {
			fullName: 'Ananya Sharma',
			email: 'ananya.sharma@example.org',
			donorType: 'individual',
			amountInr: '2500',
			transactionDate: yesterdayIso,
			utrReference: 'UTR412345678901',
			consent: 'on'
		}
	},
	{
		name: 'get-involved?/volunteer',
		path: '/get-involved?/volunteer',
		refPrefix: 'VOL-',
		validFields: {
			fullName: 'Rohan Das',
			email: 'rohan.das@example.org',
			track: 'field-outreach',
			location: 'Guwahati, Assam',
			availability: 'Weekends from January 2027',
			motivation: 'I would like to assist with community rabies awareness and school outreach drives.',
			consent: 'on'
		}
	},
	{
		name: 'get-involved?/partner',
		path: '/get-involved?/partner',
		refPrefix: 'PTR-',
		validFields: {
			contactName: 'Meera Nair',
			organisation: 'Northeast Health Initiative',
			email: 'meera.nair@example.org',
			partnerType: 'csr',
			focusArea: 'District Rabies Vaccination Drive',
			message: 'We want to explore sponsoring a community vaccination and IEC campaign in Assam.',
			consent: 'on'
		}
	},
	{
		name: 'get-involved?/newsletter',
		path: '/get-involved?/newsletter',
		refPrefix: 'NWS-',
		validFields: {
			firstName: 'Kavita',
			email: 'kavita@example.org',
			interest: 'all',
			consent: 'on'
		}
	},
	{
		name: 'contact (default)',
		path: '/contact',
		refPrefix: 'MSG-',
		validFields: {
			name: 'Vikram Bora',
			email: 'vikram.bora@example.org',
			subject: 'Field programme enquiry',
			message: 'Could you share details on inviting CRE India for a One Health workshop in Assam?',
			consent: 'on'
		}
	}
];

function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(url, maxTries = 40, intervalMs = 250) {
	let lastIssue = 'no response';
	for (let attempt = 1; attempt <= maxTries; attempt += 1) {
		try {
			const res = await fetch(url);
			if (res.status >= 200 && res.status < 500) {
				return;
			}
			lastIssue = `HTTP ${res.status}`;
		} catch (err) {
			lastIssue = err?.cause ? `${err.message} (${err.cause.code ?? err.cause.message})` : String(err);
		}
		await sleep(intervalMs);
	}
	throw new Error(
		`vite preview did not respond at ${url} within ${(maxTries * intervalMs) / 1000}s (last: ${lastIssue})`
	);
}

function stopChild(child) {
	return new Promise((resolve) => {
		if (!child || child.killed || child.exitCode !== null) {
			resolve();
			return;
		}
		const timer = setTimeout(() => {
			try {
				child.kill('SIGKILL');
			} catch {
				// Ignore
			}
			resolve();
		}, 3000);
		child.once('exit', () => {
			clearTimeout(timer);
			resolve();
		});
		child.kill('SIGTERM');
	});
}

async function postForm(actionPath, fields) {
	const body = new URLSearchParams(fields).toString();
	return fetch(`${ORIGIN}${actionPath}`, {
		method: 'POST',
		headers: {
			Origin: ORIGIN,
			Accept: 'text/html',
			'Content-Type': 'application/x-www-form-urlencoded'
		},
		body
	});
}

async function main() {
	let stdoutBuf = '';
	let stderrBuf = '';
	const child = spawn(
		process.execPath,
		[VITE_BIN, 'preview', '--host', HOST, '--port', String(PORT), '--strictPort'],
		{
			cwd: SITE_ROOT,
			stdio: ['ignore', 'pipe', 'pipe']
		}
	);

	child.stdout.on('data', (chunk) => {
		stdoutBuf += chunk.toString();
	});

	child.stderr.on('data', (chunk) => {
		stderrBuf += chunk.toString();
	});

	const getResults = [];
	const postResults = [];
	const failures = [];

	try {
		await waitForServer(`${ORIGIN}/`);

		for (const route of CORE_ROUTES) {
			const res = await fetch(`${ORIGIN}${route}`);
			const contentType = res.headers.get('content-type') ?? '';
			const html = await res.text();
			const bytes = Buffer.byteLength(html, 'utf8');
			const issues = [];

			if (res.status !== 200) issues.push(`expected 200, got ${res.status}`);
			if (!contentType.includes('text/html')) issues.push(`unexpected content-type: ${contentType}`);
			if (html.length <= 1000) issues.push(`HTML too short (${html.length})`);
			if (!html.includes('<main id="main-content"')) issues.push('missing <main id="main-content"');
			if (!/<h1\b/i.test(html)) issues.push('missing <h1>');
			if (html.includes('Internal Error')) issues.push('contains "Internal Error"');
			if (html.includes('How To Create A Trading Account')) {
				issues.push('contains leftover "How To Create A Trading Account"');
			}
			if (html.includes('[X]')) issues.push('contains "[X]" placeholder');

			getResults.push({
				route,
				status: res.status,
				bytes,
				ok: issues.length === 0,
				detail: issues.length === 0 ? 'PASS' : issues.join('; ')
			});

			if (issues.length > 0) {
				failures.push(`GET ${route}: ${issues.join('; ')}`);
			}
		}

		for (const action of ACTION_CHECKS) {
			const invalidRes = await postForm(action.path, {});
			const invalidBody = await invalidRes.text();
			const invalidIssues = [];
			if (invalidRes.status !== 400) {
				invalidIssues.push(`expected 400 on empty POST, got ${invalidRes.status}`);
			}
			if (!/Please\b/i.test(invalidBody)) {
				invalidIssues.push('missing validation error text ("Please...") on empty POST');
			}

			const validRes = await postForm(action.path, action.validFields);
			const validBody = await validRes.text();
			const validIssues = [];
			if (validRes.status !== 200) {
				validIssues.push(`expected 200 on valid POST, got ${validRes.status}`);
			}
			if (!validBody.includes(action.refPrefix)) {
				validIssues.push(`missing reference prefix "${action.refPrefix}" on valid POST`);
			}

			const allIssues = [...invalidIssues, ...validIssues];
			postResults.push({
				action: action.name,
				emptyStatus: invalidRes.status,
				validStatus: validRes.status,
				refPrefix: action.refPrefix,
				ok: allIssues.length === 0,
				detail: allIssues.length === 0 ? `PASS (${action.refPrefix}*)` : allIssues.join('; ')
			});

			if (allIssues.length > 0) {
				failures.push(`POST ${action.name}: ${allIssues.join('; ')}`);
			}
		}
	} catch (err) {
		if (stdoutBuf.trim()) {
			console.error('\nPreview stdout:\n' + stdoutBuf.trim());
		}
		if (stderrBuf.trim()) {
			console.error('\nPreview stderr:\n' + stderrBuf.trim());
		}
		throw err;
	} finally {
		await stopChild(child);
	}

	console.log('\n=== GET Route Verification ===');
	console.table(getResults);

	console.log('\n=== POST Form Action Verification ===');
	console.table(postResults);

	if (failures.length > 0) {
		console.error('\nVerification FAILED:');
		for (const f of failures) {
			console.error(`  - ${f}`);
		}
		if (stderrBuf.trim()) {
			console.error('\nPreview stderr:\n' + stderrBuf.trim());
		}
		process.exit(1);
	}

	console.log(
		`\nAll ${getResults.length} GET routes and ${postResults.length} POST form actions passed.`
	);
}

main().catch((err) => {
	console.error('verify-preview.mjs error:', err);
	process.exit(1);
});
