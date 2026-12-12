<script lang="ts">
	import { untrack } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import type { Path } from '$app/types';
	import type { NavPage } from '#lib/types.js';
	import { useAccordion } from 'lapikit/hooks';
	import { npmState } from '#lib/state/npm.svelte.ts';
	import { isCurrentPath, pageFreshness } from '#lib/utils/index.ts';

	import {
		Braces,
		Container,
		GitMerge,
		Puzzle,
		SquareFunction,
		ToolCase,
		VectorSquare
	} from 'lucide-svelte';

	let { onnavigate }: { onnavigate?: () => void } = $props();

	const deprecated_label = 'Deprecated';
	const deprecatedIndex = 0;
	const now = Date.now();

	const section_icons: Record<string, typeof Container> = {
		'Getting Started': Container,
		Essentials: ToolCase,
		Components: Puzzle,
		'Stores and Hooks': SquareFunction,
		Helpers: Braces,
		'Extra Topics': VectorSquare
	};

	const navigation = $derived(page.data.navigation ?? []);
	const sections = $derived(navigation.filter(({ label }) => label !== deprecated_label));
	const deprecated = $derived(
		navigation.find(({ label }) => label === deprecated_label)?.pages ?? []
	);
	const accordion = useAccordion();

	const releases = $derived([
		{
			label: 'main',
			color: 'info',
			version: npmState.version.latest || '—'
		},

		{
			label: 'insiders',
			color: 'warning',
			version: npmState.version.insiders?.replace('v0.0.0-', '') || '—'
		}
	]);

	let nav: HTMLElement | undefined = $state();

	untrack(() => {
		if (deprecated.some(({ url }) => isCurrentPath(page.url.pathname, url))) {
			accordion.toggle(deprecatedIndex);
		}
	});

	$effect(() => {
		if (!nav || !page.url.pathname) return;
		nav.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' });
	});
</script>

{#snippet pageLink(navPage: NavPage)}
	{@const { label, url } = navPage}
	{@const freshness = pageFreshness(navPage, now)}
	{@const current = isCurrentPath(page.url.pathname, url)}
	<li>
		<a
			href={resolve(url as Path)}
			class:is-current={current}
			aria-current={current ? 'page' : undefined}
			onclick={onnavigate}
		>
			<span>{label}</span>
			{#if freshness === 'new'}
				<span class="docs-nav-new">New</span>
			{:else if freshness === 'updated'}
				<kit:icon
					size="sm"
					tooltip={{ label: 'Recently updated', location: 'top', delayDuration: 200 }}
				>
					<span class="docs-nav-updated"></span>
				</kit:icon>
			{/if}
		</a>
	</li>
{/snippet}

<div class="docs-nav">
	<nav bind:this={nav} class="docs-nav-links" aria-label="Documentation">
		{#each sections as { label, pages } (label)}
			{@const Icon = section_icons[label]}
			<div class="docs-nav-group">
				<p class="docs-nav-group-title">
					<kit:icon size="sm">
						{#if Icon}
							<Icon />
						{/if}
					</kit:icon>
					<span class="docs-nav-group-label">{label}</span>
				</p>
				<ul>
					{#each pages as navPage (navPage.url)}
						{@render pageLink(navPage)}
					{/each}
				</ul>
			</div>
		{/each}

		{#if deprecated.length}
			<kit:accordion class="docs-nav-deprecated" variant="text" density="compact" rounded="0">
				<kit:accordion-item
					index={deprecatedIndex}
					text={deprecated_label}
					open={accordion.values.includes(deprecatedIndex)}
					toggle={accordion.toggle}
				>
					<ul>
						{#each deprecated as navPage (navPage.url)}
							{@render pageLink(navPage)}
						{/each}
					</ul>
				</kit:accordion-item>
			</kit:accordion>
		{/if}
	</nav>

	<dl class="docs-nav-release">
		{#each releases as { label, color, version } (label)}
			<div class="docs-nav-release-row">
				<dt>
					<kit:chip size="sm" {color}>
						{#snippet prepend()}
							<kit:icon size="xs"><GitMerge /></kit:icon>
						{/snippet}
						{label}
					</kit:chip>
				</dt>
				<dd>{version}</dd>
			</div>
		{/each}
	</dl>
</div>

<style lang="scss">
	@use '#lib/styles/scrollbar' as *;
	.docs-nav {
		display: flex;
		flex-direction: column;
		min-height: 0;
		height: 100%;
	}

	.docs-nav-links {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		padding-block: 12px 8px;
		@include quiet-scrollbar;

		ul {
			margin: 0;
			padding: 0;
			list-style: none;
		}

		a {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 8px;
			margin-inline: 8px;
			padding: 6px 12px;
			border-radius: 999px;
			color: var(--kit-color-text-muted);
			font-size: var(--text-sm);
			text-decoration: none;
			transition:
				color 0.2s ease,
				background-color 0.2s ease;

			&:hover,
			&:focus-visible {
				background-color: var(--site-panel-strong);
				color: var(--kit-color-text);
			}

			&.is-current {
				background-color: color-mix(in oklab, var(--kit-color-accent), transparent 92%);
				color: var(--site-accent-ink);
				font-weight: 600;
			}
		}

		:global(.docs-nav-deprecated) {
			border-top: 1px solid var(--kit-color-border);
			opacity: 0.6;
		}
	}

	.docs-nav-group {
		padding-block: 12px;

		& + & {
			margin-top: 8px;
		}
	}

	.docs-nav-group-title {
		display: flex;
		align-items: center;
		gap: 8px;
		min-height: 1.5em;
		margin: 0 0 6px;
		padding-inline: 20px;
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--kit-color-text);
	}

	.docs-nav-group-label {
		text-box: trim-both cap alphabetic;
	}

	.docs-nav-new {
		flex-shrink: 0;
		padding: 3px 8px;
		border-radius: 999px;
		background-color: color-mix(in oklab, var(--kit-color-accent), transparent 88%);
		color: var(--site-accent-ink);
		font-size: var(--text-2xs);
		font-weight: 600;
		line-height: 1;
	}

	.docs-nav-updated {
		display: grid;
		place-items: center;
		width: 20px;
		height: 20px;
		margin-inline-end: -3px;

		&::before {
			content: '';
			width: 6px;
			height: 6px;
			border-radius: 50%;
			background-color: var(--kit-color-accent);
		}
	}

	.docs-nav-release {
		display: grid;
		gap: 8px;
		flex-shrink: 0;
		margin: 8px;
		padding: 16px 12px;
		border-radius: var(--site-radius-sm);
		background-color: var(--site-panel);
	}

	.docs-nav-release-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;

		dd {
			margin: 0;
			font-family: var(--font-mono);
			word-spacing: normal;
			font-size: var(--text-2xs);
			color: var(--kit-color-text-muted);
		}
	}
</style>
