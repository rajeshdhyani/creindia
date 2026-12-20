import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import type { PageData } from './$types';
import { load } from './+page';
import AboutPage from './+page.svelte';
import { TeamDirectory } from '$lib/components/about';
import { TEAM_MEMBERS, type TeamMember } from '$lib/data/team';
import { ALL_PARTNERS } from '$lib/data/partners';

function getPageData(): PageData {
	const loaded = load({} as Parameters<typeof load>[0]);
	return {
		teamMembers: TEAM_MEMBERS,
		collaborators: ALL_PARTNERS,
		seo: (loaded as PageData).seo
	};
}

describe('/about route & TeamDirectory', () => {
	afterEach(() => {
		document.body.style.overflow = '';
	});

	it('renders unique SEO metadata, single h1, rewritten MoSCoW narrative, credentials, Section 8 transparency, and Work With Us CTAs', () => {
		const { container } = render(AboutPage, { data: getPageData() });

		expect(document.title).toBe('About Us — CRE India | JH CREIndia Foundation');
		expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content')).toContain(
			'JH CREIndia Foundation'
		);
		expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
			'About Us — CRE India | JH CREIndia Foundation'
		);
		expect(
			document.head.querySelector('meta[property="og:description"]')?.getAttribute('content')
		).toBeTruthy();
		expect(document.head.querySelector('meta[property="og:type"]')?.getAttribute('content')).toBe(
			'website'
		);
		expect(document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
			'/media/banner/2.jpeg'
		);
		expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
			'https://CREIndia.org/about'
		);

		const h1s = screen.getAllByRole('heading', { level: 1 });
		expect(h1s).toHaveLength(1);
		expect(h1s[0]).toHaveTextContent(/Evidence that works where life happens/i);

		const bodyText = container.textContent ?? '';
		expect(bodyText).toContain('the connected health of people, animals, and the environment');
		expect(bodyText).toContain('Collaborate for Rabies Eradication India');

		expect(screen.getByText('Who We Are')).toBeInTheDocument();
		expect(screen.getByRole('link', { name: 'Values & Practice' })).toHaveAttribute(
			'href',
			'#principles-and-approach'
		);
		expect(screen.getByRole('link', { name: 'People Behind the Work' })).toHaveAttribute(
			'href',
			'#team'
		);
		expect(screen.getByRole('heading', { name: 'Mission' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Vision' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'What Drives Us' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Our Approach' })).toBeInTheDocument();
		expect(
			screen.getByRole('heading', { name: /Section 8 Non-Profit Transparency/i })
		).toBeInTheDocument();

		// 4 What Drives Us principles + 4 Our Approach strategic pillars
		expect(screen.getByRole('heading', { name: 'Evidence Before Assumption' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Community Co-Design' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Humane & Respectful Practice' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Openness & Accountability' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Prevent rabies' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Connect health systems' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Build local capability' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Turn evidence into action' })).toBeInTheDocument();

		// Institutional credentials
		expect(screen.getByRole('heading', { name: /DBT Wellcome Trust India Alliance/i })).toBeInTheDocument();
		expect(
			screen.getByRole('heading', { name: /Swiss National Science Foundation \(SNSF\)/i })
		).toBeInTheDocument();
		expect(
			screen.getByRole('heading', { name: /Indian Institute of Technology Guwahati/i })
		).toBeInTheDocument();

		// Work With Us CTAs with dark ink on Action Saffron
		const donateLink = screen.getByRole('link', { name: 'Donate to the mission' });
		expect(donateLink).toHaveAttribute('href', '/donate');
		expect(donateLink.className).toContain('bg-[var(--cre-saffron-500)]');
		expect(donateLink.className).toContain('text-[var(--cre-ink-900)]');
		expect(donateLink.className).not.toContain('text-white');

		expect(screen.getByRole('link', { name: 'Partner or volunteer with us' })).toHaveAttribute(
			'href',
			'/get-involved'
		);
		expect(screen.getByRole('link', { name: 'Explore our programmes' })).toHaveAttribute(
			'href',
			'/work'
		);
		expect(screen.getByRole('link', { name: 'Contact the team' })).toHaveAttribute(
			'href',
			'/contact'
		);

		// Transparency contact metadata
		expect(bodyText).toContain('IIT Guwahati, Guwahati, Assam, India');
		const emailLinks = screen.getAllByRole('link', { name: 'info@CREIndia.org' });
		expect(emailLinks.length).toBeGreaterThanOrEqual(1);
		for (const link of emailLinks) {
			expect(link).toHaveAttribute('href', 'mailto:info@CREIndia.org');
		}
		expect(screen.getByRole('link', { name: '(+91) 9181936406' })).toHaveAttribute(
			'href',
			'tel:+919181936406'
		);
	});

	it('renders all 20 verified team profiles and filters accurately across tabs and keyboard navigation', async () => {
		render(AboutPage, { data: getPageData() });

		const panel = screen.getByRole('tabpanel');
		expect(within(panel).getAllByRole('listitem')).toHaveLength(20);

		for (const member of TEAM_MEMBERS) {
			expect(within(panel).getByRole('heading', { level: 3, name: member.name })).toBeInTheDocument();
		}

		const allTab = screen.getByRole('tab', { name: /^All\s+20$/i });
		const leadershipTab = screen.getByRole('tab', { name: /^Leadership\s+1$/i });
		const advisoryTab = screen.getByRole('tab', { name: /^Advisory Board\s+1$/i });
		const coreTab = screen.getByRole('tab', { name: /^Core Team\s+10$/i });
		const alumniTab = screen.getByRole('tab', { name: /^Alumni\s+8$/i });

		expect(allTab).toHaveAttribute('aria-selected', 'true');

		await fireEvent.click(leadershipTab);
		expect(leadershipTab).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getAllByRole('listitem')).toHaveLength(1);

		await fireEvent.click(advisoryTab);
		expect(advisoryTab).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getAllByRole('listitem')).toHaveLength(1);

		await fireEvent.click(coreTab);
		expect(coreTab).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getAllByRole('listitem')).toHaveLength(10);

		await fireEvent.click(alumniTab);
		expect(alumniTab).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getAllByRole('listitem')).toHaveLength(8);

		// Keyboard navigation across tabs
		await fireEvent.keyDown(alumniTab, { key: 'Home' });
		expect(allTab).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getAllByRole('listitem')).toHaveLength(20);

		await fireEvent.keyDown(allTab, { key: 'ArrowRight' });
		expect(leadershipTab).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getAllByRole('listitem')).toHaveLength(1);

		await fireEvent.keyDown(leadershipTab, { key: 'End' });
		expect(alumniTab).toHaveAttribute('aria-selected', 'true');
		expect(within(panel).getAllByRole('listitem')).toHaveLength(8);
	});

	it('filters by search query and resets cleanly on zero matches', async () => {
		render(AboutPage, { data: getPageData() });

		const panel = screen.getByRole('tabpanel');
		const searchInput = screen.getByLabelText(/Search team directory/i);

		await fireEvent.input(searchInput, { target: { value: 'Murdoch' } });
		const murdochCards = within(panel).getAllByRole('listitem');
		expect(murdochCards.length).toBeGreaterThanOrEqual(2);
		expect(murdochCards.length).toBeLessThan(20);
		expect(
			within(panel).getByRole('heading', { level: 3, name: 'Dr. Harish Kumar Tiwari' })
		).toBeInTheDocument();
		expect(
			within(panel).getByRole('heading', { level: 3, name: 'Dr. Jully Gogoi Tiwari' })
		).toBeInTheDocument();

		await fireEvent.input(searchInput, { target: { value: 'Udalguri' } });
		const udalguriCards = within(panel).getAllByRole('listitem');
		expect(udalguriCards.length).toBeGreaterThan(0);
		expect(udalguriCards.length).toBeLessThan(20);

		// Zero match state & reset button
		await fireEvent.click(screen.getByRole('tab', { name: /^Leadership/i }));
		await fireEvent.input(searchInput, { target: { value: 'nonexistent-person-xyz' } });
		const resetBtn = screen.getByRole('button', { name: 'Reset directory filters' });
		expect(resetBtn).toBeInTheDocument();

		await fireEvent.click(resetBtn);
		expect(within(panel).getAllByRole('listitem')).toHaveLength(20);
		expect(searchInput).toHaveValue('');
		expect(screen.getByRole('tab', { name: /^All\s+20$/i })).toHaveAttribute(
			'aria-selected',
			'true'
		);
	});

	it('opens an accessible bio detail modal for Dr. Harish Kumar Tiwari and closes on Escape', async () => {
		render(AboutPage, { data: getPageData() });

		const viewHarishBtn = screen.getByRole('button', {
			name: 'View full profile of Dr. Harish Kumar Tiwari'
		});
		await fireEvent.click(viewHarishBtn);

		const dialog = screen.getByRole('dialog');
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(dialog).toHaveTextContent('Dr. Harish Kumar Tiwari');
		expect(dialog).toHaveTextContent(/DBT Wellcome Trust India Alliance/i);
		expect(dialog).toHaveTextContent(/Murdoch University/i);

		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	it('enforces team data hygiene, clean monogram fallbacks, and anti-slop copy invariants', async () => {
		const { container } = render(AboutPage, { data: getPageData() });

		const bodyText = container.textContent ?? '';

		// No fake template names or raw uncleaned files
		expect(bodyText).not.toContain('David James');
		expect(bodyText).not.toContain('A Tiwari');

		const images = Array.from(container.querySelectorAll('img'));
		for (const img of images) {
			const src = (img.getAttribute('src') ?? '').toLowerCase();
			expect(src).not.toContain('no photo.jpeg');
			expect(src).not.toMatch(/\.heic$/);
		}

		// Dr. Geetika Kujur specifically uses geetika.jpg
		const geetikaImg = images.find((img) =>
			(img.getAttribute('alt') ?? '').includes('Geetika Kujur')
		);
		expect(geetikaImg).toBeDefined();
		expect(geetikaImg?.getAttribute('src')).toBe('/media/people/Team/geetika.jpg');

		// Hridi Dutta has clean monogram fallback and no Parimala email leak
		const hridiHeading = screen.getByRole('heading', {
			level: 3,
			name: 'Hridinayana (Hridi) Dutta'
		});
		const hridiCard = hridiHeading.closest('li') as HTMLElement;
		expect(hridiCard.querySelector('img')).toBeNull();
		expect(hridiCard).toHaveTextContent('HD');

		await fireEvent.click(
			within(hridiCard).getByRole('button', { name: /View full profile/i })
		);
		const dialog = screen.getByRole('dialog');
		expect(dialog.textContent ?? '').not.toContain('parimala@CREIndia.org');
		await fireEvent.keyDown(window, { key: 'Escape' });

		// Anti-slop & semantic DOM invariants
		const bannedPatterns = [
			/\bsynergy\b/i,
			/\belevate\b/i,
			/\bgame-changer\b/i,
			/\bseamless\b/i,
			/\bstrays?\b/i,
			/\blearn more\b/i,
			/\bread more\b/i,
			/\bclick here\b/i,
			/\[X\]/,
			/\[CIN\]/
		];
		for (const pattern of bannedPatterns) {
			expect(bodyText).not.toMatch(pattern);
		}

		expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0);
		expect(container.querySelectorAll('figcaption')).toHaveLength(0);
		expect(container.querySelectorAll('main')).toHaveLength(0);
		expect(container.querySelectorAll('marquee')).toHaveLength(0);
	});

	it('defensively strips legacy No Photo.jpeg, .heic portraits, and leaked Parimala email on Hridi Dutta', async () => {
		const pollutedMembers: TeamMember[] = [
			{
				slug: 'hridi-dutta',
				name: 'Hridinayana (Hridi) Dutta',
				initials: 'HD',
				group: 'digital-editorial',
				role: 'Consultant',
				specialty: 'Full-Stack Developer & Newsletter Editor',
				bio: 'Bio text.',
				highlights: ['Editor of Views & Voices Issue 01'],
				photoUrl: '/media/people/Team/No Photo.jpeg',
				email: 'parimala@CREIndia.org',
				isCurrent: true
			},
			{
				slug: 'sample-heic',
				name: 'Sample Member',
				initials: 'SM',
				group: 'alumni',
				role: 'Alumni',
				specialty: 'Field Survey',
				bio: 'Bio text.',
				highlights: [],
				photoUrl: '/media/people/Team/sample.heic',
				isCurrent: false
			}
		];

		const { container } = render(TeamDirectory, { members: pollutedMembers });
		expect(container.querySelectorAll('img')).toHaveLength(0);

		await fireEvent.click(
			screen.getByRole('button', { name: 'View full profile of Hridinayana (Hridi) Dutta' })
		);
		const dialog = screen.getByRole('dialog');
		expect(dialog.textContent ?? '').not.toContain('parimala@CREIndia.org');
	});
});
