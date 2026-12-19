<script lang="ts">
	import { Badge, Button } from '$lib/components/ui';
	import { PORTAL_LINKS } from '$lib/config/site';
	import { ENUMERATION_PLATFORM } from '$lib/data';

	interface Props {
		headingId?: string;
	}

	let { headingId = 'portals-heading' }: Props = $props();

	interface PortalMeta {
		readonly description: string;
		readonly ctaLabel: string;
		readonly badgeLabel: string;
		readonly badgeVariant: 'info' | 'success' | 'neutral' | 'teal';
	}

	const portalMetadata: Record<string, PortalMeta> = {
		'https://superadmin.creindia.org/login': {
			description:
				'Full system governance, cross-organisation oversight, and platform-level administration for authorised leads.',
			ctaLabel: 'Open Superadmin Portal',
			badgeLabel: 'Governance',
			badgeVariant: 'neutral'
		},
		'https://creadmin.creindia.org/login': {
			description:
				'Manage CRE India organisational field operations, district campaigns, survey tracks, and staff access.',
			ctaLabel: 'Open CreIndia Admin',
			badgeLabel: 'Operations',
			badgeVariant: 'success'
		},
		'https://orgadmin.creindia.org/login': {
			description:
				'Administer partner organisation settings, local field team accounts, and assigned survey zones.',
			ctaLabel: 'Open Org Admin',
			badgeLabel: 'Partner Access',
			badgeVariant: 'info'
		},
		'https://dataanalysis.creindia.org/login': {
			description:
				'Import KML/KMZ survey tracks, validate sightings, merge five-day capture histories, and review epidemiological reports.',
			ctaLabel: 'Open Data Analysis',
			badgeLabel: 'Epidemiology',
			badgeVariant: 'teal'
		}
	};

	const portals = $derived(
		PORTAL_LINKS.map((link) => {
			let hostname = link.href;
			try {
				hostname = new URL(link.href).hostname;
			} catch {
				// Keep raw href if URL parsing fails
			}
			const meta = portalMetadata[link.href] ?? {
				description: 'External operational portal supporting CRE India field programmes.',
				ctaLabel: `Open ${link.label}`,
				badgeLabel: 'External Portal',
				badgeVariant: 'neutral' as const
			};
			return {
				...link,
				hostname,
				...meta
			};
		})
	);

	const qrScreenshot = ENUMERATION_PLATFORM.sampleScreenshots[0];
</script>

<div class="space-y-8">
	<div class="max-w-[var(--cre-measure)] space-y-3">
		<Badge variant="info">External Operational Systems</Badge>
		<h2
			id={headingId}
			class="text-3xl font-bold tracking-tight text-[var(--cre-text-brand)] md:text-4xl"
		>
			Operational Digital Portals
		</h2>
		<p class="text-base leading-relaxed text-[var(--cre-text-secondary)] md:text-lg">
			Authorised field teams, partner organisations, and data analysts sign in through dedicated
			external applications hosted on <code class="font-mono text-sm">*.creindia.org</code>
			subdomains. These operational systems run separately from this public information site.
		</p>
	</div>

	<div class="grid grid-cols-1 gap-6 md:grid-cols-2">
		{#each portals as portal (portal.href)}
			<article
				class="cre-card-link flex flex-col justify-between gap-5 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6"
			>
				<div class="space-y-3">
					<div class="flex flex-wrap items-center justify-between gap-2">
						<Badge variant={portal.badgeVariant}>{portal.badgeLabel}</Badge>
						<span class="font-mono text-xs text-[var(--cre-text-muted)]">{portal.hostname}</span>
					</div>
					<h3 class="text-xl font-bold text-[var(--cre-text-brand)]">{portal.label}</h3>
					<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						{portal.description}
					</p>
				</div>

				<div>
					<Button
						href={portal.href}
						target="_blank"
						rel="noopener noreferrer"
						variant="secondary"
						size="sm"
					>
						<span>{portal.ctaLabel}</span>
						<svg
							class="h-4 w-4 shrink-0"
							viewBox="0 0 20 20"
							fill="none"
							stroke="currentColor"
							stroke-width="1.75"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M11 3h6v6" />
							<path d="M10 10 17 3" />
							<path d="M17 13v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3" />
						</svg>
						<span class="sr-only"> (opens in a new tab)</span>
					</Button>
				</div>
			</article>
		{/each}
	</div>

	<div
		class="grid grid-cols-1 items-center gap-8 rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-subtle)] p-6 md:p-8 lg:grid-cols-12"
	>
		<div class="space-y-4 lg:col-span-7">
			<Badge variant="teal">Public Verification Tool</Badge>
			<h3 class="text-2xl font-bold text-[var(--cre-text-brand)]">
				Public QR Dog Profile Verification
			</h3>
			<p class="max-w-[var(--cre-measure)] text-base leading-relaxed text-[var(--cre-text-secondary)]">
				Citizens, dog-bite survivors, and clinicians can scan a registered free-roaming dog’s QR
				tag using the external verification scanner at
				<code class="font-mono text-sm">qr.scan.creindia.org</code> to inspect verified health
				records without signing in.
			</p>
			<ul class="space-y-2 text-sm text-[var(--cre-text-secondary)]">
				<li class="flex items-start gap-2">
					<svg
						class="mt-0.5 h-4 w-4 shrink-0 text-[var(--cre-teal-700)]"
						viewBox="0 0 20 20"
						fill="currentColor"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
							clip-rule="evenodd"
						/>
					</svg>
					<span>Unique Dog ID, identifying traits, and rabies vaccination status</span>
				</li>
				<li class="flex items-start gap-2">
					<svg
						class="mt-0.5 h-4 w-4 shrink-0 text-[var(--cre-teal-700)]"
						viewBox="0 0 20 20"
						fill="currentColor"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
							clip-rule="evenodd"
						/>
					</svg>
					<span>Recorded vaccination date linked to field campaign documentation</span>
				</li>
				<li class="flex items-start gap-2">
					<svg
						class="mt-0.5 h-4 w-4 shrink-0 text-[var(--cre-teal-700)]"
						viewBox="0 0 20 20"
						fill="currentColor"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
							clip-rule="evenodd"
						/>
					</svg>
					<span>Nearest Anti-Rabies Vaccination (ARV) centre referral for urgent care</span>
				</li>
			</ul>
			<div class="pt-1">
				<Button
					href={ENUMERATION_PLATFORM.qrScannerUrl}
					target="_blank"
					rel="noopener noreferrer"
					variant="primary"
				>
					<span>Open QR dog verification</span>
					<svg
						class="h-4 w-4 shrink-0"
						viewBox="0 0 20 20"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M11 3h6v6" />
						<path d="M10 10 17 3" />
						<path d="M17 13v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3" />
					</svg>
					<span class="sr-only"> (opens in a new tab)</span>
				</Button>
			</div>
		</div>

		{#if qrScreenshot}
			<div class="lg:col-span-5">
				<div
					class="cre-zoom-frame rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-2"
				>
					<img
						src={qrScreenshot.url}
						alt={qrScreenshot.alt}
						loading="lazy"
						decoding="async"
						class="block h-auto max-h-[420px] w-full rounded-[var(--cre-radius-sm)] object-contain"
					/>
				</div>
			</div>
		{/if}
	</div>
</div>
