import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mockState = vi.hoisted(() => ({ pathname: '/' }));

vi.mock('$app/state', () => ({
	page: {
		get url() {
			return new URL(`https://CREIndia.org${mockState.pathname}`);
		}
	}
}));

import { Footer, Header, SkipLink } from './index';

describe('SkipLink', () => {
	it('renders an anchor targeting #main-content', () => {
		render(SkipLink);

		const skipLink = screen.getByRole('link', { name: 'Skip to main content' });
		expect(skipLink).toHaveAttribute('href', '#main-content');
	});
});

describe('Header', () => {
	beforeEach(() => {
		mockState.pathname = '/';
		document.body.style.overflow = '';
	});

	it('uses the light neutral token for the header bottom border', () => {
		const { container } = render(Header);

		expect(container.querySelector('header')).toHaveClass(
			'border-[var(--cre-border-subtle)]',
			'bg-white'
		);
	});

	it('renders the v2.0 horizontal logo on a white plate with descriptive alt text', () => {
		render(Header);

		const logo = screen.getByRole('img', { name: /CREIndia — Public Health and One Health/i });
		expect(logo).toHaveAttribute('src', '/brand/logos/CREIndia-logo-horizontal.svg');
		expect(logo.getAttribute('alt')?.trim().length).toBeGreaterThan(0);
		expect(logo.closest('a')).toHaveClass('bg-white');
		expect(logo).toHaveClass('h-[3.75rem]', 'min-w-[210px]');
	});

	it('renders Home and Contact Us with the primary IA links in the desktop header', () => {
		render(Header);

		const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
		const links = within(nav).getAllByRole('link');

		expect(links.map((link) => [link.textContent?.trim(), link.getAttribute('href')])).toEqual([
			['Home', '/'],
			['About', '/about'],
			['Our Work', '/work'],
			['Resources', '/resources'],
			['Impact', '/impact'],
			['Get Involved', '/get-involved'],
			['News', '/news'],
			['Contact Us', '/contact']
		]);
	});

	it('renders the persistent Donate CTA with Action Saffron background and dark ink', () => {
		render(Header);

		const donate = screen.getByRole('link', { name: 'Donate' });
		expect(donate).toHaveAttribute('href', '/donate');
		expect(donate.className).toContain('bg-[var(--cre-saffron-500)]');
		expect(donate.className).toContain('text-[var(--cre-ink-900)]');
		expect(donate.className).not.toContain('text-white');
	});

	it('sets aria-current="page" on active top-level and nested routes', () => {
		mockState.pathname = '/about';
		const firstRender = render(Header);

		const aboutNav = screen.getByRole('navigation', { name: 'Primary navigation' });
		expect(within(aboutNav).getByRole('link', { name: 'About' })).toHaveAttribute(
			'aria-current',
			'page'
		);
		expect(within(aboutNav).getByRole('link', { name: 'Our Work' })).not.toHaveAttribute(
			'aria-current'
		);
		firstRender.unmount();

		mockState.pathname = '/work/kamrup-metro';
		render(Header);

		const workNav = screen.getByRole('navigation', { name: 'Primary navigation' });
		expect(within(workNav).getByRole('link', { name: 'Our Work' })).toHaveAttribute(
			'aria-current',
			'page'
		);
		expect(within(workNav).getByRole('link', { name: 'About' })).not.toHaveAttribute(
			'aria-current'
		);
	});

	it('opens mobile drawer, closes on Escape restoring focus, and closes via close button and backdrop', async () => {
		const { container } = render(Header);

		const toggleButton = screen.getByRole('button', { name: 'Open navigation menu' });
		expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
		expect(toggleButton).not.toHaveFocus();
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

		// Open drawer
		await fireEvent.click(toggleButton);
		expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
		expect(document.body.style.overflow).toBe('hidden');

		const dialog = screen.getByRole('dialog', { name: 'Site navigation' });
		expect(dialog).toHaveAttribute('aria-modal', 'true');

		const closeButton = within(dialog).getByRole('button', { name: 'Close navigation menu' });
		expect(closeButton).toHaveFocus();

		// Verify zero dead links while drawer is open too
		for (const anchor of container.querySelectorAll('a')) {
			const href = anchor.getAttribute('href');
			expect(href).toBeTruthy();
			expect(href).not.toBe('#');
		}

		// Close with Escape and assert focus returns to toggle button
		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(document.body.style.overflow).toBe('');
		expect(toggleButton).toHaveFocus();

		// Open and close via close button
		await fireEvent.click(toggleButton);
		const reopenedDialog = screen.getByRole('dialog', { name: 'Site navigation' });
		await fireEvent.click(
			within(reopenedDialog).getByRole('button', { name: 'Close navigation menu' })
		);
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(toggleButton).toHaveFocus();

		// Open and close via backdrop click
		await fireEvent.click(toggleButton);
		const backdropDialog = screen.getByRole('dialog', { name: 'Site navigation' });
		await fireEvent.click(backdropDialog.parentElement as HTMLElement);
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(toggleButton).toHaveFocus();
	});

	it('contains zero href="#" or empty href="" anchors', () => {
		const { container } = render(Header);

		const anchors = container.querySelectorAll('a');
		expect(anchors.length).toBeGreaterThan(0);
		for (const anchor of anchors) {
			const href = anchor.getAttribute('href');
			expect(href).toBeTruthy();
			expect(href).not.toBe('#');
		}
	});
});

describe('Footer', () => {
	it('uses the green 400 token for the footer top border', () => {
		const { container } = render(Footer);

		expect(container.querySelector('footer')).toHaveClass('border-[var(--cre-green-400)]');
	});

	it('renders v2.0 dark-surface symbol and Section 8 / tax-exemption disclosures', () => {
		const { container } = render(Footer);

		const symbol = screen.getByRole('img', { name: 'CREIndia symbol' });
		expect(symbol).toHaveAttribute('src', '/brand/logos/CREIndia-logo-symbol-on-blue.svg');

		const text = container.textContent ?? '';
		expect(text).toContain('JH CREIndia Foundation');
		expect(text).toContain('Section 8');
		expect(text).toMatch(/tax exemption/i);
	});

	it('renders verified IIT Guwahati contact details and fixes the legacy phone mismatch', () => {
		const { container } = render(Footer);

		expect(container.textContent).toContain('IIT Guwahati');

		const phoneLink = screen.getByRole('link', { name: '(+91) 9181936406' });
		expect(phoneLink).toHaveAttribute('href', 'tel:+919181936406');
		expect(container.innerHTML).not.toContain('7738088699');

		const emailLink = screen.getByRole('link', { name: 'info@CREIndia.org' });
		expect(emailLink).toHaveAttribute('href', 'mailto:info@CREIndia.org');
	});

	it('links all 4 operational CREIndia.org portals safely in a new tab', () => {
		const { container } = render(Footer);

		const expectedPortals = [
			'https://superadmin.CREIndia.org/login',
			'https://creadmin.CREIndia.org/login',
			'https://orgadmin.CREIndia.org/login',
			'https://dataanalysis.CREIndia.org/login'
		];

		for (const url of expectedPortals) {
			const link = container.querySelector(`a[href="${url}"]`);
			expect(link).not.toBeNull();
			expect(link).toHaveAttribute('target', '_blank');
			expect(link).toHaveAttribute('rel', 'noopener noreferrer');
		}
	});

	it('renders Privacy Policy link and contains zero href="#" or empty href="" anchors', () => {
		const { container } = render(Footer);

		const privacyLink = screen.getByRole('link', { name: 'Privacy Policy' });
		expect(privacyLink).toHaveAttribute('href', '/privacy');

		const anchors = container.querySelectorAll('a');
		expect(anchors.length).toBeGreaterThan(0);
		for (const anchor of anchors) {
			const href = anchor.getAttribute('href');
			expect(href).toBeTruthy();
			expect(href).not.toBe('#');
		}
	});
});
