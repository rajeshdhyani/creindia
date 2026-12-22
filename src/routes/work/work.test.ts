import { isHttpError } from '@sveltejs/kit';
import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import type { PageData as WorkPageData } from './$types';
import { load as loadWork } from './+page';
import WorkPage from './+page.svelte';
import type { PageData as DetailPageData } from './[slug]/$types';
import { load as loadDetail } from './[slug]/+page';
import DetailPage from './[slug]/+page.svelte';
import { EnumerationWorkflow } from '$lib/components/work';
import { FIELD_SITES, PROGRAMMES } from '$lib/data';

function getWorkData(): WorkPageData {
	return loadWork({} as Parameters<typeof loadWork>[0]) as WorkPageData;
}

function getDetailData(slug: string): DetailPageData {
	return loadDetail({ params: { slug } } as unknown as Parameters<
		typeof loadDetail
	>[0]) as DetailPageData;
}

const BANNED_CONTENT_PATTERNS: readonly RegExp[] = [
	/\bsynergy\b/i,
	/\belevate\b/i,
	/\bgame-changer\b/i,
	/\bseamless\b/i,
	/\bstrays?\b/i,
	/\blearn more\b/i,
	/\bread more\b/i,
	/\bclick here\b/i,
	/\[X\]/,
	/This is the heading/i
];

function assertCleanMarkup(container: HTMLElement) {
	const text = container.textContent ?? '';
	for (const pattern of BANNED_CONTENT_PATTERNS) {
		expect(text).not.toMatch(pattern);
	}
	expect(container.querySelectorAll('figcaption')).toHaveLength(0);
	expect(container.querySelectorAll('main')).toHaveLength(0);
	expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0);

	const images = Array.from(container.querySelectorAll('img'));
	for (const img of images) {
		const src = img.getAttribute('src') ?? '';
		expect(src).not.toContain('Find Us/Kamrup Metro/1.jpeg');
		expect(src).not.toContain('\u202f');
	}
}

describe('/work hub page', () => {
	it('renders all 6 programmes, 6 field sites, state filters, and clean SEO metadata', async () => {
		const { container } = render(WorkPage, { data: getWorkData() });

		expect(document.title).toContain('Our Work');
		expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
			'href',
			'https://CREIndia.org/work'
		);
		expect(document.head.querySelector('meta[property="og:title"]')).toBeTruthy();

		const programmesSection = container.querySelector('#programmes') as HTMLElement;
		expect(programmesSection).toBeTruthy();
		for (const programme of PROGRAMMES) {
			expect(within(programmesSection).getByText(programme.title)).toBeInTheDocument();
			const link = programmesSection.querySelector(`a[href="/work/${programme.slug}"]`);
			expect(link).toBeTruthy();
		}
		for (const image of programmesSection.querySelectorAll('img')) {
			expect(image).toHaveClass('h-full', 'w-full', 'object-cover');
			expect(image.parentElement).toHaveClass('aspect-[16/10]');
		}
		const posterFrame = programmesSection
			.querySelector('img[src*="Compassion.jpg"]')
			?.parentElement;
		expect(posterFrame).toHaveClass('aspect-[16/10]');

		const sitesSection = container.querySelector('#field-sites') as HTMLElement;
		expect(sitesSection).toBeTruthy();
		const expectedSlugs = [
			'udalguri',
			'kamrup-metro',
			'iit-guwahati',
			'panchkula',
			'baramati',
			'meghalaya'
		];
		for (const slug of expectedSlugs) {
			expect(sitesSection.querySelector(`a[href="/work/${slug}"]`)).toBeTruthy();
		}
		expect(FIELD_SITES).toHaveLength(6);
		for (const image of sitesSection.querySelectorAll('img')) {
			expect(image).toHaveClass('h-full', 'w-full', 'object-cover');
			expect(image.parentElement).toHaveClass('aspect-[16/10]');
		}
		const chartFrame = sitesSection.querySelector('img[src*="Panchkula"]')?.parentElement;
		expect(chartFrame).toHaveClass('aspect-[16/10]');

		const filterGroup = within(sitesSection).getByRole('group', {
			name: /Filter field sites by state/i
		});

		await fireEvent.click(within(filterGroup).getByRole('button', { name: 'Assam' }));
		expect(within(sitesSection).getByRole('status')).toHaveTextContent('Showing 3 field sites in Assam');
		expect(sitesSection.querySelector('a[href="/work/udalguri"]')).toBeTruthy();
		expect(sitesSection.querySelector('a[href="/work/kamrup-metro"]')).toBeTruthy();
		expect(sitesSection.querySelector('a[href="/work/iit-guwahati"]')).toBeTruthy();
		expect(sitesSection.querySelector('a[href="/work/panchkula"]')).toBeNull();

		await fireEvent.click(within(filterGroup).getByRole('button', { name: 'Haryana' }));
		expect(within(sitesSection).getByRole('status')).toHaveTextContent('Showing 1 field site in Haryana');
		expect(sitesSection.querySelector('a[href="/work/panchkula"]')).toBeTruthy();
		expect(sitesSection.querySelector('a[href="/work/udalguri"]')).toBeNull();

		await fireEvent.click(within(filterGroup).getByRole('button', { name: 'Maharashtra' }));
		expect(sitesSection.querySelector('a[href="/work/baramati"]')).toBeTruthy();
		expect(sitesSection.querySelector('a[href="/work/meghalaya"]')).toBeNull();

		await fireEvent.click(within(filterGroup).getByRole('button', { name: 'Meghalaya' }));
		expect(sitesSection.querySelector('a[href="/work/meghalaya"]')).toBeTruthy();
		expect(sitesSection.querySelector('a[href="/work/baramati"]')).toBeNull();

		await fireEvent.click(within(filterGroup).getByRole('button', { name: 'All' }));
		expect(within(sitesSection).getByRole('status')).toHaveTextContent('Showing 6 field sites');

		assertCleanMarkup(container);
	});

	it('links all 4 operational portals and public QR dog verification securely in new tabs', () => {
		const { container } = render(WorkPage, { data: getWorkData() });

		const portalsSection = container.querySelector('#portals') as HTMLElement;
		expect(portalsSection).toBeTruthy();

		const expectedExternalUrls = [
			'https://superadmin.CREIndia.org/login',
			'https://creadmin.CREIndia.org/login',
			'https://orgadmin.CREIndia.org/login',
			'https://dataanalysis.CREIndia.org/login',
			'https://qr.scan.CREIndia.org/'
		];

		for (const url of expectedExternalUrls) {
			const anchor = portalsSection.querySelector(`a[href="${url}"]`);
			expect(anchor, `Expected external link for ${url}`).toBeTruthy();
			expect(anchor).toHaveAttribute('target', '_blank');
			expect(anchor).toHaveAttribute('rel', 'noopener noreferrer');
		}

		const qrImg = within(portalsSection).getByRole('img');
		expect(qrImg.getAttribute('src')).toBe('/media/dog-1/Screenshot 2026-05-13 at 2.35.24-PM.png');
		expect(qrImg.getAttribute('src')).not.toContain('\u202f');
	});
});

describe('EnumerationWorkflow component', () => {
	it('supports step selection, Next step button, ArrowLeft keyboard nav, and step 9 Unique Dog ID', async () => {
		const { container } = render(EnumerationWorkflow);

		const step5Button = screen.getByRole('button', { name: /Step 5:/i });
		await fireEvent.click(step5Button);

		const region = screen.getByRole('region', { name: /Step 5:/i });
		expect(region).toHaveTextContent(/multi-angle photographs/i);
		expect(step5Button).toHaveAttribute('aria-current', 'step');
		expect(step5Button).toHaveAttribute('aria-pressed', 'true');

		await fireEvent.click(screen.getByRole('button', { name: 'Next step' }));
		const step6Button = screen.getByRole('button', { name: /Step 6:/i });
		expect(step6Button).toHaveAttribute('aria-current', 'step');
		expect(screen.getByRole('region', { name: /Step 6:/i })).toHaveTextContent(
			/morphological & demographic metadata/i
		);

		await fireEvent.keyDown(step6Button, { key: 'ArrowLeft' });
		expect(step5Button).toHaveAttribute('aria-current', 'step');
		expect(step5Button).toHaveFocus();
		expect(screen.getByRole('region', { name: /Step 5:/i })).toHaveTextContent(
			/multi-angle photographs/i
		);

		await fireEvent.click(screen.getByRole('button', { name: /Step 9:/i }));
		const step9Region = screen.getByRole('region', { name: /Step 9:/i });
		expect(step9Region).toHaveTextContent(/Unique Dog ID/i);
		expect(step9Region).toHaveTextContent('ASUD02A15');

		assertCleanMarkup(container);
	});
});

describe('/work/[slug] load and detail page', () => {
	it('resolves valid programme and field site slugs and throws HTTP 404 for unknown slugs', () => {
		const programmeResult = getDetailData('dog-mediated-rabies');
		expect(programmeResult.kind).toBe('programme');
		expect(programmeResult.item.slug).toBe('dog-mediated-rabies');

		for (const slug of ['udalguri', 'kamrup-metro', 'panchkula']) {
			const siteResult = getDetailData(slug);
			expect(siteResult.kind).toBe('fieldSite');
			expect(siteResult.item.slug).toBe(slug);
		}

		let caught: unknown;
		try {
			loadDetail({ params: { slug: 'non-existent-slug' } } as unknown as Parameters<
				typeof loadDetail
			>[0]);
		} catch (err) {
			caught = err;
		}
		expect(isHttpError(caught)).toBe(true);
		if (isHttpError(caught)) {
			expect(caught.status).toBe(404);
		}
	});

	it('renders programme and field site detail pages cleanly with breadcrumbs and zero banned artifacts', () => {
		for (const slug of ['dog-mediated-rabies', 'panchkula', 'kamrup-metro', 'udalguri']) {
			const data = getDetailData(slug);
			const { container, unmount } = render(DetailPage, { data });

			const breadcrumb = within(container).getByRole('navigation', { name: 'Breadcrumb' });
			expect(breadcrumb.querySelector('a[href="/work"]')).toBeTruthy();

			expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
				'href',
				`https://CREIndia.org/work/${slug}`
			);

			assertCleanMarkup(container);

			if (slug === 'kamrup-metro') {
				const images = Array.from(container.querySelectorAll('img')).map(
					(img) => img.getAttribute('src') ?? ''
				);
				expect(images.some((src) => src.includes('/media/Find Us/Kamrup Metro/Teacher Workshop/'))).toBe(
					true
				);
			}

			if (slug === 'udalguri') {
				const extLink = container.querySelector(
					'a[href="https://udalguri.assam.gov.in/information-and-services/rabies-elimination-project-iitg"]'
				);
				expect(extLink).toHaveAttribute('target', '_blank');
				expect(extLink).toHaveAttribute('rel', 'noopener noreferrer');
			}

			unmount();
		}
	});

	it('renders detail images at their native proportions and uses the wider image column', () => {
		for (const slug of ['dog-mediated-rabies', 'community-education-iec', 'panchkula']) {
			const { container, unmount } = render(DetailPage, {
				data: getDetailData(slug)
			});
			const image = container.querySelector('img');
			expect(image).toHaveClass('h-auto', 'w-full');
			expect(image?.parentElement?.className).not.toMatch(/aspect-/);
			expect(container.querySelector('.lg\\:col-span-7')).toContainElement(
				image as HTMLImageElement
			);
			unmount();
		}
	});
});
