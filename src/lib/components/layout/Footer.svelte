<script lang="ts">
	import {
		DONATE_CTA,
		PORTAL_LINKS,
		PRIMARY_NAV,
		SITE_INFO,
		SOCIAL_LINKS
	} from '$lib/config/site';

	const exploreLinks = [...PRIMARY_NAV, DONATE_CTA, { label: 'Contact Us', href: '/contact' }];
</script>

<footer class="surface-navy border-t-4 border-[var(--cre-saffron-500)] text-white">
	<div class="cre-container grid grid-cols-1 gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
		<!-- Column 1: Identity & Trust -->
		<div class="space-y-4">
			<a
				href="/"
				class="inline-flex min-h-[var(--cre-touch-min)] items-center gap-3 rounded-[var(--cre-radius-md)] text-white no-underline hover:opacity-95"
			>
				<img
					src="/brand/logos/creindia-logo-symbol-on-blue.svg"
					alt="CreIndia symbol"
					width="48"
					height="48"
					class="h-12 w-12 shrink-0"
				/>
				<span class="text-lg font-bold leading-tight text-white">{SITE_INFO.legalName}</span>
			</a>

			<p class="text-sm font-semibold leading-relaxed text-white">
				{SITE_INFO.descriptor}
			</p>

			<p class="text-sm leading-relaxed text-[var(--cre-navy-100)]">
				We are a Section 8 non-profit organisation working to eliminate dog-mediated rabies and
				strengthen One Health systems across India. Eligible donations qualify for tax exemption
				under applicable Indian law.
			</p>
			<!-- Legal registration note: insert verified CIN, 12A, and 80G certificate numbers here once supplied by legal team. -->

			<div class="flex flex-wrap items-center gap-2 pt-2" aria-label="Social media">
				{#each SOCIAL_LINKS as social (social.id)}
					<a
						href={social.href}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="{SITE_INFO.name} on {social.label} (opens in a new tab)"
						class="inline-flex min-h-[var(--cre-touch-min)] min-w-[var(--cre-touch-min)] items-center justify-center rounded-[var(--cre-radius-md)] border border-white/25 text-[var(--cre-navy-100)] transition-colors hover:border-white hover:bg-white/10 hover:text-white"
					>
						{#if social.id === 'facebook'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="currentColor"
								aria-hidden="true"
							>
								<path
									d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"
								/>
							</svg>
						{:else if social.id === 'x'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="17"
								height="17"
								viewBox="0 0 24 24"
								fill="currentColor"
								aria-hidden="true"
							>
								<path
									d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
								/>
							</svg>
						{:else if social.id === 'instagram'}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
							>
								<rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
								<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
								<line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
							</svg>
						{:else}
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="currentColor"
								aria-hidden="true"
							>
								<path
									d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"
								/>
							</svg>
						{/if}
					</a>
				{/each}
			</div>
		</div>

		<!-- Column 2: Explore -->
		<div>
			<h2 class="mb-3 text-sm font-bold uppercase tracking-wider text-white">Explore</h2>
			<ul class="m-0 list-none space-y-0.5 p-0">
				{#each exploreLinks as item (item.href)}
					<li>
						<a
							href={item.href}
							class="inline-flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-sm)] text-sm font-medium text-[var(--cre-navy-100)] no-underline transition-colors hover:text-white hover:underline"
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>

		<!-- Column 3: Operational Portals -->
		<div>
			<h2 class="mb-3 text-sm font-bold uppercase tracking-wider text-white">
				Operational Portals
			</h2>
			<ul class="m-0 list-none space-y-0.5 p-0">
				{#each PORTAL_LINKS as portal (portal.href)}
					<li>
						<a
							href={portal.href}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-[var(--cre-touch-min)] items-center gap-1.5 rounded-[var(--cre-radius-sm)] text-sm font-medium text-[var(--cre-navy-100)] no-underline transition-colors hover:text-white hover:underline"
						>
							<span>{portal.label}</span>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="14"
								height="14"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								aria-hidden="true"
								class="shrink-0 opacity-85"
							>
								<path d="M15 3h6v6" />
								<path d="M10 14 21 3" />
								<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
							</svg>
							<span class="sr-only"> (opens in a new tab)</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>

		<!-- Column 4: Contact -->
		<div>
			<h2 class="mb-3 text-sm font-bold uppercase tracking-wider text-white">Contact</h2>
			<address class="space-y-1.5 text-sm not-italic text-[var(--cre-navy-100)]">
				<p class="m-0 py-1.5 leading-relaxed">{SITE_INFO.address}</p>
				<p class="m-0">
					<a
						href={SITE_INFO.phoneHref}
						class="inline-flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-sm)] font-medium text-[var(--cre-navy-100)] no-underline transition-colors hover:text-white hover:underline"
					>
						{SITE_INFO.phoneDisplay}
					</a>
				</p>
				<p class="m-0">
					<a
						href={SITE_INFO.emailHref}
						class="inline-flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-sm)] font-medium text-[var(--cre-navy-100)] no-underline transition-colors hover:text-white hover:underline"
					>
						{SITE_INFO.email}
					</a>
				</p>
				<p class="m-0 py-1.5 font-medium text-[var(--cre-navy-100)]">{SITE_INFO.domain}</p>
			</address>
		</div>
	</div>

	<div class="border-t border-white/15">
		<div
			class="cre-container flex flex-col items-start justify-between gap-3 py-5 text-sm text-[var(--cre-navy-100)] sm:flex-row sm:items-center"
		>
			<p class="m-0">
				&copy; {SITE_INFO.copyrightYear} {SITE_INFO.legalName} &middot; {SITE_INFO.domain}. All rights
				reserved.
			</p>
			<a
				href="/privacy"
				class="inline-flex min-h-[var(--cre-touch-min)] items-center rounded-[var(--cre-radius-sm)] font-medium text-[var(--cre-navy-100)] no-underline transition-colors hover:text-white hover:underline"
			>
				Privacy Policy
			</a>
		</div>
	</div>
</footer>
