<script lang="ts">
	import { Section } from '$lib/components/ui';
	import { LOGO_PARTNERS, NAMED_FUNDERS_AND_PARTNERS, type Partner } from '$lib/data';

	interface Props {
		logoPartners?: readonly Partner[];
		namedPartners?: readonly Partner[];
	}

	let { logoPartners = LOGO_PARTNERS, namedPartners = NAMED_FUNDERS_AND_PARTNERS }: Props =
		$props();
</script>

<Section ground="canvas" id="collaborators" ariaLabelledby="collaborators-heading">
	<div class="max-w-3xl">
		<p class="text-sm font-bold uppercase tracking-[0.08em] text-[var(--cre-text-brand)]">
			Partners &amp; Funders
		</p>
		<h2
			id="collaborators-heading"
			class="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-[var(--cre-text-primary)] md:text-4xl"
		>
			Built with academic, clinical, and public-health institutions.
		</h2>
	</div>

	<ul class="m-0 mt-10 grid list-none grid-cols-2 items-center gap-6 p-0 sm:grid-cols-3 lg:grid-cols-5">
		{#each logoPartners as partner (partner.id)}
			<li>
				{#if partner.url}
					<a
						href={partner.url}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="{partner.name} (opens in a new tab)"
						class="cre-card-link flex h-24 items-center justify-center rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-white p-4"
					>
						{#if partner.logoUrl}
							<img
								src={partner.logoUrl}
								alt={partner.logoAlt ?? partner.name}
								loading="lazy"
								class="max-h-14 w-auto object-contain"
							/>
						{:else}
							<span class="text-center text-sm font-semibold text-[var(--cre-ink-900)]">
								{partner.shortName}
							</span>
						{/if}
					</a>
				{:else}
					<div
						class="flex h-24 items-center justify-center rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-white p-4"
					>
						{#if partner.logoUrl}
							<img
								src={partner.logoUrl}
								alt={partner.logoAlt ?? partner.name}
								loading="lazy"
								class="max-h-14 w-auto object-contain"
							/>
						{:else}
							<span class="text-center text-sm font-semibold text-[var(--cre-ink-900)]">
								{partner.shortName}
							</span>
						{/if}
					</div>
				{/if}
			</li>
		{/each}
	</ul>

	<div class="mt-10 border-t border-[var(--cre-border-subtle)] pt-8">
		<p class="text-xs font-bold uppercase tracking-[0.08em] text-[var(--cre-text-muted)]">
			Supported by &amp; collaborating with
		</p>
		<ul
			class="m-0 mt-5 grid list-none grid-cols-1 gap-x-8 gap-y-5 p-0 sm:grid-cols-2 lg:grid-cols-3"
		>
			{#each namedPartners as partner (partner.id)}
				<li class="min-w-0">
					<p class="text-sm font-bold leading-snug text-[var(--cre-text-primary)]">
						{partner.name}
					</p>
					<p class="mt-0.5 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
						{partner.relationship}
					</p>
				</li>
			{/each}
		</ul>
	</div>
</Section>
