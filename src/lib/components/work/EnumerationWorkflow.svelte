<script lang="ts">
	import { Badge, Button } from '$lib/components/ui';
	import {
		ENUMERATION_PLATFORM,
		ENUMERATION_STEPS,
		type EnumerationPlatform,
		type EnumerationStep
	} from '$lib/data';

	interface Props {
		steps?: readonly EnumerationStep[];
		platform?: EnumerationPlatform;
		headingId?: string;
	}

	let {
		steps = ENUMERATION_STEPS,
		platform = ENUMERATION_PLATFORM,
		headingId = 'enumeration-heading'
	}: Props = $props();

	let activeIndex = $state(0);
	let stepButtons: Array<HTMLButtonElement | null> = $state([]);

	type WorkflowPhase = {
		readonly id: 'plan' | 'capture' | 'verify';
		readonly label: string;
		readonly rangeLabel: string;
		readonly badgeVariant: 'info' | 'teal' | 'success';
		readonly stepIndices: readonly number[];
	};

	function getPhaseForStep(stepNumber: number): 'plan' | 'capture' | 'verify' {
		if (stepNumber <= 3) return 'plan';
		if (stepNumber <= 7) return 'capture';
		return 'verify';
	}

	const phases: readonly WorkflowPhase[] = $derived.by(() => {
		const planIndices: number[] = [];
		const captureIndices: number[] = [];
		const verifyIndices: number[] = [];

		steps.forEach((item, index) => {
			const phase = getPhaseForStep(item.step);
			if (phase === 'plan') planIndices.push(index);
			else if (phase === 'capture') captureIndices.push(index);
			else verifyIndices.push(index);
		});

		const formatRange = (indices: number[]) => {
			if (indices.length === 0) return '';
			const first = steps[indices[0]]?.step;
			const last = steps[indices[indices.length - 1]]?.step;
			return first === last ? `Step ${first}` : `Steps ${first}–${last}`;
		};

		return [
			{
				id: 'plan',
				label: 'Plan',
				rangeLabel: formatRange(planIndices),
				badgeVariant: 'info',
				stepIndices: planIndices
			},
			{
				id: 'capture',
				label: 'Capture',
				rangeLabel: formatRange(captureIndices),
				badgeVariant: 'teal',
				stepIndices: captureIndices
			},
			{
				id: 'verify',
				label: 'Verify',
				rangeLabel: formatRange(verifyIndices),
				badgeVariant: 'success',
				stepIndices: verifyIndices
			}
		];
	});

	const safeIndex = $derived(
		steps.length > 0 ? Math.min(Math.max(activeIndex, 0), steps.length - 1) : 0
	);
	const activeStep = $derived(steps[safeIndex]);
	const activePhaseMeta = $derived.by(() => {
		if (!activeStep) return phases[0];
		const phaseId = getPhaseForStep(activeStep.step);
		return phases.find((p) => p.id === phaseId) ?? phases[0];
	});
	const panelId = 'enumeration-step-detail';

	function selectStep(index: number, focusButton = false) {
		if (steps.length === 0) return;
		const next = Math.min(Math.max(index, 0), steps.length - 1);
		activeIndex = next;
		if (focusButton) {
			stepButtons[next]?.focus();
		}
	}

	function handleStepperKeydown(event: KeyboardEvent) {
		if (steps.length === 0) return;

		let nextIndex: number | null = null;
		if (event.key === 'ArrowRight') {
			nextIndex = Math.min(safeIndex + 1, steps.length - 1);
		} else if (event.key === 'ArrowLeft') {
			nextIndex = Math.max(safeIndex - 1, 0);
		} else if (event.key === 'Home') {
			nextIndex = 0;
		} else if (event.key === 'End') {
			nextIndex = steps.length - 1;
		}

		if (nextIndex !== null) {
			event.preventDefault();
			selectStep(nextIndex, true);
		}
	}
</script>

<div class="space-y-8">
	<div class="max-w-[var(--cre-measure)] space-y-3">
		<Badge variant="teal">Standard Operating Procedure</Badge>
		<h2
			id={headingId}
			class="text-3xl font-bold tracking-tight text-[var(--cre-text-brand)] md:text-4xl"
		>
			9-Step Free-Roaming Dog Enumeration Workflow
		</h2>
		<p class="text-base leading-relaxed text-[var(--cre-text-secondary)] md:text-lg">
			Every field survey follows a repeatable five-day photographic sight-resight protocol linking
			GPS-anchored tracks, offline mobile capture, and analyst verification. Select any step or use
			Left and Right arrow keys to inspect each stage.
		</p>
	</div>

	<div
		role="group"
		aria-label="Enumeration workflow steps"
		class="grid grid-cols-1 gap-5 lg:grid-cols-12"
	>
		{#each phases as phase, phaseIdx (phase.id)}
			{@const colSpan =
				phase.id === 'plan'
					? 'lg:col-span-4'
					: phase.id === 'capture'
						? 'lg:col-span-5'
						: 'lg:col-span-3'}
			<div class="flex flex-col gap-3 {colSpan}">
				<div class="flex items-center justify-between gap-2 border-b border-[var(--cre-border-default)] pb-2">
					<div class="flex items-center gap-2">
						<span
							class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--cre-navy-900)] text-xs font-bold text-white"
							aria-hidden="true"
						>
							{phaseIdx + 1}
						</span>
						<span class="text-sm font-bold tracking-wide text-[var(--cre-text-brand)] uppercase">
							{phase.label}
						</span>
					</div>
					<span class="text-xs font-medium text-[var(--cre-text-muted)]">{phase.rangeLabel}</span>
				</div>

				<div class="grid grid-cols-1 gap-2">
					{#each phase.stepIndices as idx (steps[idx].step)}
						{@const item = steps[idx]}
						{@const isActive = idx === safeIndex}
						<button
							bind:this={stepButtons[idx]}
							type="button"
							aria-current={isActive ? 'step' : undefined}
							aria-pressed={isActive}
							aria-controls={panelId}
							onclick={() => selectStep(idx)}
							onkeydown={handleStepperKeydown}
							class="flex min-h-[var(--cre-touch-min)] w-full cursor-pointer items-center gap-3 rounded-[var(--cre-radius-md)] border px-3.5 py-2.5 text-left transition-colors {isActive
								? 'border-[var(--cre-navy-900)] bg-[var(--cre-navy-900)] text-white'
								: 'border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] text-[var(--cre-text-primary)] hover:border-[var(--cre-border-strong)] hover:bg-[var(--cre-navy-50)]'}"
						>
							<span
								class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--cre-radius-sm)] font-mono text-xs font-bold {isActive
									? 'bg-white text-[var(--cre-navy-900)]'
									: 'bg-[var(--cre-bg-muted)] text-[var(--cre-text-brand)]'}"
							>
								{String(item.step).padStart(2, '0')}
							</span>
							<span class="text-sm leading-snug font-semibold">
								<span class="sr-only">Step {item.step}: </span>{item.title}
							</span>
						</button>
					{/each}
				</div>
			</div>
		{/each}
	</div>

	{#if activeStep}
		<div
			id={panelId}
			role="region"
			aria-live="polite"
			aria-labelledby="enumeration-active-step-title"
			class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-default)] bg-[var(--cre-bg-surface)] p-6 md:p-8"
		>
			<div class="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
				<div class="max-w-[var(--cre-measure)] space-y-3">
					<div class="flex flex-wrap items-center gap-2.5">
						<Badge variant={activePhaseMeta.badgeVariant}>Phase: {activePhaseMeta.label}</Badge>
						<span class="font-mono text-xs font-semibold text-[var(--cre-text-muted)]">
							Step {activeStep.step} of {steps.length}
						</span>
					</div>

					<h3
						id="enumeration-active-step-title"
						class="text-2xl font-bold text-[var(--cre-text-brand)]"
					>
						Step {activeStep.step}: {activeStep.title}
					</h3>

					<p class="text-base leading-relaxed text-[var(--cre-text-secondary)]">
						{activeStep.description}
					</p>

					{#if activeStep.step === 9 && platform.dogIdExample}
						<p class="pt-1 text-sm text-[var(--cre-text-secondary)]">
							Example assigned Unique Dog ID:
							<code
								class="ml-1 rounded-[var(--cre-radius-sm)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-muted)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--cre-text-brand)]"
							>
								{platform.dogIdExample}
							</code>
						</p>
					{/if}
				</div>

				<div class="flex shrink-0 flex-wrap items-center gap-3">
					<Button
						variant="secondary"
						size="sm"
						disabled={safeIndex === 0}
						onclick={() => selectStep(safeIndex - 1)}
					>
						Previous step
					</Button>
					<Button
						variant="primary"
						size="sm"
						disabled={safeIndex === steps.length - 1}
						onclick={() => selectStep(safeIndex + 1)}
					>
						Next step
					</Button>
				</div>
			</div>
		</div>
	{/if}

	<div
		class="rounded-[var(--cre-radius-lg)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-surface)] p-6 md:p-7"
	>
		<div class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
			<div class="space-y-2 lg:col-span-4">
				<h3 class="text-lg font-bold text-[var(--cre-text-brand)]">Platform Architecture</h3>
				<p class="text-sm leading-relaxed text-[var(--cre-text-secondary)]">
					Built for dependable field performance across variable-connectivity districts, with
					encrypted APIs, structured longitudinal storage, and human-verified deduplication.
				</p>
			</div>

			<div class="space-y-4 lg:col-span-8">
				<ul class="flex flex-wrap gap-2" aria-label="Enumeration platform technology stack">
					{#each platform.stack as item (item)}
						<li
							class="rounded-[var(--cre-radius-md)] border border-[var(--cre-border-subtle)] bg-[var(--cre-bg-muted)] px-3 py-1.5 text-xs font-semibold text-[var(--cre-text-primary)]"
						>
							{item}
						</li>
					{/each}
				</ul>

				<ul class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
					{#each platform.capabilities as capability (capability)}
						<li class="flex items-start gap-2 text-sm leading-snug text-[var(--cre-text-secondary)]">
							<svg
								class="mt-0.5 h-4 w-4 shrink-0 text-[var(--cre-green-700)]"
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
							<span>{capability}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>
</div>
