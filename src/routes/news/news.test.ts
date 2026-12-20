import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import type { PageData } from './$types';
import { load } from './+page';
import Page from './+page.svelte';
import { BRIJESH_SOLANKI_ARTICLE, NewsDispatches } from '$lib/components/news';
import { BLOG_POSTS, NEWS_EVENTS } from '$lib/data/news';

function getPageData(): PageData {
	return load({} as Parameters<typeof load>[0]) as PageData;
}

describe('/news route and NewsDispatches', () => {
	it('renders SEO head metadata, single h1, spotlights, and verified The Hindu PDF link', () => {
		const { container } = render(Page, { data: getPageData() });

		expect(document.title).toContain('News, Conferences & Field Dispatches');
		expect(document.title).toContain('CRE India');

		const canonical = document.head.querySelector('link[rel="canonical"]');
		expect(canonical).toHaveAttribute('href', 'https://CREIndia.org/news');

		const ogUrl = document.head.querySelector('meta[property="og:url"]');
		expect(ogUrl).toHaveAttribute('content', 'https://CREIndia.org/news');

		const h1s = screen.getAllByRole('heading', { level: 1 });
		expect(h1s).toHaveLength(1);
		expect(h1s[0]).toHaveTextContent('News & Field Dispatches');

		const text = container.textContent ?? '';
		for (const requiredMilestone of [
			'Nature Conference 2026',
			'International Wildlife Ecology Conference (IWEC) 2026',
			'Rabies in Borneo (RIB 2025)',
			'ENTRVST',
			'World Veterinary Congress 2026',
			'ISVEE 17',
			'The Hindu'
		]) {
			expect(text).toContain(requiredMilestone);
		}

		const hinduLinks = screen.getAllByRole('link', { name: 'Read press PDF' });
		expect(hinduLinks.length).toBeGreaterThanOrEqual(2);
		for (const link of hinduLinks) {
			const href = link.getAttribute('href') ?? '';
			expect(href.startsWith('/docs/')).toBe(true);
			expect(href.endsWith('.pdf')).toBe(true);
			expect(href).toContain('The Hindu.pdf');
		}
	});

	it('renders all 3 newsletter field essay authors and valid newsletter PDF links', () => {
		const { container } = render(Page, { data: getPageData() });
		const archive = container.querySelector('#archive') as HTMLElement;
		expect(archive).not.toBeNull();
		const scope = within(archive);

		for (const author of ['Ganesh Daimary', 'Dr. Dilwar Hussain', 'Dr. Aishwarya Shetty']) {
			expect(scope.getByText(new RegExp(author, 'i'))).toBeInTheDocument();
		}

		const downloadLinks = scope.getAllByRole('link', { name: 'Download issue PDF' });
		expect(downloadLinks).toHaveLength(3);
		for (const link of downloadLinks) {
			const href = link.getAttribute('href') ?? '';
			expect(href.startsWith('/docs/Newsletter/')).toBe(true);
			expect(href.endsWith('.pdf')).toBe(true);
		}
	});

	it('filters across all category tabs, supports arrow keys, searches, and resets empty state', async () => {
		render(NewsDispatches, {
			items: NEWS_EVENTS,
			fieldEssays: BLOG_POSTS,
			featuredArticle: BRIJESH_SOLANKI_ARTICLE
		});

		const tablist = screen.getByRole('tablist', { name: 'Filter news and field dispatches' });
		const allTab = within(tablist).getByRole('tab', { name: /All/i });
		const confTab = within(tablist).getByRole('tab', { name: /Conferences/i });
		const workshopsTab = within(tablist).getByRole('tab', { name: /Workshops & Training/i });
		const partnershipsTab = within(tablist).getByRole('tab', { name: /Partnerships & Media/i });
		const dispatchesTab = within(tablist).getByRole('tab', { name: /Field Dispatches/i });

		expect(allTab).toHaveAttribute('aria-selected', 'true');
		expect(allTab).toHaveTextContent('26');
		expect(confTab).toHaveTextContent('9');
		expect(workshopsTab).toHaveTextContent('9');
		expect(partnershipsTab).toHaveTextContent('4');
		expect(dispatchesTab).toHaveTextContent('4');
		expect(screen.getByText('Showing 26 of 26 entries')).toBeInTheDocument();

		// Keyboard navigation: ArrowRight moves from All -> Conferences
		allTab.focus();
		await fireEvent.keyDown(allTab, { key: 'ArrowRight' });
		expect(confTab).toHaveAttribute('aria-selected', 'true');
		expect(screen.getByText('Showing 9 of 26 entries')).toBeInTheDocument();
		expect(screen.getByText(/Nature Conference 2026/i)).toBeInTheDocument();
		expect(screen.queryByText(/Ganesh Daimary/i)).not.toBeInTheDocument();

		// Switch to Workshops & Training
		await fireEvent.click(workshopsTab);
		expect(workshopsTab).toHaveAttribute('aria-selected', 'true');
		expect(screen.getByText('Showing 9 of 26 entries')).toBeInTheDocument();
		expect(screen.getByText(/Systematic Review and Meta-Analysis/i)).toBeInTheDocument();

		// Switch to Partnerships & Media
		await fireEvent.click(partnershipsTab);
		expect(partnershipsTab).toHaveAttribute('aria-selected', 'true');
		expect(screen.getByText('Showing 4 of 26 entries')).toBeInTheDocument();
		expect(screen.getByText(/Meghalaya Rabies Elimination Partnership/i)).toBeInTheDocument();

		// Switch to Field Dispatches
		await fireEvent.click(dispatchesTab);
		expect(dispatchesTab).toHaveAttribute('aria-selected', 'true');
		expect(screen.getByText('Showing 4 of 26 entries')).toBeInTheDocument();
		expect(screen.getByText(/A Bite Too Late/i)).toBeInTheDocument();

		// ArrowLeft wraps cleanly from Field Dispatches -> Partnerships & Media
		await fireEvent.keyDown(dispatchesTab, { key: 'ArrowLeft' });
		expect(partnershipsTab).toHaveAttribute('aria-selected', 'true');

		// Switch back to All and test search narrowing + empty state recovery
		await fireEvent.click(allTab);
		const searchInput = screen.getByRole('searchbox', { name: 'Search timeline and essays' });

		await fireEvent.input(searchInput, { target: { value: 'Tokyo' } });
		expect(screen.getByText('Showing 1 of 26 entries')).toBeInTheDocument();
		expect(screen.getByText(/World Veterinary Congress 2026/i)).toBeInTheDocument();

		await fireEvent.input(searchInput, { target: { value: 'nonexistent-query-xyz' } });
		expect(screen.getByText('No matching entries found')).toBeInTheDocument();
		const resetBtn = screen.getByRole('button', { name: 'Reset news filters' });
		await fireEvent.click(resetBtn);
		expect(screen.getByText('Showing 26 of 26 entries')).toBeInTheDocument();
		expect(searchInput).toHaveValue('');
	});

	it('opens the accessible Escape-closable Modal reader for A Bite Too Late', async () => {
		render(Page, { data: getPageData() });

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

		const openBtn = screen.getByRole('button', { name: 'Read full article' });
		await fireEvent.click(openBtn);

		const dialog = screen.getByRole('dialog');
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(dialog.textContent).toContain('Brijesh Solanki');
		expect(dialog.textContent).toContain('15 minutes');
		expect(dialog.textContent).toContain('Dr. Parimala Mohanty');

		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	it('opens the same Modal reader from the NewsDispatches card button', async () => {
		render(NewsDispatches, {
			items: NEWS_EVENTS,
			fieldEssays: BLOG_POSTS,
			featuredArticle: BRIJESH_SOLANKI_ARTICLE
		});

		const cardOpenBtn = screen.getByRole('button', { name: 'Read dispatch' });
		await fireEvent.click(cardOpenBtn);

		const dialog = screen.getByRole('dialog');
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(dialog.textContent).toContain('From Collar to Classroom');

		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	it('renders cross-links and passes anti-slop, caption, and Saffron contrast gates', () => {
		const { container } = render(Page, { data: getPageData() });

		expect(container.querySelectorAll('main')).toHaveLength(0);
		expect(container.querySelectorAll('figcaption')).toHaveLength(0);

		const crosslinks = container.querySelector('#resources-crosslinks') as HTMLElement;
		const crossScope = within(crosslinks);
		expect(
			crossScope.getByRole('link', { name: 'Download Views & Voices PDFs' })
		).toHaveAttribute('href', '/resources?tab=newsletters');
		expect(crossScope.getByRole('link', { name: /Explore 51 publications/i })).toHaveAttribute(
			'href',
			'/resources?tab=publications'
		);

		const donateLink = crossScope.getByRole('link', { name: 'Donate to the mission' });
		expect(donateLink).toHaveAttribute('href', '/donate');
		expect(donateLink.className).toContain('bg-[var(--cre-saffron-500)]');
		expect(donateLink.className).toContain('text-[var(--cre-ink-900)]');
		expect(donateLink.className).not.toContain('text-white');

		const badLinks = Array.from(container.querySelectorAll('a')).filter((link) => {
			const href = (link.getAttribute('href') ?? '').trim();
			return href === '#' || href === '';
		});
		expect(badLinks).toHaveLength(0);

		const combinedText = [
			container.textContent ?? '',
			BRIJESH_SOLANKI_ARTICLE.summary,
			BRIJESH_SOLANKI_ARTICLE.publicHealthTakeaway,
			...BRIJESH_SOLANKI_ARTICLE.sections.flatMap((s) => [s.heading ?? '', ...s.paragraphs])
		].join(' ');

		const bannedPatterns: RegExp[] = [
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
		for (const pattern of bannedPatterns) {
			expect(combinedText).not.toMatch(pattern);
		}
	});
});
