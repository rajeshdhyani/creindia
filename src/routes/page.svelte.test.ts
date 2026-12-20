import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { PageData } from './$types';
import { load } from './+page';
import Page from './+page.svelte';

function getPageData(): PageData {
	return load({} as Parameters<typeof load>[0]) as PageData;
}

class MockIntersectionObserver implements IntersectionObserver {
	readonly root: Element | Document | null = null;
	readonly rootMargin: string = '';
	readonly thresholds: ReadonlyArray<number> = [];
	observe = vi.fn();
	unobserve = vi.fn();
	disconnect = vi.fn();
	takeRecords = vi.fn(() => [] as IntersectionObserverEntry[]);
}

describe('+page.svelte (Flagship 9-Section Homepage)', () => {
	beforeEach(() => {
		vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
		vi.stubGlobal(
			'matchMedia',
			vi.fn((query: string) => ({
				matches: false,
				media: query,
				onchange: null,
				addListener: vi.fn(),
				removeListener: vi.fn(),
				addEventListener: vi.fn(),
				removeEventListener: vi.fn(),
				dispatchEvent: vi.fn()
			}))
		);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		document.head.querySelectorAll('script[type="application/ld+json"]').forEach((el) => el.remove());
	});

	it('renders valid SEO head tags and Organization JSON-LD for JH CREIndia Foundation', () => {
		render(Page, { data: getPageData() });

		expect(document.title).toContain('CREIndia');
		expect(document.title).toContain('JH CREIndia Foundation');

		const canonical = document.head.querySelector('link[rel="canonical"]');
		expect(canonical).toHaveAttribute('href', 'https://CREIndia.org/');

		const description = document.head.querySelector('meta[name="description"]');
		expect(description?.getAttribute('content')).toContain('JH CREIndia Foundation');

		const ogTitle = document.head.querySelector('meta[property="og:title"]');
		expect(ogTitle?.getAttribute('content')).toContain('Stopping rabies at the source');

		const ogType = document.head.querySelector('meta[property="og:type"]');
		expect(ogType).toHaveAttribute('content', 'website');

		const ogUrl = document.head.querySelector('meta[property="og:url"]');
		expect(ogUrl).toHaveAttribute('content', 'https://CREIndia.org/');

		const jsonLdEl = document.head.querySelector('script[type="application/ld+json"]');
		expect(jsonLdEl).not.toBeNull();
		const parsed = JSON.parse(jsonLdEl?.textContent ?? '{}');
		expect(parsed['@context']).toBe('https://schema.org');
		expect(parsed['@type']).toEqual(expect.arrayContaining(['NGO', 'Organization']));
		expect(parsed.name).toBe('JH CREIndia Foundation');
		expect(parsed.alternateName).toBe('CREIndia');
		expect(parsed.url).toBe('https://CREIndia.org');
		expect(parsed.email).toBe('info@CREIndia.org');
		expect(parsed.telephone).toBe('+919181936406');
		expect(parsed.sameAs).toHaveLength(4);
	});

	it('renders the documentary hero with single h1, proof text, and Saffron Donate CTA', () => {
		const { container } = render(Page, { data: getPageData() });

		const headings = screen.getAllByRole('heading', { level: 1 });
		expect(headings).toHaveLength(1);
		expect(headings[0]).toHaveTextContent(/Stopping rabies at the source/i);

		const hero = container.querySelector('section[aria-labelledby="hero-heading"]') as HTMLElement;
		expect(hero).not.toBeNull();
		expect(hero).toHaveClass('bg-[var(--cre-bg-subtle)]');
		expect(hero.className).not.toContain('cre-navy-950');
		expect(hero.querySelector('.absolute.inset-0')).toBeNull();
		const heroScope = within(hero);

		expect(
			heroScope.getByRole('img', { name: /free-roaming dogs resting along a hillside/i })
		).toHaveClass('object-cover');
		expect(heroScope.getByText(/Section 8 Non-Profit/i)).toBeInTheDocument();
		expect(heroScope.getByText(/DBT Wellcome Trust India Alliance/i)).toBeInTheDocument();

		const donateLink = heroScope.getByRole('link', { name: 'Donate to the mission' });
		expect(donateLink).toHaveAttribute('href', '/donate');
		expect(donateLink.className).toContain('bg-[var(--cre-saffron-500)]');
		expect(donateLink.className).toContain('text-[var(--cre-ink-900)]');
		expect(donateLink.className).not.toContain('text-white');

		const partnerLink = heroScope.getByRole('link', { name: 'Partner with us' });
		expect(partnerLink).toHaveAttribute('href', '/get-involved#partner');
		expect(partnerLink.className).toContain('text-[var(--cre-text-brand)]');
	});

	it('renders verified impact metrics band with zero placeholders', () => {
		const { container } = render(Page, { data: getPageData() });
		const metricsBand = container.querySelector('#impact-metrics') as HTMLElement;
		expect(metricsBand).not.toBeNull();
		const scope = within(metricsBand);

		expect(
			scope.getByRole('heading', { level: 2, name: 'Real numbers. Real lives protected.' })
		).toBeInTheDocument();

		for (const figure of ['1,325', '9,523', '51', '4', '63']) {
			expect(scope.getByText(figure)).toBeInTheDocument();
		}

		const exploreLink = scope.getByRole('link', { name: /Explore verified impact/i });
		expect(exploreLink).toHaveAttribute('href', '/impact');
		expect(metricsBand.textContent).not.toContain('[X]');
	});

	it('renders mission credentials split with institutional proof and documentary photo', () => {
		const { container } = render(Page, { data: getPageData() });
		const mission = container.querySelector('#mission') as HTMLElement;
		expect(mission).not.toBeNull();

		expect(mission.textContent).toContain('JH CREIndia Foundation');
		expect(mission.textContent).toMatch(/Indian Institute of Technology Guwahati|IIT Guwahati/i);
		expect(mission.textContent).toContain('DBT Wellcome Trust India Alliance');
		expect(mission.textContent).toContain('Tracking Tails');

		const img = mission.querySelector('img');
		expect(img).not.toBeNull();
		expect(img?.getAttribute('alt')?.trim().length).toBeGreaterThan(10);
	});

	it('renders exact 6 canonical programme links inside the What We Do grid', () => {
		const { container } = render(Page, { data: getPageData() });
		const programmesSection = container.querySelector('#what-we-do') as HTMLElement;
		expect(programmesSection).not.toBeNull();

		const workSlugLinks = Array.from(programmesSection.querySelectorAll('a')).filter((link) =>
			/^\/work\/[a-z0-9-]+$/.test(link.getAttribute('href') ?? '')
		);
		expect(workSlugLinks).toHaveLength(6);

		const hrefs = workSlugLinks.map((link) => link.getAttribute('href'));
		expect(hrefs).toEqual([
			'/work/dog-mediated-rabies',
			'/work/one-health-systems',
			'/work/epidemiology-surveillance',
			'/work/capacity-building',
			'/work/antimicrobial-resistance',
			'/work/community-education-iec'
		]);
	});

	it('renders 5 interactive desktop field chapters and 5 mobile fallback links', async () => {
		render(Page, { data: getPageData() });

		const desktop = screen.getByTestId('field-chapters-desktop');
		const desktopScope = within(desktop);

		const coreDistricts = ['Udalguri', 'Kamrup Metro', 'Panchkula', 'Baramati', 'IIT Guwahati'];
		for (const district of coreDistricts) {
			expect(
				desktopScope.getByRole('button', { name: new RegExp(district, 'i') })
			).toBeInTheDocument();
		}

		const udalguriButton = desktopScope.getByRole('button', { name: /Udalguri/i });
		const panchkulaButton = desktopScope.getByRole('button', { name: /Panchkula/i });
		expect(udalguriButton).toHaveAttribute('aria-current', 'step');
		expect(panchkulaButton).not.toHaveAttribute('aria-current');

		await fireEvent.click(panchkulaButton);
		expect(panchkulaButton).toHaveAttribute('aria-current', 'step');
		expect(udalguriButton).not.toHaveAttribute('aria-current');

		const mobile = screen.getByTestId('field-chapters-mobile');
		const mobileLinks = Array.from(mobile.querySelectorAll('a')).map((a) => a.getAttribute('href'));
		expect(mobileLinks).toEqual([
			'/work/udalguri',
			'/work/kamrup-metro',
			'/work/panchkula',
			'/work/baramati',
			'/work/iit-guwahati'
		]);
	});

	it('renders 3 spotlight cards covering Nature 2026, pub-51 DOI, and The Hindu PDF', () => {
		const { container } = render(Page, { data: getPageData() });
		const spotlight = container.querySelector('#news-spotlight') as HTMLElement;
		expect(spotlight).not.toBeNull();

		const cards = Array.from(spotlight.querySelectorAll('div.grid > a'));
		expect(cards).toHaveLength(3);

		expect(spotlight.textContent).toContain('Nature Conference 2026');
		expect(
			spotlight.querySelector('a[href="https://doi.org/10.1016/j.onehlt.2026.101462"]')
		).not.toBeNull();

		const hinduLink = Array.from(spotlight.querySelectorAll('a')).find(
			(a) =>
				(a.getAttribute('href') ?? '').includes('The Hindu.pdf') &&
				a.textContent?.includes('The Hindu')
		);
		expect(hinduLink).toBeDefined();
	});

	it('renders 5 partner logos and DBT Wellcome Trust India Alliance text credit', () => {
		const { container } = render(Page, { data: getPageData() });
		const collaborators = container.querySelector('#collaborators') as HTMLElement;
		expect(collaborators).not.toBeNull();

		const logos = collaborators.querySelectorAll('img');
		expect(logos).toHaveLength(5);
		for (const logo of logos) {
			expect(logo.getAttribute('alt')?.trim().length).toBeGreaterThan(0);
		}

		expect(collaborators.textContent).toContain('DBT Wellcome Trust India Alliance');
	});

	it('renders Get Involved conversion CTAs and newsletter links', () => {
		const { container } = render(Page, { data: getPageData() });
		const getInvolved = container.querySelector('#get-involved') as HTMLElement;
		expect(getInvolved).not.toBeNull();

		const hrefs = Array.from(getInvolved.querySelectorAll('a')).map((a) => a.getAttribute('href'));
		for (const expectedHref of [
			'/donate',
			'/get-involved#volunteer',
			'/get-involved#partner',
			'/get-involved#newsletter',
			'/resources#newsletters'
		]) {
			expect(hrefs).toContain(expectedHref);
		}
	});

	it('passes structural integrity and anti-slop content gates', () => {
		const { container } = render(Page, { data: getPageData() });

		expect(container.querySelectorAll('main')).toHaveLength(0);

		const badLinks = Array.from(container.querySelectorAll('a')).filter((link) => {
			const href = (link.getAttribute('href') ?? '').trim();
			return href === '#' || href === '';
		});
		expect(badLinks).toHaveLength(0);

		const text = container.textContent ?? '';
		const bannedPatterns: RegExp[] = [
			/\bsynergy\b/i,
			/\belevate\b/i,
			/\bgame-changer\b/i,
			/\bseamless\b/i,
			/\bLearn more\b/i,
			/\bRead more\b/i,
			/\bClick here\b/i,
			/\bstrays?\b/i,
			/Trading Account/i,
			/David James/i,
			/\[X\]/
		];
		for (const pattern of bannedPatterns) {
			expect(text).not.toMatch(pattern);
		}
	});
});
