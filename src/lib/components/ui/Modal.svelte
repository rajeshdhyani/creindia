<script lang="ts">
	import type { Snippet } from 'svelte';

	type ModalSize = 'sm' | 'md' | 'lg';

	interface Props {
		open: boolean;
		title: string;
		description?: string;
		size?: ModalSize;
		onClose: () => void;
		children: Snippet;
	}

	let {
		open,
		title,
		description,
		size = 'md',
		onClose,
		children
	}: Props = $props();

	const uid = $props.id();
	const titleId = `${uid}-title`;
	const descriptionId = `${uid}-desc`;

	let closeButtonEl = $state<HTMLButtonElement | null>(null);
	let dialogEl = $state<HTMLDivElement | null>(null);

	const sizeClasses: Record<ModalSize, string> = {
		sm: 'max-w-md',
		md: 'max-w-lg',
		lg: 'max-w-2xl'
	};

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			onClose();
		}
	}

	$effect(() => {
		if (!open) return;

		const previousActive =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const previousOverflow = document.body.style.overflow;

		document.body.style.overflow = 'hidden';

		// Move focus to close button (or dialog container as fallback)
		(closeButtonEl ?? dialogEl)?.focus();

		function handleKeydown(e: KeyboardEvent) {
			if (e.key === 'Escape') {
				e.preventDefault();
				onClose();
			}
		}

		window.addEventListener('keydown', handleKeydown);

		return () => {
			window.removeEventListener('keydown', handleKeydown);
			document.body.style.overflow = previousOverflow;
			previousActive?.focus();
		};
	});
</script>

{#if open}
	<div
		role="presentation"
		class="fixed inset-0 z-[var(--cre-z-modal)] flex items-center justify-center bg-[rgb(4_33_71_/_60%)] p-4"
		onclick={handleBackdropClick}
	>
		<div
			bind:this={dialogEl}
			role="dialog"
			aria-modal="true"
			aria-labelledby={titleId}
			aria-describedby={description ? descriptionId : undefined}
			tabindex="-1"
			class="relative w-full {sizeClasses[size]} rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-elevated)] p-6 text-[var(--cre-text-primary)] shadow-[var(--cre-shadow-lg)]"
		>
			<div class="flex items-start justify-between gap-4">
				<div class="min-w-0">
					<h2
						id={titleId}
						class="text-xl font-bold leading-snug text-[var(--cre-text-brand)]"
					>
						{title}
					</h2>
					{#if description}
						<p id={descriptionId} class="mt-1 text-sm text-[var(--cre-text-secondary)]">
							{description}
						</p>
					{/if}
				</div>
				<button
					bind:this={closeButtonEl}
					type="button"
					aria-label="Close dialog"
					onclick={onClose}
					class="cre-btn inline-flex min-h-[var(--cre-touch-min)] min-w-[var(--cre-touch-min)] shrink-0 items-center justify-center rounded-[var(--cre-radius-md)] border border-transparent bg-transparent text-[var(--cre-text-secondary)] hover:bg-[var(--cre-bg-muted)] hover:text-[var(--cre-text-brand)] cursor-pointer"
				>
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
					>
						<path d="M18 6 6 18" />
						<path d="m6 6 12 12" />
					</svg>
				</button>
			</div>
			<div class="mt-4">
				{@render children()}
			</div>
		</div>
	</div>
{/if}
