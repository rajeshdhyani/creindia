<script lang="ts">
	import { UPI_DETAILS } from '$lib/data/conversion';

	interface Props {
		upiId?: string;
		label?: string;
	}

	let { upiId = UPI_DETAILS.upiId, label = 'Official UPI ID' }: Props = $props();

	let copyState = $state<'idle' | 'copied' | 'error'>('idle');
	let statusMessage = $state('');
	let resetTimer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => {
		return () => {
			if (resetTimer !== undefined) {
				clearTimeout(resetTimer);
				resetTimer = undefined;
			}
		};
	});

	function scheduleReset() {
		if (resetTimer !== undefined) {
			clearTimeout(resetTimer);
		}
		resetTimer = setTimeout(() => {
			copyState = 'idle';
			statusMessage = '';
			resetTimer = undefined;
		}, 4000);
	}

	function fallbackCopy(value: string): boolean {
		if (typeof document === 'undefined' || typeof document.execCommand !== 'function') {
			return false;
		}
		let textarea: HTMLTextAreaElement | null = null;
		try {
			textarea = document.createElement('textarea');
			textarea.value = value;
			textarea.setAttribute('readonly', '');
			textarea.style.position = 'fixed';
			textarea.style.top = '-9999px';
			textarea.style.opacity = '0';
			document.body.appendChild(textarea);
			textarea.select();
			return document.execCommand('copy');
		} catch {
			return false;
		} finally {
			if (textarea && textarea.parentNode) {
				textarea.parentNode.removeChild(textarea);
			}
		}
	}

	async function copyUpi() {
		let copied = false;

		if (
			typeof navigator !== 'undefined' &&
			navigator.clipboard &&
			typeof navigator.clipboard.writeText === 'function'
		) {
			try {
				await navigator.clipboard.writeText(upiId);
				copied = true;
			} catch {
				copied = false;
			}
		}

		if (!copied) {
			copied = fallbackCopy(upiId);
		}

		if (copied) {
			copyState = 'copied';
			statusMessage = `Copied ${upiId} to your clipboard.`;
			scheduleReset();
		} else {
			copyState = 'error';
			statusMessage = 'Select the UPI ID above and press Ctrl+C (Cmd+C on Mac) to copy.';
		}
	}
</script>

<div
	class="rounded-[var(--cre-radius-md)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-4"
>
	<p class="text-xs font-semibold tracking-wide text-[var(--cre-text-secondary)] uppercase">
		{label}
	</p>

	<div class="mt-2 flex flex-wrap items-center justify-between gap-3">
		<code class="select-all font-mono text-lg font-bold text-[var(--cre-text-brand)] break-all">
			{upiId}
		</code>

		<button
			type="button"
			onclick={copyUpi}
			class="cre-btn inline-flex min-h-[var(--cre-touch-min)] cursor-pointer items-center justify-center gap-2 rounded-[var(--cre-radius-md)] border border-transparent bg-[var(--cre-navy-900)] px-4 py-2 text-sm font-bold text-white hover:bg-[var(--cre-header-blue-800)]"
		>
			{#if copyState === 'copied'}
				<svg
					class="h-4 w-4 shrink-0"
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
				<span>UPI ID copied</span>
			{:else}
				<svg
					class="h-4 w-4 shrink-0"
					viewBox="0 0 20 20"
					fill="currentColor"
					aria-hidden="true"
				>
					<path
						d="M7 3.5A1.5 1.5 0 0 1 8.5 2h3.879a1.5 1.5 0 0 1 1.06.44l3.122 3.12A1.5 1.5 0 0 1 17 6.622V12.5a1.5 1.5 0 0 1-1.5 1.5h-1v-3.379a3 3 0 0 0-.879-2.121L10.5 5.379A3 3 0 0 0 8.379 4.5H7v-1Z"
					/>
					<path
						d="M4.5 6A1.5 1.5 0 0 0 3 7.5v9A1.5 1.5 0 0 0 4.5 18h7a1.5 1.5 0 0 0 1.5-1.5v-5.879a1.5 1.5 0 0 0-.44-1.06L9.44 6.439A1.5 1.5 0 0 0 8.378 6H4.5Z"
					/>
				</svg>
				<span>Copy UPI ID</span>
			{/if}
		</button>
	</div>

	<div role="status" aria-live="polite" class="mt-2.5 min-h-[1.25rem]">
		{#if copyState === 'copied'}
			<p
				class="inline-flex items-center gap-1.5 rounded-[var(--cre-radius-sm)] border border-[var(--cre-success-200)] bg-[var(--cre-success-50)] px-2.5 py-1 text-xs font-semibold text-[var(--cre-success-800)]"
			>
				<svg
					class="h-3.5 w-3.5 shrink-0"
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
				<span>{statusMessage}</span>
			</p>
		{:else if copyState === 'error'}
			<p
				class="inline-flex items-center gap-1.5 rounded-[var(--cre-radius-sm)] border border-[var(--cre-warning-200)] bg-[var(--cre-warning-50)] px-2.5 py-1 text-xs font-semibold text-[var(--cre-warning-800)]"
			>
				<svg
					class="h-3.5 w-3.5 shrink-0"
					viewBox="0 0 20 20"
					fill="currentColor"
					aria-hidden="true"
				>
					<path
						fill-rule="evenodd"
						d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-7-4a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM9 9a.75.75 0 0 0 0 1.5h.253a.25.25 0 0 1 .244.304l-.459 2.066A1.75 1.75 0 0 0 10.747 15H11a.75.75 0 0 0 0-1.5h-.253a.25.25 0 0 1-.244-.304l.459-2.066A1.75 1.75 0 0 0 9.253 9H9Z"
						clip-rule="evenodd"
					/>
				</svg>
				<span>{statusMessage}</span>
			</p>
		{/if}
	</div>
</div>
