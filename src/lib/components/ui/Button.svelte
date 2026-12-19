<script lang="ts">
	import type { Snippet } from 'svelte';

	type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'success' | 'danger' | 'ghost';
	type ButtonSize = 'sm' | 'md' | 'lg';

	interface Props {
		variant?: ButtonVariant;
		size?: ButtonSize;
		href?: string;
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
		fullWidth?: boolean;
		target?: string;
		rel?: string;
		ariaLabel?: string;
		class?: string;
		onclick?: (e: MouseEvent) => void;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		href,
		type = 'button',
		disabled = false,
		fullWidth = false,
		target,
		rel,
		ariaLabel,
		class: className = '',
		onclick,
		children
	}: Props = $props();

	const variantClasses: Record<ButtonVariant, string> = {
		primary:
			'bg-[var(--cre-navy-900)] text-white border-transparent hover:bg-[var(--cre-header-blue-800)]',
		secondary:
			'bg-[var(--cre-bg-surface)] text-[var(--cre-text-brand)] border-[var(--cre-border-strong)] hover:bg-[var(--cre-navy-50)]',
		accent:
			'bg-[var(--cre-saffron-500)] text-[var(--cre-ink-900)] border-transparent hover:bg-[var(--cre-saffron-400)]',
		success:
			'bg-[var(--cre-green-700)] text-white border-transparent hover:bg-[var(--cre-green-800)]',
		danger:
			'bg-[var(--cre-error-700)] text-white border-transparent hover:bg-[var(--cre-error-800)]',
		ghost:
			'bg-transparent text-[var(--cre-text-brand)] border-transparent hover:bg-[var(--cre-bg-muted)]'
	};

	const sizeClasses: Record<ButtonSize, string> = {
		sm: 'px-3.5 py-2 text-sm',
		md: 'px-5 py-2.5 text-base',
		lg: 'px-6 py-3 text-lg'
	};

	const computedRel = $derived(
		target === '_blank'
			? rel
				? Array.from(new Set([...rel.split(/\s+/).filter(Boolean), 'noopener', 'noreferrer'])).join(
						' '
					)
				: 'noopener noreferrer'
			: rel
	);

	const classes = $derived(
		[
			'cre-btn',
			'inline-flex items-center justify-center gap-2 min-h-[var(--cre-touch-min)] font-bold leading-[1.2] rounded-[var(--cre-radius-md)] border-[1.5px] no-underline cursor-pointer',
			variantClasses[variant],
			sizeClasses[size],
			fullWidth ? 'w-full' : '',
			disabled ? 'opacity-55 cursor-not-allowed' : '',
			className
		]
			.filter(Boolean)
			.join(' ')
	);

	function handleButtonClick(e: MouseEvent) {
		if (disabled) {
			e.preventDefault();
			return;
		}
		onclick?.(e);
	}
</script>

{#if href !== undefined}
	<a
		href={disabled ? undefined : href}
		{target}
		rel={computedRel}
		aria-label={ariaLabel}
		aria-disabled={disabled ? 'true' : undefined}
		tabindex={disabled ? -1 : undefined}
		class={classes}
		onclick={handleButtonClick}
	>
		{@render children()}
	</a>
{:else}
	<button {type} {disabled} aria-label={ariaLabel} class={classes} onclick={handleButtonClick}>
		{@render children()}
	</button>
{/if}
