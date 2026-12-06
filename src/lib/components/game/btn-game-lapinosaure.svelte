<script lang="ts">
	import { ArrowUpRight } from 'lucide-svelte';

	let {
		ref = $bindable(null),
		expanded = false,
		controls,
		onclick
	}: {
		ref?: HTMLElement | null;
		expanded?: boolean;
		controls?: string;
		onclick?: () => void;
	} = $props();
</script>

<div class="lapinosaure">
	<kit:btn
		bind:ref
		rounded="full"
		variant="text"
		size="lg"
		aria-label="Play lapinosaure game"
		aria-expanded={expanded}
		aria-controls={controls}
		{onclick}
	>
		{#snippet prepend()}
			<span class="lapinosaure-avatar" aria-hidden="true"></span>
		{/snippet}

		<span class="lapinosaure-labels">
			<span class="label label-tiny">play lapinosaure</span>
			<span class="label label-short">echo "lapinosaure-game"</span>
			<span class="label label-idle">echo "run-lapinosaure-game"</span>
			<span class="label label-hover" aria-hidden="true">echo "i m a winner" &gt;&gt; launch!</span>
		</span>

		{#snippet append()}
			<span class="lapinosaure-go" aria-hidden="true">
				<kit:icon size="sm">
					<ArrowUpRight />
				</kit:icon>
			</span>
		{/snippet}
	</kit:btn>
</div>

<style lang="scss">
	@use '$lib/styles/breakpoints' as *;

	.lapinosaure {
		--ease: cubic-bezier(0.22, 1, 0.36, 1);
		--duration: 0.35s;

		display: flex;
		padding-block: 12px;

		> :global(.kit-btn) {
			--kit-btn-radius: 999px;

			gap: clamp(8px, 2.5vw, 12px);
			max-width: 100%;
			height: auto;
			padding: 6px;
			border: var(--lapikit-border);
			background-color: var(--site-panel);
			font-family: var(--font-mono);
			word-spacing: normal;
			font-size: var(--text-sm);
			font-weight: 500;
			transition:
				background-color var(--duration) var(--ease),
				border-color var(--duration) var(--ease);
		}
	}

	.lapinosaure-avatar {
		display: block;
		flex: none;
		width: 36px;
		height: 36px;
		border: 2px solid transparent;
		border-radius: 50%;
		background:
			url('$lib/assets/images/mascot/lapinosaure-with-glass.webp') 55% 2px / 30px auto no-repeat
				padding-box,
			linear-gradient(var(--site-raised), var(--site-raised)) padding-box,
			conic-gradient(var(--kit-color-accent) 0 50%, var(--kit-color-svelte) 50% 100%) border-box;
		transition: transform var(--duration) var(--ease);
	}

	.lapinosaure-labels {
		display: grid;
		justify-items: start;
		min-width: 0;

		> .label {
			grid-area: 1 / 1;
			max-width: 100%;
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;
			transition:
				opacity var(--duration) var(--ease),
				transform var(--duration) var(--ease);
		}
	}

	.label-idle,
	.label-hover {
		display: none;
	}

	.lapinosaure-go {
		display: grid;
		place-items: center;
		flex: none;
		width: 36px;
		height: 36px;
		border-radius: 50%;
		background-color: var(--site-raised);
		color: var(--kit-color-text);
		transition:
			background-color var(--duration) var(--ease),
			color var(--duration) var(--ease),
			transform var(--duration) var(--ease);
	}

	.lapinosaure:is(:hover, :focus-within) {
		> :global(.kit-btn) {
			border-color: color-mix(in oklab, var(--kit-color-accent), transparent 50%);
			background-color: color-mix(in oklab, var(--kit-color-accent), var(--site-panel) 92%);
		}

		.lapinosaure-avatar {
			animation: lapinosaure-hop 0.6s var(--ease);
		}

		.lapinosaure-go {
			background-color: var(--kit-color-accent);
			color: var(--kit-color-on-accent);
			transform: rotate(45deg);
		}
	}

	@media (max-width: 399.98px) {
		.label-short {
			display: none;
		}
	}

	@media (min-width: 400px) {
		.label-tiny {
			display: none;
		}
	}

	@include up(md) {
		.label-short {
			display: none;
		}

		.label-idle,
		.label-hover {
			display: inline;
		}

		.label-hover {
			opacity: 0;
			transform: translateY(6px);
		}

		.lapinosaure:is(:hover, :focus-within) {
			.label-idle {
				opacity: 0;
				transform: translateY(-6px);
			}

			.label-hover {
				opacity: 1;
				transform: translateY(0);
			}
		}
	}

	@keyframes lapinosaure-hop {
		40% {
			transform: translateY(-6px) rotate(-6deg);
		}

		70% {
			transform: translateY(1px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.lapinosaure {
			--duration: 0s;
		}

		.lapinosaure:is(:hover, :focus-within) .lapinosaure-avatar {
			animation: none;
		}
	}
</style>
