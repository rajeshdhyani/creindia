<script lang="ts">
	import { page } from '$app/state';
	import { Button } from '$lib/components/ui';
	import { DONATE_CTA, PRIMARY_NAV, SITE_INFO } from '$lib/config/site';

	let drawerOpen = $state(false);
	let toggleBtnEl = $state<HTMLButtonElement | null>(null);
	let closeBtnEl = $state<HTMLButtonElement | null>(null);

	let wasOpen = false;
	let lastPathname: string | null = null;

	const pathname = $derived(page.url.pathname);

	function isActive(href: string): boolean {
		return pathname === href || pathname.startsWith(`${href}/`);
	}

	function openDrawer() {
		drawerOpen = true;
	}

	function closeDrawer() {
		drawerOpen = false;
	}

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			closeDrawer();
		}
	}

	// Automatically close drawer on route navigation without touching initial mount
	$effect(() => {
		const currentPath = page.url.pathname;
		if (lastPathname !== null && lastPathname !== currentPath) {
			drawerOpen = false;
		}
		lastPathname = currentPath;
	});

	// Manage scroll lock, Escape dismissal, and focus restoration across true -> false transitions
	$effect(() => {
		if (drawerOpen) {
			wasOpen = true;
			const previousOverflow = document.body.style.overflow;
			document.body.style.overflow = 'hidden';

			closeBtnEl?.focus();

			function handleKeydown(e: KeyboardEvent) {
				if (e.key === 'Escape') {
					e.preventDefault();
					drawerOpen = false;
				}
			}

			window.addEventListener('keydown', handleKeydown);

			return () => {
				window.removeEventListener('keydown', handleKeydown);
				document.body.style.overflow = previousOverflow;
			};
		} else if (wasOpen) {
			wasOpen = false;
			toggleBtnEl?.focus();
		}
	});
</script>

<header
	class="sticky top-0 z-[var(--cre-z-sticky)] border-b-[3px] border-[var(--cre-saffron-500)] bg-[var(--cre-header-blue-800)] text-white"
>
	<div class="cre-container flex min-h-[4.25rem] items-center justify-between gap-2 sm:gap-3">
		<a
			href="/"
			aria-label="{SITE_INFO.name} home"
			class="inline-flex min-h-[var(--cre-touch-min)] shrink-0 items-center rounded-[var(--cre-radius-md)] bg-white px-2.5 py-1 transition-opacity hover:opacity-95"
		>
			<img
				src="/brand/logos/creindia-logo-horizontal.svg"
				alt="{SITE_INFO.name} — Public Health and One Health"
				width="144"
				height="41"
				class="block h-10 w-auto min-w-[140px]"
			/>
		</a>

		<nav aria-label="Primary navigation" class="hidden items-center gap-1 lg:flex">
			{#each PRIMARY_NAV as item (item.href)}
				{@const active = isActive(item.href)}
				<a
					href={item.href}
					aria-current={active ? 'page' : undefined}
					class="nav-link relative inline-flex min-h-[var(--cre-touch-min)] items-center whitespace-nowrap rounded-[var(--cre-radius-md)] px-3 text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10"
					class:nav-link--active={active}
				>
					{item.label}
				</a>
			{/each}
		</nav>

		<div class="flex shrink-0 items-center gap-2">
			<Button href={DONATE_CTA.href} variant="accent" class="shrink-0 whitespace-nowrap">
				{DONATE_CTA.label}
			</Button>

			<button
				bind:this={toggleBtnEl}
				type="button"
				aria-expanded={drawerOpen}
				aria-controls="mobile-nav-drawer"
				aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
				onclick={drawerOpen ? closeDrawer : openDrawer}
				class="cre-btn inline-flex min-h-[var(--cre-touch-min)] min-w-[var(--cre-touch-min)] shrink-0 cursor-pointer items-center justify-center rounded-[var(--cre-radius-md)] border border-white/25 bg-transparent text-white hover:bg-white/14 lg:hidden"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="22"
					height="22"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					aria-hidden="true"
				>
					<path d="M4 6h16" />
					<path d="M4 12h16" />
					<path d="M4 18h16" />
				</svg>
			</button>
		</div>
	</div>
</header>

{#if drawerOpen}
	<div
		role="presentation"
		class="fixed inset-0 z-[var(--cre-z-drawer)] bg-[rgb(4_33_71_/_60%)] lg:hidden"
		onclick={handleBackdropClick}
	>
		<div
			id="mobile-nav-drawer"
			role="dialog"
			aria-modal="true"
			aria-label="Site navigation"
			class="ml-auto flex h-full w-[min(100%,22rem)] flex-col overflow-y-auto bg-[var(--cre-navy-900)] p-6 text-white shadow-[var(--cre-shadow-lg)]"
		>
			<div class="flex items-center justify-between border-b border-white/15 pb-4">
				<a
					href="/"
					onclick={closeDrawer}
					class="inline-flex min-h-[var(--cre-touch-min)] items-center gap-2.5 text-lg font-bold text-white no-underline"
				>
					<img
						src="/brand/logos/creindia-logo-symbol-on-blue.svg"
						alt=""
						width="32"
						height="32"
						class="h-8 w-8"
					/>
					<span>{SITE_INFO.name}</span>
				</a>

				<button
					bind:this={closeBtnEl}
					type="button"
					aria-label="Close navigation menu"
					onclick={closeDrawer}
					class="cre-btn inline-flex min-h-[var(--cre-touch-min)] min-w-[var(--cre-touch-min)] shrink-0 cursor-pointer items-center justify-center rounded-[var(--cre-radius-md)] border border-white/25 bg-transparent text-white hover:bg-white/14"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="22"
						height="22"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M18 6 6 18" />
						<path d="m6 6 12 12" />
					</svg>
				</button>
			</div>

			<nav aria-label="Mobile navigation" class="mt-6 flex flex-1 flex-col gap-1">
				{#each PRIMARY_NAV as item (item.href)}
					{@const active = isActive(item.href)}
					<a
						href={item.href}
						aria-current={active ? 'page' : undefined}
						onclick={closeDrawer}
						class="flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-md)] border-l-[3px] px-3 text-base font-semibold no-underline transition-colors hover:bg-white/10 hover:text-white {active
							? 'border-[var(--cre-saffron-500)] bg-white/12 text-white'
							: 'border-transparent text-[var(--cre-navy-100)]'}"
					>
						{item.label}
					</a>
				{/each}

				<div class="mt-3 border-t border-white/15 pt-3">
					<a
						href="/contact"
						aria-current={isActive('/contact') ? 'page' : undefined}
						onclick={closeDrawer}
						class="flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-md)] border-l-[3px] px-3 text-base font-semibold no-underline transition-colors hover:bg-white/10 hover:text-white {isActive(
							'/contact'
						)
							? 'border-[var(--cre-saffron-500)] bg-white/12 text-white'
							: 'border-transparent text-[var(--cre-navy-100)]'}"
					>
						Contact Us
					</a>
				</div>
			</nav>

			<div class="mt-8 border-t border-white/15 pt-5">
				<Button href={DONATE_CTA.href} variant="accent" fullWidth onclick={closeDrawer}>
					{DONATE_CTA.label}
				</Button>
			</div>
		</div>
	</div>
{/if}

<style>
	.nav-link::after {
		content: '';
		position: absolute;
		left: 0.75rem;
		right: 0.75rem;
		bottom: 0.375rem;
		height: 2px;
		background-color: var(--cre-saffron-500);
		transform: scaleX(0);
		transform-origin: left center;
		transition: transform var(--m-out) var(--m-ease);
	}

	@media (hover: hover) and (pointer: fine) {
		.nav-link:hover::after {
			transform: scaleX(1);
			transition-duration: var(--m-in);
		}
	}

	.nav-link:focus-visible::after,
	.nav-link--active::after {
		transform: scaleX(1);
	}

	.nav-link--active {
		background-color: rgb(255 255 255 / 12%);
	}
</style>
