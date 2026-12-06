<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		id,
		eyebrow,
		description,
		level = 2,
		align = 'start',
		children
	}: {
		id?: string;
		eyebrow?: string;
		description?: Snippet;
		level?: 1 | 2 | 3;
		align?: 'start' | 'center';
		children: Snippet;
	} = $props();
</script>

<header class="sheet-heading" data-align={align}>
	{#if eyebrow}
		<p class="sheet-heading-eyebrow">{eyebrow}</p>
	{/if}

	<svelte:element this={`h${level}`} {id} class="sheet-heading-title" data-level={level}>
		{@render children()}
	</svelte:element>

	{#if description}
		<p class="sheet-heading-description">{@render description()}</p>
	{/if}
</header>

<style lang="scss">
	.sheet-heading {
		display: grid;
		gap: 16px;
		max-width: 64ch;

		&[data-align='center'] {
			margin: 0 auto;
			text-align: center;
			justify-items: center;
		}
	}

	.sheet-heading-eyebrow {
		justify-self: inherit;
		width: fit-content;
		padding: 4px 12px;
		border-radius: 999px;
		background-color: color-mix(in oklab, var(--kit-color-accent), transparent 90%);
		color: var(--site-accent-ink);
		font-size: var(--text-xs);
		font-weight: 600;
		line-height: 1.5;
	}

	.sheet-heading-title {
		font-family: var(--kit-font);
		font-weight: 700;
		line-height: 1.05;
		letter-spacing: -0.035em;
		text-wrap: balance;
		font-size: var(--text-5xl);

		&[data-level='1'] {
			font-size: var(--text-display);
			letter-spacing: -0.04em;
			line-height: 1.02;
		}

		&[data-level='3'] {
			font-size: var(--text-2xl);
			letter-spacing: -0.02em;
		}
	}

	.sheet-heading-description {
		font-size: var(--text-lead);
		line-height: 1.5;
		color: var(--kit-color-text-muted);
		text-wrap: pretty;

		:global(code) {
			font-family: var(--font-mono);
			word-spacing: normal;
			font-size: 0.9em;
			color: var(--kit-color-text);
		}
	}
</style>
