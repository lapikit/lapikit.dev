<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { links } from '$lib/constants';
	import { site_links } from '$lib/site-links';
	import { githubState } from '$lib/state/github.svelte';
	import { getNavContext } from '$lib/state/nav.svelte';

	import { Menu, Star } from 'lucide-svelte';

	import SearchBtn from '$lib/components/search/search-btn.svelte';
	import Settings from '$lib/components/settings/settings.svelte';
	import NavbarList from '$lib/components/layout/navbar-list.svelte';
	import Brand from '$lib/components/layout/brand.svelte';

	const min_stars_shown = 10;

	const github = links['github-repo-lapikit'];
	const discord = links['discord'];

	const nav = getNavContext();
	const showStars = $derived(githubState.starsCount >= min_stars_shown);
	const hasDocsMenu = $derived(page.route.id?.startsWith('/docs') ?? false);

	const loadHeaderDrawer = () => import('$lib/components/layout/header-drawer.svelte');
	let headerDrawerRequested = $state(false);

	function toggleMenu() {
		headerDrawerRequested = true;
		nav.toggle();
	}
</script>

<kit:appbar
	sticky
	class="app-header site-chrome"
	class:has-docs-menu={hasDocsMenu}
	classContent="app-header-bar"
>
	<Brand />

	<nav class="header-nav" aria-label="Main">
		<NavbarList data={site_links.app} />
	</nav>

	<div class="header-actions">
		<span class="header-search-full"><SearchBtn density="compact" /></span>
		<span class="header-search-icon"><SearchBtn onlyBtn /></span>

		<kit:btn
			href={github.url}
			target="_blank"
			rel="noopener noreferrer"
			icon={!showStars}
			variant="text"
			density="compact"
			aria-label={showStars ? `Lapikit on GitHub, ${githubState.stars} stars` : 'Lapikit on GitHub'}
		>
			<kit:icon>{@html github.icon}</kit:icon>
			{#if showStars}
				<span class="header-stars" aria-hidden="true">
					{githubState.stars}
					<kit:icon size="xs" class="header-star"><Star /></kit:icon>
				</span>
			{/if}
		</kit:btn>

		<span class="header-discord">
			<kit:btn
				href={discord.url}
				target="_blank"
				rel="noopener noreferrer"
				icon
				variant="text"
				density="compact"
				aria-label="Join the Discord community"
			>
				<kit:icon>{@html discord.icon}</kit:icon>
			</kit:btn>
		</span>

		<Settings density="compact" variant="text" />

		<span class="header-cta">
			<kit:btn
				href={resolve('/docs/getting-started')}
				color="accent"
				density="compact"
				rounded="full"
			>
				Get started
			</kit:btn>
		</span>

		<span class="header-menu">
			<kit:btn
				icon
				variant="text"
				density="compact"
				aria-label="Open navigation"
				aria-expanded={nav.open}
				onclick={toggleMenu}
			>
				<kit:icon><Menu /></kit:icon>
			</kit:btn>
		</span>
	</div>
</kit:appbar>

{#if headerDrawerRequested}
	{#await loadHeaderDrawer() then { default: HeaderDrawer }}
		<HeaderDrawer data={site_links.app} />
	{/await}
{/if}

<style lang="scss">
	@use '$lib/styles/breakpoints' as *;

	:global(header.kit-appbar.app-header .kit-btn) {
		--kit-btn-radius: 999px;
	}

	:global(header.kit-appbar.app-header) {
		--kit-appbar-bg: color-mix(in oklab, var(--kit-color-surface), transparent 22%);
		--kit-appbar-h: 64px;
		--kit-appbar-gap: 0;
		--kit-appbar-px: var(--lapikit-spacing-block);
		--kit-appbar-py: 0;
		--kit-appbar-z-index: 2000;

		border-bottom: 1px solid color-mix(in oklab, var(--kit-color-border), transparent 30%);
		backdrop-filter: saturate(180%) blur(20px);

		:global(.app-header-bar) {
			align-self: stretch;
			align-items: stretch;
			max-width: calc(var(--lapikit-container-size) - 2 * var(--lapikit-spacing-block));
			transition: max-width 0.45s cubic-bezier(0.22, 1, 0.36, 1);

			@media (prefers-reduced-motion: reduce) {
				transition: none;
			}
		}

		:global(.app-header-bar > .brand) {
			--brand-logo-width: 36px;
			--brand-logo-height: 52px;
		}
	}

	.header-nav {
		display: none;
		flex: 1 1 0;
		align-items: center;
		min-width: 0;
		padding-inline: 16px;

		@include up(lg) {
			padding-inline: 40px 16px;
		}

		@include up(md) {
			display: flex;
		}
	}

	.header-actions {
		display: flex;
		align-items: center;
		gap: 2px;
		margin-inline-start: auto;

		@include up(md) {
			padding-inline: 16px;
		}
	}

	.header-stars {
		display: none;
		align-items: center;
		gap: 3px;
		margin-inline-start: 6px;
		font-size: var(--text-sm);
		font-variant-numeric: tabular-nums;

		:global(.header-star) {
			color: var(--kit-color-star);
		}

		:global(.header-star svg) {
			fill: currentColor;
		}
	}

	.header-search-full,
	.header-discord,
	.header-cta {
		display: none;
	}

	.header-search-icon,
	.header-menu {
		display: contents;
	}

	@include up(md) {
		.header-stars {
			display: inline-flex;
		}

		.header-cta {
			display: contents;
		}

		.header-menu {
			display: none;
		}

		:global(.has-docs-menu) .header-menu {
			display: contents;
		}
	}

	@include up(lg) {
		:global(.has-docs-menu) .header-menu {
			display: none;
		}

		.header-discord,
		.header-search-full {
			display: contents;
		}

		.header-search-icon {
			display: none;
		}
	}
</style>
