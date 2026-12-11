<script lang="ts">
	import { tick } from 'svelte';
	import type { AppNavChild } from '#lib/types.js';
	import { capitalize, isExternal } from '#lib/utils/index.ts';
	import { useAccordion } from 'lapikit/hooks';
	import { openConsentPreferences } from '#lib/state/ui.svelte.ts';

	import { links, urlLapikitLicense, type LinkName } from '#lib/constants.ts';
	import { site_links } from '#lib/site-links.ts';

	import LapikitFooter from '#lib/assets/images/lapikit-footer-v2.svg?raw';
	import { ExternalLink, Heart } from 'lucide-svelte';

	import BtnGameLapinosaure from '#lib/components/game/btn-game-lapinosaure.svelte';
	import SheetSpacer from '#lib/components/sheet/sheet-spacer.svelte';
	import ThemeSwitcher from '#lib/components/settings/theme-switcher.svelte';

	const accordion = useAccordion();

	const socials: LinkName[] = ['instagram', 'discord', 'github', 'npm'];
	const year = new Date().getFullYear();
	const loadGame = () => import('#lib/components/game/lapinosaure-game.svelte');

	let gameOpen = $state(false);
	let gameButton: HTMLElement | null = $state(null);

	async function closeGame() {
		gameOpen = false;
		await tick();
		gameButton?.focus();
	}
</script>

{#snippet footerLink({ label, path }: AppNavChild)}
	{#if isExternal(path)}
		<kit:list-item href={path} target="_blank" rel="noopener noreferrer">
			{capitalize(label)}
			<kit:icon size="xs" color="text-muted" style:margin-left="7px">
				<ExternalLink />
			</kit:icon>
		</kit:list-item>
	{:else if path === 'cookie-settings'}
		<kit:list-item onclick={openConsentPreferences}>{capitalize(label)}</kit:list-item>
	{:else}
		<kit:list-item href={path}>{capitalize(label)}</kit:list-item>
	{/if}
{/snippet}

<footer class="footer site-chrome">
	<div class="footer-container">
		<nav class="footer-nav" aria-label="Footer">
			<div class="footer-brand">
				<p class="footer-brand-name">Lapikit</p>

				<div class="footer-theme">
					<span class="footer-theme-label" aria-hidden="true">Theme</span>
					<ThemeSwitcher />
				</div>
			</div>

			<kit:accordion class="footer-accordion" variant="text" rounded="0">
				{#each site_links.footer as { label, child }, index (label)}
					<kit:accordion-item
						{index}
						text={capitalize(label)}
						open={accordion.values.includes(index)}
						toggle={accordion.toggle}
					>
						<kit:list density="compact" rounded="full" variant="text">
							{#each child ?? [] as link (link.label)}
								{@render footerLink(link)}
							{/each}
						</kit:list>
					</kit:accordion-item>
				{/each}
			</kit:accordion>

			{#each site_links.footer as { label, child } (label)}
				<kit:list class="footer-column" variant="text" rounded="full">
					<kit:list-item class="footer-column-title">{capitalize(label)}</kit:list-item>
					{#each child ?? [] as link (link.label)}
						{@render footerLink(link)}
					{/each}
				</kit:list>
			{/each}
		</nav>
	</div>

	<SheetSpacer />

	<div class="footer-container">
		<div id="footer-wordmark" class="footer-wordmark">
			{#if gameOpen}
				{#await loadGame() then { default: LapinosaureGame }}
					<LapinosaureGame onclose={closeGame} />
				{/await}
			{:else}
				<span role="img" aria-label="Lapikit">
					{@html LapikitFooter}
				</span>
			{/if}
		</div>

		<div class="footer-bar">
			<ul class="footer-legal">
				<li><span class="footer-copyright">© {year} Lapikit</span></li>
				<li>
					<kit:btn
						href={urlLapikitLicense}
						target="_blank"
						rel="noopener noreferrer"
						variant="plain"
						noRipple
					>
						MIT License
					</kit:btn>
				</li>
				<li>
					<kit:btn
						href={links.buymeacoffee.url}
						target="_blank"
						rel="noopener noreferrer"
						variant="plain"
						noRipple
					>
						Support project
						{#snippet append()}
							<kit:icon size="lg" color="red">
								<Heart />
							</kit:icon>
						{/snippet}
					</kit:btn>
				</li>
			</ul>

			<div class="footer-socials">
				{#each socials as name (name)}
					{@const link = links[name]}
					<kit:btn
						href={link.url}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={name === 'github'
							? 'Lapikit organization on GitHub'
							: `Lapikit on ${link.name}`}
						density="compact"
						variant="plain"
						size="lg"
						icon
						noRipple
					>
						<kit:icon>
							{@html link.icon}
						</kit:icon>
					</kit:btn>
				{/each}
			</div>

			<div class="footer-game">
				<BtnGameLapinosaure
					bind:ref={gameButton}
					expanded={gameOpen}
					controls="footer-wordmark"
					onclick={() => (gameOpen ? closeGame() : (gameOpen = true))}
				/>
			</div>
		</div>
	</div>
</footer>

<style lang="scss">
	@use '#lib/styles/breakpoints' as *;

	.footer-legal {
		:global(.kit-btn) {
			font-weight: 600;
			font-size: var(--text-md);
		}
	}

	.footer-container {
		max-width: var(--lapikit-container-size);
		margin: 0 auto;
		padding: 0 var(--lapikit-spacing-block);
	}

	.footer-nav {
		--footer-link-inset: 14px;

		:global(.kit-list-item) {
			--kit-list-item-hover: var(--site-panel-strong);
			--kit-list-item-pressed: var(--site-panel-strong);

			padding: 0 var(--lapikit-spacing-block);
		}

		:global(.kit-list-item[data-interactive='true']) {
			border-radius: var(--kit-shape-full);
		}

		:global(button.kit-list-item) {
			font-size: var(--kit-list-item-font);
		}

		:global(.kit-accordion-item) {
			border-bottom: var(--lapikit-border);
		}

		:global(.kit-accordion-item__trigger) {
			padding-left: var(--lapikit-spacing-block);
		}

		:global(.kit-accordion-item__content-inner) {
			padding: 0;
		}

		> :global(.footer-column) {
			display: none;
		}

		@include up(md) {
			display: grid;
			grid-template-columns: repeat(2, 1fr);

			> :global(.footer-accordion) {
				display: none;
			}

			> :global(.footer-column) {
				display: flex;
				padding: var(--lapikit-spacing-block) 0;
			}

			:global(.footer-column-title) {
				font-size: var(--text-lg);
				font-weight: 600;
			}

			:global(.footer-column .kit-list-item-wrapper > .kit-list-item) {
				width: fit-content;
				margin-inline-start: calc(var(--lapikit-spacing-block) - var(--footer-link-inset));
				padding-inline: var(--footer-link-inset);
			}
		}

		@include up(lg) {
			grid-template-columns: 1.4fr repeat(4, 1fr);
		}
	}

	.footer-brand {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding: var(--lapikit-spacing-block);

		@include up(md) {
			grid-column: 1 / -1;
		}

		@include up(lg) {
			grid-column: 1;
			flex-direction: column;
			align-items: flex-start;
		}
	}

	.footer-brand-name {
		font-size: var(--text-5xl);
		font-weight: 440;
		line-height: 1.1;
	}

	.footer-theme {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.footer-theme-label {
		font-size: var(--text-sm);
		color: var(--kit-color-text-muted);
	}

	.footer-wordmark {
		> span {
			display: inline-block;
			max-width: 100%;
			padding: var(--lapikit-spacing-block);
			color: var(--kit-color-text);
			user-select: none;
		}

		:global(svg) {
			display: block;
			max-width: 100%;
			height: auto;
		}
	}

	.footer-bar {
		@include up(md) {
			display: grid;
			grid-template-columns: 1fr auto;
			grid-template-areas:
				'legal legal'
				'socials game';
		}

		@include up(xl) {
			grid-template-columns: auto 1fr auto;
			grid-template-areas: 'legal socials game';
		}
	}

	.footer-legal {
		grid-area: legal;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		row-gap: 6px;
		padding: var(--lapikit-spacing-block);
		line-height: 1;

		li {
			white-space: nowrap;
		}

		:global(.kit-btn) {
			height: fit-content;
			padding: 0 10px;
		}

		@include up(xl) {
			padding: 0 var(--lapikit-spacing-block);

			li {
				display: flex;
				align-items: center;
				height: 100%;
				padding: 0 var(--lapikit-spacing-block);

				&:first-child {
					padding-left: 0;
				}
			}
		}
	}

	.footer-copyright {
		display: flex;
		align-items: center;
		padding: 0 10px;
		color: var(--kit-color-text-muted);

		@include up(xl) {
			padding: 0;
		}
	}

	.footer-socials {
		grid-area: socials;
		padding: 0 var(--lapikit-spacing-block);

		@include up(md) {
			display: flex;
			align-items: center;
			min-height: 72px;
		}

		@include up(xl) {
			justify-content: end;
		}
	}

	.footer-game {
		grid-area: game;
		padding-inline: var(--lapikit-spacing-block);

		@include up(md) {
			display: flex;
			align-items: center;
			min-height: 72px;
		}
	}
</style>
