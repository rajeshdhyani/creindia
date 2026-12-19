import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { describe, expect, it } from 'vitest';
import type { PageData } from './$types';
import { load } from './+page';
import Page from './+page.svelte';
import { FaqAccordion, StateFootprint } from '$lib/components/impact';
import { ALL_PARTNERS, FAQS, FIELD_SITES } from '$lib/data';

function getPageData(): PageData {
	return load({} as Parameters<typeof load>[0]) as PageData;
}

describe('/impact (+page.svelte)', () => {
	it('renders SEO head metadata uniquely for /impact', () => {
		render(Page, { data: getPageData() });

		expect(document.title).toBe('Impact & Evidence — Verified One Health Outputs | CRE India');

		const canonical = document.head.querySelector('link[rel="canonical"]');
		expect(canonical).toHaveAttribute('href', 'https://creindia.org/impact');

		const description = document.head.querySelector('meta[name="description"]');
		expect(description?.getAttribute('content')).toContain('1,325');
		expect(description?.getAttribute('content')).toContain('9,523');
		expect(description?.getAttribute('content')).toContain('51');

		const ogTitle = document.head.querySelector('meta[property="og:title"]');
		expect(ogTitle?.getAttribute('content')).toContain('Impact & Evidence');
	});

	it('renders all verified headline and secondary metrics with attribution and reporting periods', () => {
		const { container } = render(Page, { data: getPageData() });

		const h1s = screen.getAllByRole('heading', { level: 1 });
		expect(h1s).toHaveLength(1);
		expect(h1s[0]).toHaveTextContent('Verified Impact & Field Evidence');

		const text = container.textContent ?? '';
		for (const figure of [
			'1,325',
			'100%',
			'570+',
			'9,523',
			'4,953',
			'27',
			'37',
			'32',
			'11',
			'51',
			'2,600',
			'1,660',
			'310',
			'63',
			'25'
		]) {
			expect(text).toContain(figure);
		}

		// Outreach percentages computed dynamically from 4,953 + 2,600 + 1,660 + 310 = 9,523
		for (const pct of ['52.0%', '27.3%', '17.4%', '3.3%', '100.0%']) {
			expect(text).toContain(pct);
		}

		// Reporting periods & source attributions
		expect(text).toContain('Active field database 2025–2026');
		expect(text).toMatch(/Aug(?:ust)? 2025/);
		expect(text).toMatch(/Sept(?:ember)? 2026/);
		expect(text).toContain('Views & Voices');
	});

	it('renders the 4-tier proof hierarchy and direct resource links', () => {
		const { container } = render(Page, { data: getPageData() });
		const proofSection = container.querySelector('#proof-hierarchy') as HTMLElement;
		expect(proofSection).not.toBeNull();
		const scope = within(proofSection);

		expect(
			scope.getByText(/Peer-reviewed research, official data, and documented programme records/i)
		).toBeInTheDocument();
		expect(
			scope.getByText(/Named institutional partners and approved case studies/i)
		).toBeInTheDocument();
		expect(
			scope.getByText(/Frontline and community voices with informed consent/i)
		).toBeInTheDocument();
		expect(
			scope.getByText(/Ambition statements, clearly identified as goals rather than results/i)
		).toBeInTheDocument();

		expect(scope.getByRole('link', { name: 'Browse all 51 publications' })).toHaveAttribute(
			'href',
			'/resources?tab=publications'
		);
		expect(scope.getByRole('link', { name: 'Download field reports' })).toHaveAttribute(
			'href',
			'/resources?tab=reports'
		);
	});

	it('renders conversion CTAs with dark ink on Saffron Donate button and zero anti-slop violations', () => {
		const { container } = render(Page, { data: getPageData() });

		expect(container.querySelectorAll('main')).toHaveLength(0);

		const ctaSection = container.querySelector('#impact-cta') as HTMLElement;
		expect(ctaSection).not.toBeNull();
		const ctaScope = within(ctaSection);

		const donateBtn = ctaScope.getByRole('link', { name: 'Donate to the mission' });
		expect(donateBtn).toHaveAttribute('href', '/donate');
		expect(donateBtn.className).toContain('bg-[var(--cre-saffron-500)]');
		expect(donateBtn.className).toContain('text-[var(--cre-ink-900)]');
		expect(donateBtn.className).not.toContain('text-white');

		expect(ctaScope.getByRole('link', { name: 'Partner on a district pilot' })).toHaveAttribute(
			'href',
			'/get-involved'
		);
		expect(ctaScope.getByRole('link', { name: 'Inspect our methodology' })).toHaveAttribute(
			'href',
			'/work'
		);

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
			/\be ground up\b/i,
			/\[X\]/
		];
		for (const pattern of bannedPatterns) {
			expect(text).not.toMatch(pattern);
		}
	});
});

describe('StateFootprint', () => {
	it('shows all states and Pan-India/Global by default and filters accurately on click', async () => {
		render(StateFootprint, { sites: FIELD_SITES, collaborators: ALL_PARTNERS });

		const tablist = screen.getByRole('tablist', {
			name: 'Filter field footprint by state or scope'
		});
		expect(tablist).toBeInTheDocument();

		const panel = screen.getByRole('tabpanel');
		for (const region of ['Assam', 'Meghalaya', 'Haryana', 'Maharashtra', 'Pan-India & Global']) {
			expect(within(panel).getAllByText(region).length).toBeGreaterThan(0);
		}
		expect(within(panel).getByRole('heading', { level: 3, name: /Udalguri District/i })).toBeInTheDocument();
		expect(within(panel).getByRole('heading', { level: 3, name: /Kamrup Metro/i })).toBeInTheDocument();
		expect(within(panel).getByRole('heading', { level: 3, name: /IIT Guwahati Campus/i })).toBeInTheDocument();
		expect(within(panel).getByRole('heading', { level: 3, name: /Shillong & State Partnership/i })).toBeInTheDocument();
		expect(within(panel).getByRole('heading', { level: 3, name: /Panchkula Municipal Corporation/i })).toBeInTheDocument();
		expect(within(panel).getByRole('heading', { level: 3, name: /Baramati & Shirsuphal/i })).toBeInTheDocument();

		const haryanaTab = within(tablist).getByRole('tab', { name: 'Haryana' });
		await fireEvent.click(haryanaTab);
		expect(haryanaTab).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getByRole('heading', { level: 3, name: /Panchkula Municipal Corporation/i })).toBeInTheDocument();
		expect(within(panel).queryByRole('heading', { level: 3, name: /Udalguri District/i })).not.toBeInTheDocument();
		expect(within(panel).getByRole('link', { name: /Read case study/i })).toHaveAttribute(
			'href',
			'/work/panchkula'
		);

		const maharashtraTab = within(tablist).getByRole('tab', { name: 'Maharashtra' });
		await fireEvent.click(maharashtraTab);
		expect(maharashtraTab).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getByRole('heading', { level: 3, name: /Baramati & Shirsuphal/i })).toBeInTheDocument();
		expect(within(panel).queryByRole('heading', { level: 3, name: /Panchkula Municipal Corporation/i })).not.toBeInTheDocument();
		expect(within(panel).getByRole('link', { name: /Read case study/i })).toHaveAttribute(
			'href',
			'/work/baramati'
		);

		const globalTab = within(tablist).getByRole('tab', { name: 'Pan-India & Global' });
		await fireEvent.click(globalTab);
		expect(within(panel).getByRole('heading', { level: 3, name: /National & International Collaborations/i })).toBeInTheDocument();
		expect(panel.textContent).toContain('DBT Wellcome Trust India Alliance');
		expect(panel.textContent).toContain('Tracking Tails');
		expect(within(panel).getByRole('link', { name: 'Explore our work' })).toHaveAttribute(
			'href',
			'/work'
		);
	});

	it('moves focus and selection across region tabs with ArrowRight and ArrowLeft', async () => {
		render(StateFootprint, { sites: FIELD_SITES, collaborators: ALL_PARTNERS });

		const tabs = screen.getAllByRole('tab');
		expect(tabs).toHaveLength(6);

		tabs[0].focus();
		expect(document.activeElement).toBe(tabs[0]);

		await fireEvent.keyDown(tabs[0], { key: 'ArrowRight' });
		expect(document.activeElement).toBe(tabs[1]);
		expect(tabs[1]).toHaveAttribute('aria-selected', 'true');

		await fireEvent.keyDown(tabs[1], { key: 'ArrowRight' });
		expect(document.activeElement).toBe(tabs[2]);
		expect(tabs[2]).toHaveAttribute('aria-selected', 'true');

		await fireEvent.keyDown(tabs[2], { key: 'ArrowLeft' });
		expect(document.activeElement).toBe(tabs[1]);
		expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
	});
});

describe('FaqAccordion', () => {
	it('renders the 5 cleaned FAQs with proper button-inside-h3 ARIA semantics and zero legacy artifacts', () => {
		const { container } = render(FaqAccordion, { faqs: FAQS });

		const buttons = screen.getAllByRole('button');
		expect(buttons).toHaveLength(5);

		for (const faq of FAQS) {
			expect(screen.getByRole('button', { name: faq.question })).toBeInTheDocument();
		}

		// Ensure <button> is nested inside <h3>, never wrapping headings
		for (const btn of buttons) {
			expect(btn.parentElement?.tagName).toBe('H3');
			expect(btn.querySelector('h1, h2, h3, h4, h5, h6')).toBeNull();
			expect(btn).toHaveAttribute('aria-expanded', 'false');
		}

		const text = container.textContent ?? '';
		expect(text).not.toContain('Trading Account');
		expect(text).not.toMatch(/\be ground up\b/i);
		expect(text).toContain('from the ground up');
	});

	it('toggles panels via aria-controls in single-open mode by default', async () => {
		const { container } = render(FaqAccordion, { faqs: FAQS });

		const q1Btn = screen.getByRole('button', { name: FAQS[0].question });
		const q2Btn = screen.getByRole('button', { name: FAQS[1].question });

		const q1PanelId = q1Btn.getAttribute('aria-controls') ?? '';
		const q2PanelId = q2Btn.getAttribute('aria-controls') ?? '';
		const q1Panel = container.querySelector(`#${q1PanelId}`) as HTMLElement;
		const q2Panel = container.querySelector(`#${q2PanelId}`) as HTMLElement;

		expect(q1Panel).not.toBeNull();
		expect(q2Panel).not.toBeNull();
		expect(q1Panel).toHaveAttribute('hidden');
		expect(q2Panel).toHaveAttribute('hidden');

		await fireEvent.click(q1Btn);
		expect(q1Btn).toHaveAttribute('aria-expanded', 'true');
		expect(q1Panel).not.toHaveAttribute('hidden');
		expect(q2Btn).toHaveAttribute('aria-expanded', 'false');
		expect(q2Panel).toHaveAttribute('hidden');

		await fireEvent.click(q2Btn);
		expect(q1Btn).toHaveAttribute('aria-expanded', 'false');
		expect(q1Panel).toHaveAttribute('hidden');
		expect(q2Btn).toHaveAttribute('aria-expanded', 'true');
		expect(q2Panel).not.toHaveAttribute('hidden');
	});

	it('supports allowMultiple when enabled', async () => {
		render(FaqAccordion, { faqs: FAQS, allowMultiple: true });

		const q1Btn = screen.getByRole('button', { name: FAQS[0].question });
		const q2Btn = screen.getByRole('button', { name: FAQS[1].question });

		await fireEvent.click(q1Btn);
		await fireEvent.click(q2Btn);

		expect(q1Btn).toHaveAttribute('aria-expanded', 'true');
		expect(q2Btn).toHaveAttribute('aria-expanded', 'true');
	});

	it('moves focus across FAQ trigger buttons with ArrowDown, ArrowUp, Home, and End', async () => {
		render(FaqAccordion, { faqs: FAQS });

		const buttons = screen.getAllByRole('button');
		buttons[0].focus();
		expect(document.activeElement).toBe(buttons[0]);

		await fireEvent.keyDown(buttons[0], { key: 'ArrowDown' });
		expect(document.activeElement).toBe(buttons[1]);

		await fireEvent.keyDown(buttons[1], { key: 'ArrowUp' });
		expect(document.activeElement).toBe(buttons[0]);

		await fireEvent.keyDown(buttons[0], { key: 'End' });
		expect(document.activeElement).toBe(buttons[4]);

		await fireEvent.keyDown(buttons[4], { key: 'Home' });
		expect(document.activeElement).toBe(buttons[0]);
	});
});
