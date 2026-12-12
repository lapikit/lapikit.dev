<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import type { Path } from '$app/types';
	import type { AppNavItem } from '#lib/types.js';
	import { capitalize, isCurrentPath } from '#lib/utils/index.ts';
	import { links, type LinkName } from '#lib/constants.ts';
	import { getNavContext } from '#lib/state/nav.svelte.ts';

	import { ArrowRight, X } from 'lucide-svelte';

	import Brand from '#lib/components/layout/brand.svelte';
	import DocsNav from '#lib/components/docs/docs-nav.svelte';
	import SearchBtn from '#lib/components/search/search-btn.svelte';
	import ThemeSwitcher from '#lib/components/settings/theme-switcher.svelte';

	type DrawerItem = { label: string; path: Path };

	let { data }: { data: AppNavItem[] } = $props();

	const nav = getNavContext();
	const isDocs = $derived(page.route.id?.startsWith('/docs') ?? false);
	const socials: LinkName[] = ['github', 'discord', 'npm', 'instagram'];

	const items: DrawerItem[] = $derived(
		data.flatMap(({ label, path, child }) =>
			path
				? [{ label, path: path as Path }]
				: (child ?? []).map((item) => ({ label: item.label, path: item.path as Path }))
		)
	);

	let dialog: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialog) return;

		if (nav.open && !dialog.open) {
			dialog.showModal();
			dialog.querySelector<HTMLElement>('[data-drawer-close]')?.focus();
			dialog.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' });
		} else if (!nav.open && dialog.open) {
			dialog.close();
		}
	});

	function closeOnBackdrop(event: MouseEvent) {
		if (event.target === dialog) nav.close();
	}
</script>

<dialog
	bind:this={dialog}
	class="header-drawer site-chrome"
	aria-label="Navigation"
	onclose={nav.close}
	onclick={closeOnBackdrop}
>
	<div class="header-drawer-panel">
		<div class="header-drawer-top">
			<Brand onclick={nav.close} />

			<kit:btn
				data-drawer-close
				icon
				variant="text"
				density="compact"
				aria-label="Close navigation"
				onclick={nav.close}
			>
				<kit:icon><X /></kit:icon>
			</kit:btn>
		</div>

		<div class="header-drawer-search">
			<SearchBtn block />
		</div>

		{#if isDocs}
			<div class="header-drawer-docs">
				<DocsNav onnavigate={nav.close} />
			</div>
		{:else}
			<nav class="header-drawer-nav" aria-label="Main">
				<ul>
					{#each items as { label, path } (label)}
						{@const current = isCurrentPath(page.url.pathname, path)}
						<li>
							<a
								href={resolve(path)}
								class:is-current={current}
								aria-current={current ? 'page' : undefined}
								onclick={nav.close}
							>
								{capitalize(label)}
								<kit:icon size="sm"><ArrowRight /></kit:icon>
							</a>
						</li>
					{/each}
				</ul>
			</nav>
		{/if}

		<div class="header-drawer-bottom">
			<kit:btn
				href={resolve('docs/getting-started')}
				color="accent"
				size="lg"
				rounded="full"
				block
				onclick={nav.close}
			>
				Get started
			</kit:btn>

			<div class="header-drawer-meta">
				<div class="header-drawer-socials">
					{#each socials as name (name)}
						{@const link = links[name]}
						<kit:btn
							href={link.url}
							target="_blank"
							rel="noopener noreferrer"
							icon
							variant="text"
							density="compact"
							aria-label={capitalize(name)}
						>
							<kit:icon>{@html link.icon}</kit:icon>
						</kit:btn>
					{/each}
				</div>

				<ThemeSwitcher />
			</div>
		</div>
	</div>
</dialog>

<style lang="scss">
	:global(html:has(.header-drawer[open])) {
		overflow: hidden;
	}

	.header-drawer {
		--drawer-inset: clamp(6px, 2vw, 10px);
		--drawer-pad: clamp(10px, 3vw, 14px);

		position: fixed;
		inset-block: var(--drawer-inset);
		inset-inline: auto var(--drawer-inset);
		width: min(380px, 100vw - 2 * var(--drawer-inset));
		max-width: none;
		height: auto;
		max-height: none;
		margin: 0;
		padding: 0;
		overflow: hidden;
		border: var(--lapikit-border);
		border-radius: var(--site-radius);
		background-color: var(--kit-color-surface);
		color: var(--kit-color-text);
		box-shadow: 0 32px 64px -32px color-mix(in oklab, var(--kit-color-shadow), transparent 40%);
		transform: translateX(calc(100% + 2 * var(--drawer-inset)));
		transition:
			transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
			overlay 0.35s ease allow-discrete,
			display 0.35s ease allow-discrete;

		&[open] {
			transform: translateX(0);

			@starting-style {
				transform: translateX(calc(100% + 2 * var(--drawer-inset)));
			}
		}

		&::backdrop {
			background: color-mix(in oklab, var(--kit-color-shadow), transparent 65%);
			backdrop-filter: blur(6px);
			opacity: 0;
			transition:
				opacity 0.3s ease,
				overlay 0.3s ease allow-discrete,
				display 0.3s ease allow-discrete;
		}

		&[open]::backdrop {
			opacity: 1;

			@starting-style {
				opacity: 0;
			}
		}

		@media (prefers-reduced-motion: reduce) {
			transition: none;

			&::backdrop {
				transition: none;
			}
		}

		:global(.kit-btn) {
			--kit-btn-radius: 999px;
		}
	}

	.header-drawer-panel {
		display: flex;
		flex-direction: column;
		gap: var(--drawer-pad);
		height: 100%;
		padding: var(--drawer-pad);
	}

	.header-drawer-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-shrink: 0;
		padding: 4px 0 0 10px;

		:global(.brand) {
			--brand-logo-width: 32px;
			--brand-logo-height: 46px;
		}
	}

	.header-drawer-search {
		flex-shrink: 0;

		:global(.kit-btn) {
			justify-content: flex-start;
			background-color: var(--site-panel);
		}
	}

	.header-drawer-docs {
		flex: 1;
		min-height: 0;
		overflow: hidden;
		border-radius: var(--site-radius-sm);
		background-color: var(--site-panel);
	}

	.header-drawer-nav {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		padding: 6px;
		border-radius: var(--site-radius-sm);
		background-color: var(--site-panel);

		ul {
			display: grid;
			gap: 2px;
			margin: 0;
			padding: 0;
			list-style: none;
		}

		a {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 12px;
			padding: 14px 16px;
			border-radius: 999px;
			color: var(--kit-color-text);
			font-size: var(--text-lg);
			font-weight: 600;
			letter-spacing: -0.01em;
			text-decoration: none;
			transition:
				background-color 0.2s ease,
				color 0.2s ease;

			:global(.kit-icon) {
				color: var(--kit-color-text-muted);
				transition: transform 0.2s ease;
			}

			&:hover,
			&:focus-visible {
				background-color: var(--site-raised);

				:global(.kit-icon) {
					transform: translateX(4px);
				}
			}

			&.is-current {
				background-color: color-mix(in oklab, var(--kit-color-accent), var(--site-raised) 88%);
				color: var(--site-accent-ink);

				:global(.kit-icon) {
					color: inherit;
				}
			}
		}
	}

	.header-drawer-bottom {
		display: grid;
		gap: 12px;
		flex-shrink: 0;
	}

	.header-drawer-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		padding: 6px;
		border-radius: 999px;
		background-color: var(--site-panel);
	}

	.header-drawer-socials {
		display: flex;
		gap: 2px;
	}
</style>
