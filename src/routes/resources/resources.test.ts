import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { beforeEach, describe, expect, it } from 'vitest';
import type { PageData } from './$types';
import { load } from './+page';
import Page from './+page.svelte';

function getPageData(urlStr = 'https://creindia.org/resources'): PageData {
	return load({ url: new URL(urlStr) } as Parameters<typeof load>[0]) as PageData;
}

const BANNED_PATTERNS: readonly RegExp[] = [
	/\bsynergy\b/i,
	/\belevate\b/i,
	/\bgame-changer\b/i,
	/\bseamless\b/i,
	/\bstrays?\b/i,
	/\bLearn more\b/i,
	/\bRead more\b/i,
	/\bClick here\b/i,
	/\[X\]/
];

function assertNoAntiSlopArtifacts(container: HTMLElement) {
	expect(container.querySelectorAll('main')).toHaveLength(0);
	expect(container.querySelectorAll('figcaption')).toHaveLength(0);

	const badLinks = Array.from(container.querySelectorAll('a')).filter((link) => {
		const href = (link.getAttribute('href') ?? '').trim();
		return href === '#' || href === '';
	});
	expect(badLinks).toHaveLength(0);

	const text = container.textContent ?? '';
	for (const pattern of BANNED_PATTERNS) {
		expect(text).not.toMatch(pattern);
	}
}

describe('/resources Knowledge & Publications Hub', () => {
	beforeEach(() => {
		window.history.replaceState(null, '', '/resources');
	});

	it('renders SEO head metadata and single h1 on default Publications tab', () => {
		const { container } = render(Page, { data: getPageData() });

		expect(document.title).toContain('Resources');
		expect(document.title).toContain('CRE India');

		const canonical = document.head.querySelector('link[rel="canonical"]');
		expect(canonical).toHaveAttribute('href', 'https://creindia.org/resources');

		const headings = screen.getAllByRole('heading', { level: 1 });
		expect(headings).toHaveLength(1);
		expect(headings[0]).toHaveTextContent('Knowledge & Resources');

		assertNoAntiSlopArtifacts(container);
	});

	it('renders all 51 peer-reviewed publications with permanent HTTPS links only', () => {
		const { container } = render(Page, { data: getPageData() });
		const panel = screen.getByRole('tabpanel');
		const panelScope = within(panel);

		const liveCount = panel.querySelector('[aria-live="polite"]');
		expect(liveCount?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
			'Showing 51 of 51 peer-reviewed publications'
		);

		const pubLinks = panelScope.getAllByRole('link', { name: /Read journal article/i });
		expect(pubLinks).toHaveLength(51);

		for (const link of pubLinks) {
			const href = (link.getAttribute('href') ?? '').trim();
			expect(href).toMatch(/^https:\/\//);
			expect(href).not.toBe('');
			expect(href).not.toMatch(/amazonaws\.com/i);
			expect(href).not.toMatch(/cloudfront\.net/i);
			expect(href).not.toMatch(/X-Amz-Expires=/i);
			expect(href).not.toMatch(/[?&]Expires=/i);
			expect(link).toHaveAttribute('target', '_blank');
			expect(link).toHaveAttribute('rel', 'noopener noreferrer');
		}

		assertNoAntiSlopArtifacts(container);
	});

	it('filters publications by search query, year, and topic and resets cleanly', async () => {
		render(Page, { data: getPageData() });
		const panel = screen.getByRole('tabpanel');
		const panelScope = within(panel);

		const searchInput = panelScope.getByLabelText(/Search publications/i);
		await fireEvent.input(searchInput, { target: { value: 'guwahati' } });

		const guwahatiLinks = panelScope.getAllByRole('link', { name: /Read journal article/i });
		expect(guwahatiLinks.length).toBeGreaterThan(0);
		expect(guwahatiLinks.length).toBeLessThan(51);

		await fireEvent.input(searchInput, { target: { value: 'tea-estate' } });
		const teaEstateLinks = panelScope.getAllByRole('link', { name: /Read journal article/i });
		expect(teaEstateLinks.length).toBeGreaterThan(0);
		expect(teaEstateLinks.length).toBeLessThan(51);

		await fireEvent.click(panelScope.getByRole('button', { name: 'Reset filters' }));
		expect(panelScope.getAllByRole('link', { name: /Read journal article/i })).toHaveLength(51);

		const yearSelect = panelScope.getByLabelText(/^Year$/i);
		await fireEvent.change(yearSelect, { target: { value: '2026' } });
		const pub2026Links = panelScope.getAllByRole('link', { name: /Read journal article/i });
		expect(pub2026Links).toHaveLength(6);

		const topicSelect = panelScope.getByLabelText(/^Topic$/i);
		await fireEvent.change(topicSelect, { target: { value: 'dog-ecology' } });
		expect(panelScope.getAllByRole('link', { name: /Read journal article/i })).toHaveLength(1);

		await fireEvent.click(panelScope.getByRole('button', { name: 'Reset filters' }));
		expect(panelScope.getAllByRole('link', { name: /Read journal article/i })).toHaveLength(51);
	});

	it('switches to Newsletters & Reports tab with 4 verified newsletters, 3 reports, and The Hindu PDF', async () => {
		const { container } = render(Page, { data: getPageData() });
		await fireEvent.click(screen.getByRole('tab', { name: /Newsletters & Reports/i }));

		const panel = screen.getByRole('tabpanel');
		const panelScope = within(panel);

		const newsletterTimes = Array.from(panel.querySelectorAll('#newsletters time')).map((el) =>
			el.textContent?.trim()
		);
		expect(newsletterTimes).toEqual(['15 August 2025', 'April 2026', 'July 2026', 'September 2026']);
		for (const expectedDate of ['August 2025', 'April 2026', 'July 2026', 'September 2026']) {
			expect(panel.textContent).toContain(expectedDate);
		}
		expect(panel.textContent).not.toContain('Launch edition covering key updates');
		expect(newsletterTimes.join(' ')).not.toContain('June 2025');

		const newsletterLinks = panelScope.getAllByRole('link', { name: /Download issue PDF/i });
		expect(newsletterLinks).toHaveLength(4);
		for (const link of newsletterLinks) {
			expect(link.getAttribute('href')).toMatch(/\.pdf$/i);
		}

		const reportLinks = panelScope.getAllByRole('link', { name: /Download report PDF/i });
		expect(reportLinks).toHaveLength(3);
		for (const link of reportLinks) {
			expect(link.getAttribute('href')).toMatch(/\.pdf$/i);
		}

		const pressLinks = panelScope.getAllByRole('link', { name: /Read press PDF/i });
		expect(pressLinks).toHaveLength(1);
		expect(pressLinks[0].getAttribute('href')).toContain('The Hindu.pdf');
		expect(pressLinks[0].getAttribute('href')).toMatch(/\.pdf$/i);

		assertNoAntiSlopArtifacts(container);
	});

	it('switches to Echoes Stories tab with 7 stories and Escape-closable reader modal', async () => {
		const { container } = render(Page, { data: getPageData() });
		await fireEvent.click(screen.getByRole('tab', { name: /Echoes Stories/i }));

		const panel = screen.getByRole('tabpanel');
		const panelScope = within(panel);
		const storyButtons = panelScope.getAllByRole('button', { name: 'Read field story' });
		expect(storyButtons).toHaveLength(7);

		await fireEvent.click(storyButtons[0]);
		const dialog = screen.getByRole('dialog');
		expect(dialog).toBeInTheDocument();
		expect(within(dialog).getByRole('img')).toBeInTheDocument();

		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

		assertNoAntiSlopArtifacts(container);
	});

	it('switches to IEC Library tab, filters 63 assets by verified language/format, and opens preview modal', async () => {
		const { container } = render(Page, { data: getPageData() });
		await fireEvent.click(screen.getByRole('tab', { name: /IEC Library/i }));

		const panel = screen.getByRole('tabpanel');
		const panelScope = within(panel);

		expect(panelScope.getAllByRole('button', { name: 'Preview asset' })).toHaveLength(63);

		await fireEvent.click(panelScope.getByRole('button', { name: 'English (22)' }));
		expect(panelScope.getAllByRole('button', { name: 'Preview asset' })).toHaveLength(22);

		await fireEvent.click(panelScope.getByRole('button', { name: 'Assamese (22)' }));
		expect(panelScope.getAllByRole('button', { name: 'Preview asset' })).toHaveLength(22);

		await fireEvent.click(panelScope.getByRole('button', { name: 'Bodo (19)' }));
		expect(panelScope.getAllByRole('button', { name: 'Preview asset' })).toHaveLength(19);

		await fireEvent.click(panelScope.getByRole('button', { name: 'Flyers' }));
		expect(panelScope.getByText('No matching IEC materials')).toBeInTheDocument();

		const resetButtons = panelScope.getAllByRole('button', { name: 'Reset filters' });
		expect(resetButtons.length).toBeGreaterThanOrEqual(1);
		await fireEvent.click(resetButtons[resetButtons.length - 1]);
		expect(panelScope.getAllByRole('button', { name: 'Preview asset' })).toHaveLength(63);

		const previewButtons = panelScope.getAllByRole('button', { name: 'Preview asset' });
		await fireEvent.click(previewButtons[0]);
		const dialog = screen.getByRole('dialog');
		expect(dialog).toBeInTheDocument();
		expect(within(dialog).getByRole('img')).toBeInTheDocument();
		expect(within(dialog).getByRole('link', { name: /Download (poster|flyer)/i })).toBeInTheDocument();

		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

		const translationLink = panelScope.getByRole('link', { name: 'Request regional translation' });
		expect(translationLink.getAttribute('href')).toMatch(/^mailto:info@creindia\.org/);

		assertNoAntiSlopArtifacts(container);
	});

	it('honors ?tab=iec and ?tab=reports deep links and ArrowRight keyboard switching', async () => {
		const iecData = getPageData('https://creindia.org/resources?tab=iec');
		expect(iecData.initialTab).toBe('iec');

		const { unmount } = render(Page, { data: iecData });
		const iecTab = screen.getByRole('tab', { name: /IEC Library/i });
		expect(iecTab).toHaveAttribute('aria-selected', 'true');
		expect(screen.getAllByRole('button', { name: 'Preview asset' })).toHaveLength(63);
		unmount();

		const reportsData = getPageData('https://creindia.org/resources?tab=reports');
		expect(reportsData.initialTab).toBe('reports');
		expect(reportsData.scrollTarget).toBe('reports');

		render(Page, { data: reportsData });
		const docsTab = screen.getByRole('tab', { name: /Newsletters & Reports/i });
		expect(docsTab).toHaveAttribute('aria-selected', 'true');

		await fireEvent.keyDown(docsTab, { key: 'ArrowRight' });
		const echoesTab = screen.getByRole('tab', { name: /Echoes Stories/i });
		expect(echoesTab).toHaveAttribute('aria-selected', 'true');
	});
});
