// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import { readFileSync } from 'node:fs';
// @ts-expect-error -- @types/node is not in devDependencies; Vitest runs in Node
import { resolve } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/svelte';
import { createRawSnippet } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import { Badge, Button, Modal, Section } from './index';

function textSnippet(label: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${label}</span>`
	}));
}

describe('Button', () => {
	it('renders a native button by default and invokes onclick', async () => {
		const onclick = vi.fn();
		render(Button, { onclick, children: textSnippet('Save details') });

		const button = screen.getByRole('button', { name: 'Save details' });
		expect(button.tagName).toBe('BUTTON');
		expect(button).toHaveClass('cre-btn');

		await fireEvent.click(button);
		expect(onclick).toHaveBeenCalledTimes(1);
	});

	it('prevents clicks when disabled', async () => {
		const onclick = vi.fn();
		render(Button, { disabled: true, onclick, children: textSnippet('Submit form') });

		const button = screen.getByRole('button', { name: 'Submit form' });
		expect(button).toBeDisabled();

		await fireEvent.click(button);
		expect(onclick).not.toHaveBeenCalled();
	});

	it('renders an anchor with safe rel when href and target="_blank" are set', () => {
		render(Button, {
			props: {
				href: 'https://CREIndia.org',
				target: '_blank',
				children: textSnippet('Visit CRE India')
			}
		});

		const link = screen.getByRole('link', { name: 'Visit CRE India' });
		expect(link.tagName).toBe('A');
		expect(link).toHaveAttribute('href', 'https://CREIndia.org');
		expect(link).toHaveAttribute('rel', 'noopener noreferrer');
	});

	it('uses dark ink on Saffron accent variant (never white text)', () => {
		render(Button, { variant: 'accent', children: textSnippet('Donate now') });

		const button = screen.getByRole('button', { name: 'Donate now' });
		expect(button.className).toContain('bg-[var(--cre-saffron-500)]');
		expect(button.className).toContain('text-[var(--cre-ink-900)]');
		expect(button.className).not.toContain('text-white');
	});
});

describe('Badge', () => {
	it.each(['teal', 'success', 'warning', 'error', 'info', 'neutral'] as const)(
		'renders label text and semantic class for %s variant',
		(variant) => {
			render(Badge, { variant, children: textSnippet(`Status ${variant}`) });

			const badge = screen.getByText(`Status ${variant}`).closest('span.cre-badge');
			expect(badge).not.toBeNull();
			expect(badge).toHaveClass(`cre-badge--${variant}`);
		}
	);
});

describe('Section', () => {
	it('renders semantic ground, equal-edge container, and aria-labelledby', () => {
		const { container } = render(Section, {
			ground: 'navy',
			ariaLabelledby: 'impact-heading',
			children: createRawSnippet(() => ({
				render: () => '<h2 id="impact-heading">Field Impact</h2>'
			}))
		});

		const section = container.querySelector('section');
		expect(section).not.toBeNull();
		expect(section).toHaveClass('surface-navy');
		expect(section).toHaveAttribute('aria-labelledby', 'impact-heading');
		expect(section?.querySelector('.cre-container')).not.toBeNull();
	});

	it.each([
		['sand', 'surface-sand'],
		['mist', 'surface-mist']
	] as const)('applies %s flat ground class', (ground, expectedClass) => {
		const { container } = render(Section, {
			ground,
			children: textSnippet('Ground check')
		});

		expect(container.querySelector('section')).toHaveClass(expectedClass);
	});
});

describe('Modal', () => {
	it('does not render dialog when open is false', () => {
		render(Modal, {
			open: false,
			title: 'Vaccination summary',
			onClose: vi.fn(),
			children: textSnippet('Details')
		});

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
	});

	it('exposes accessible dialog, handles Escape, backdrop click, inner click, and close button', async () => {
		const onClose = vi.fn();
		const { unmount } = render(Modal, {
			open: true,
			title: 'Field report details',
			description: 'Verified figures for Kamrup Metro',
			onClose,
			children: textSnippet('Inner body content')
		});

		const dialog = screen.getByRole('dialog', { name: 'Field report details' });
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(document.body.style.overflow).toBe('hidden');

		// Clicking inner content must NOT close the dialog
		await fireEvent.click(screen.getByText('Inner body content'));
		expect(onClose).not.toHaveBeenCalled();

		// Pressing Escape closes dialog
		await fireEvent.keyDown(window, { key: 'Escape' });
		expect(onClose).toHaveBeenCalledTimes(1);

		// Clicking backdrop closes dialog
		const backdrop = dialog.parentElement as HTMLElement;
		await fireEvent.click(backdrop);
		expect(onClose).toHaveBeenCalledTimes(2);

		// Clicking close button closes dialog
		await fireEvent.click(screen.getByRole('button', { name: 'Close dialog' }));
		expect(onClose).toHaveBeenCalledTimes(3);

		// Unmount restores body overflow
		unmount();
		expect(document.body.style.overflow).toBe('');
	});
});

describe('Design token and motion CSS integrity', () => {
	it('preserves required v2.0 tokens, dark theme, Tailwind @theme inline, and motion rules', () => {
		const rootDir = (globalThis as unknown as { process: { cwd: () => string } }).process.cwd();
		const tokensCss = readFileSync(
			resolve(rootDir, 'src/lib/styles/CREIndia-design-tokens.css'),
			'utf8'
		) as string;
		const motionCss = readFileSync(
			resolve(rootDir, 'src/lib/styles/motion-and-layout.css'),
			'utf8'
		) as string;
		const appCss = readFileSync(resolve(rootDir, 'src/app.css'), 'utf8') as string;

		const requiredTokens = [
			'@font-face',
			'--cre-font-sans: "Prata"',
			'url("/brand/fonts/prata-regular.woff2")',
			'#06356f',
			'#0b4a93',
			'#087a38',
			'#f58220',
			'#0e7490',
			'#f7f1e6',
			'#f5f7fa',
			'#dce3eb',
			'[data-theme="dark"]',
			'--cre-container-max: 75rem',
			'--cre-touch-min: 2.75rem'
		];

		for (const snippet of requiredTokens) {
			expect(tokensCss.toLowerCase()).toContain(snippet.toLowerCase());
		}

		for (const snippet of [
			'prefers-reduced-motion: reduce',
			'100svh',
			'1.025',
			'-2px',
			'text-wrap: pretty'
		]) {
			expect(motionCss).toContain(snippet);
		}

		expect(appCss).toContain('@theme inline');
	});
});
