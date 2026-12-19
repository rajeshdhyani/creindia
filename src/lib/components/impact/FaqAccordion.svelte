<script lang="ts">
	import { FAQS, type FaqItem } from '$lib/data';

	interface Props {
		faqs?: readonly FaqItem[];
		allowMultiple?: boolean;
	}

	let { faqs = FAQS, allowMultiple = false }: Props = $props();

	let openIds = $state<string[]>([]);
	let accordionEl = $state<HTMLDivElement | null>(null);

	function toggleItem(id: string) {
		if (openIds.includes(id)) {
			openIds = openIds.filter((openId) => openId !== id);
		} else if (allowMultiple) {
			openIds = [...openIds, id];
		} else {
			openIds = [id];
		}
	}

	function handleKeydown(event: KeyboardEvent, index: number) {
		if (faqs.length === 0) return;

		let nextIndex = -1;
		if (event.key === 'ArrowDown') {
			nextIndex = (index + 1) % faqs.length;
		} else if (event.key === 'ArrowUp') {
			nextIndex = (index - 1 + faqs.length) % faqs.length;
		} else if (event.key === 'Home') {
			nextIndex = 0;
		} else if (event.key === 'End') {
			nextIndex = faqs.length - 1;
		}

		if (nextIndex !== -1) {
			event.preventDefault();
			accordionEl?.querySelectorAll<HTMLButtonElement>('button[aria-controls]')[nextIndex]?.focus();
		}
	}
</script>

<div
	bind:this={accordionEl}
	class="divide-y divide-[var(--cre-border-default)] border-y border-[var(--cre-border-default)]"
>
	{#each faqs as faq, index (faq.id)}
		{@const isOpen = openIds.includes(faq.id)}
		<div>
			<h3>
				<button
					type="button"
					id="faq-btn-{faq.id}"
					aria-expanded={isOpen}
					aria-controls="faq-panel-{faq.id}"
					onclick={() => toggleItem(faq.id)}
					onkeydown={(event) => handleKeydown(event, index)}
					class="flex min-h-[var(--cre-touch-min)] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base leading-snug font-bold text-[var(--cre-text-brand)] transition-colors duration-150 hover:text-[var(--cre-header-blue-800)] sm:text-lg"
				>
					<span>{faq.question}</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
						class="h-5 w-5 shrink-0 text-[var(--cre-text-brand)] transition-transform duration-150 {isOpen
							? 'rotate-180'
							: ''}"
					>
						<path d="m6 9 6 6 6-6" />
					</svg>
				</button>
			</h3>
			<div
				id="faq-panel-{faq.id}"
				role="region"
				aria-labelledby="faq-btn-{faq.id}"
				hidden={!isOpen}
				class="pr-8 pb-5 text-base leading-relaxed text-[var(--cre-text-secondary)]"
			>
				<p class="max-w-[68ch]">{faq.answer}</p>
			</div>
		</div>
	{/each}
</div>
