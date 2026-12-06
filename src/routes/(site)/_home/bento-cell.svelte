<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { Pathname } from '$app/types';
	import { resolve } from '$app/paths';

	import { ArrowUpRight } from 'lucide-svelte';

	type Span = { md?: number; lg?: number; rowsLg?: number };

	let {
		tag,
		name,
		path,
		span = {},
		children
	}: {
		tag: string;
		name: string;
		path: Pathname;
		span?: Span;
		children: Snippet;
	} = $props();
</script>

<article
	class="bento-cell"
	aria-label="{name} demo"
	style:--span-md={span.md ?? 6}
	style:--span-lg={span.lg ?? span.md ?? 6}
	style:--rows-lg={span.rowsLg ?? 1}
>
	<header class="bento-cell-header">
		<h3 class="bento-cell-name">
			{name}
			<code class="bento-cell-tag">&lt;kit:{tag}&gt;</code>
		</h3>
		<kit:btn
			href={resolve(path)}
			icon
			size="sm"
			variant="text"
			rounded="full"
			aria-label="{name} documentation"
			tooltip="Docs"
			class="bento-cell-link"
		>
			<kit:icon size="sm">
				<ArrowUpRight />
			</kit:icon>
		</kit:btn>
	</header>

	<div class="bento-cell-stage">
		{@render children()}
	</div>
</article>

<style lang="scss">
	@use '$lib/styles/breakpoints' as *;

	.bento-cell {
		display: flex;
		flex-direction: column;
		gap: 10px;
		min-width: 0;
		padding: 10px;

		@include up(md) {
			grid-column: span var(--span-md);
		}

		@include up(lg) {
			grid-column: span var(--span-lg);
			grid-row: span var(--rows-lg);
		}
	}

	.bento-cell-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 8px 6px 2px 14px;
	}

	.bento-cell-name {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 4px 10px;
		font-size: var(--text-md);
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.bento-cell-tag {
		font-family: var(--font-mono);
		word-spacing: normal;
		font-size: var(--text-xs);
		font-weight: 400;
		color: var(--kit-color-text-muted);
	}

	.bento-cell :global(.bento-cell-link) {
		background-color: var(--site-raised);
	}

	.bento-cell-stage {
		display: flex;
		flex: 1;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 12px;
		min-height: 220px;
		padding: clamp(24px, 1rem + 2vw, 40px);
		border-radius: calc(var(--site-radius) - 10px);
		background-color: var(--site-raised);
	}
</style>
