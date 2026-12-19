<script lang="ts">
	import { Section } from '$lib/components/ui';
	import { PROGRAMMES, type Programme, type ProgrammeThemeColor } from '$lib/data';

	interface Props {
		programmes?: readonly Programme[];
	}

	let { programmes = PROGRAMMES }: Props = $props();

	const iconColorClasses: Record<ProgrammeThemeColor, string> = {
		navy: 'text-[var(--cre-text-brand)]',
		green: 'text-[var(--cre-green-700)]',
		teal: 'text-[var(--cre-teal-700)]',
		'header-blue': 'text-[var(--cre-text-link)]'
	};
</script>

<Section ground="mist" id="what-we-do" ariaLabelledby="programmes-heading">
	<div class="max-w-2xl">
		<p class="text-xs font-semibold tracking-[0.12em] text-[var(--cre-green-700)] uppercase">
			What We Do
		</p>
		<h2
			id="programmes-heading"
			class="mt-3 text-3xl leading-[1.15] font-bold tracking-[-0.02em] text-[var(--cre-text-brand)] sm:text-4xl"
		>
			Six connected programmes under one health mandate.
		</h2>
		<p class="mt-4 text-base leading-relaxed text-[var(--cre-text-secondary)]">
			Rabies elimination is our immediate priority. Every field campaign also strengthens digital
			surveillance, veterinary and clinical readiness, antimicrobial stewardship, and community
			education across India.
		</p>
	</div>

	<div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each programmes as programme (programme.slug)}
			<a
				href="/work/{programme.slug}"
				class="cre-card-link group flex h-full flex-col rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6 no-underline sm:p-7"
			>
				<div class="flex items-center justify-between gap-4">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="36"
						height="36"
						viewBox="0 0 36 36"
						fill="none"
						stroke="currentColor"
						stroke-width="1.75"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
						class="shrink-0 {iconColorClasses[programme.themeColor]}"
					>
						{#if programme.iconKey === 'rabies'}
							<path d="M18 4 6.5 8.8v8.4c0 7.1 4.9 12.6 11.5 14.8 6.6-2.2 11.5-7.7 11.5-14.8V8.8L18 4Z" />
							<path d="M18 12.5v10" />
							<path d="M13 17.5h10" />
						{:else if programme.iconKey === 'one-health'}
							<circle cx="18" cy="12" r="6.5" />
							<circle cx="12.5" cy="22.5" r="6.5" />
							<circle cx="23.5" cy="22.5" r="6.5" />
						{:else if programme.iconKey === 'surveillance'}
							<circle cx="18" cy="18" r="10.5" />
							<circle cx="18" cy="18" r="4" />
							<path d="M18 3.5v4.5" />
							<path d="M18 28v4.5" />
							<path d="M3.5 18H8" />
							<path d="M28 18h4.5" />
						{:else if programme.iconKey === 'capacity'}
							<path d="M5 10.5A3.5 3.5 0 0 1 8.5 7H18v21.5H8.5A3.5 3.5 0 0 0 5 32V10.5Z" />
							<path d="M31 10.5A3.5 3.5 0 0 0 27.5 7H18v21.5h9.5A3.5 3.5 0 0 1 31 32V10.5Z" />
							<path d="M9.5 13H14" />
							<path d="M22 13h4.5" />
							<path d="M22 18h4.5" />
						{:else if programme.iconKey === 'amr'}
							<path d="M18 4 30 11v14L18 32 6 25V11L18 4Z" />
							<circle cx="18" cy="18" r="5" />
							<path d="M13 13l10 10" />
						{:else}
							<path d="M6.5 9.5h23a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H16l-6.5 5v-5h-3a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2Z" />
							<circle cx="13" cy="17.5" r="2" />
							<circle cx="23" cy="17.5" r="2" />
							<path d="M16.5 17.5h3" />
						{/if}
					</svg>

					<span class="text-sm font-semibold text-[var(--cre-text-muted)] tabular-nums">
						{programme.number}
					</span>
				</div>

				<h3 class="mt-5 text-xl leading-snug font-bold text-[var(--cre-text-brand)]">
					{programme.title}
				</h3>

				<p class="mt-3 text-sm leading-relaxed text-[var(--cre-text-secondary)]">
					{programme.summary}
				</p>

				<span
					class="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-[var(--cre-text-link)]"
				>
					<span>{programme.ctaLabel}</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
						class="shrink-0 transition-transform duration-150 group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px]"
					>
						<path d="M5 12h14" />
						<path d="m12 5 7 7-7 7" />
					</svg>
				</span>
			</a>
		{/each}
	</div>

	<div class="mt-10">
		<a
			href="/work"
			class="cre-link group inline-flex min-h-[var(--cre-touch-min)] items-center gap-2 font-semibold text-[var(--cre-text-link)]"
		>
			<span>Explore all programmes and field methods</span>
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
				class="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
			>
				<path d="M5 12h14" />
				<path d="m12 5 7 7-7 7" />
			</svg>
		</a>
	</div>
</Section>
