<a href="#main-content" class="skip-link">Skip to main content</a>

<style>
	.skip-link {
		position: fixed;
		top: 0.75rem;
		left: 0.75rem;
		z-index: var(--cre-z-toast);
		display: inline-flex;
		align-items: center;
		min-height: var(--cre-touch-min);
		padding: 0.625rem 1.25rem;
		border-radius: var(--cre-radius-md);
		background-color: var(--cre-navy-900);
		color: var(--cre-white);
		font-size: var(--cre-text-sm);
		font-weight: 700;
		text-decoration: none;
		box-shadow: var(--cre-shadow-lg);
		transform: translateY(-200%);
		transition: transform var(--cre-duration-fast) var(--cre-ease-standard);
	}

	.skip-link:focus,
	.skip-link:focus-visible {
		transform: translateY(0);
		outline: 2px solid var(--cre-saffron-500);
		outline-offset: 2px;
		box-shadow: var(--cre-focus-ring), var(--cre-shadow-lg);
	}
</style>
