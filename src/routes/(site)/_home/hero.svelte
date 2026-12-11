<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	import { links } from '#lib/constants.ts';

	import { ArrowRight, Rocket, Star } from 'lucide-svelte';
	import SvelteIcon from '#lib/assets/icons/svelte.svg?raw';
	import TypescriptIcon from '#lib/assets/icons/typescript_color.svg?url';
	import ViteIcon from '#lib/assets/icons/vite.js.svg?url';

	import SheetSection from '#lib/components/sheet/sheet-section.svelte';
	import SheetHeading from '#lib/components/sheet/sheet-heading.svelte';
	import VsCode from './vs-code/vs-code.svelte';
	import InstallCommand from './install-command.svelte';

	let { version = '' }: { version?: string } = $props();

	const words = ['components', 'themes', 'hooks', 'helpers'];
	const word_duration = 3000;
	const stack = [
		{ label: 'Svelte 5', svg: SvelteIcon },
		{ label: 'SvelteKit', svg: SvelteIcon },
		{ label: 'TypeScript', src: TypescriptIcon },
		{ label: 'Vite', src: ViteIcon }
	];

	const reducedMotion = new MediaQuery('prefers-reduced-motion: reduce');
	let wordIndex = $state(0);

	$effect(() => {
		if (reducedMotion.current) return;

		const interval = setInterval(() => {
			wordIndex = (wordIndex + 1) % words.length;
		}, word_duration);

		return () => clearInterval(interval);
	});
</script>

<SheetSection labelledby="hero-title">
	<div class="hero-intro">
		{#if version}
			<kit:chip href="/docs/changelog" variant="outline" rounded="full" size="md">
				{#snippet prepend()}
					<kit:chip size="sm" rounded="full" color="accent">New</kit:chip>
				{/snippet}
				Lapikit {version} is out
				{#snippet append()}
					<kit:icon size="sm">
						<ArrowRight />
					</kit:icon>
				{/snippet}
			</kit:chip>
		{/if}

		<SheetHeading
			id="hero-title"
			level={1}
			eyebrow="The component library for Svelte 5"
			align="center"
		>
			{#snippet description()}
				Accessible, themeable Svelte components with a zero-import syntax. Write
				<code>&lt;kit:btn&gt;</code>, the Lili preprocessor handles the rest at compile time.
			{/snippet}
			Write less,<br />
			build more
			<span class="sr-only">Svelte components</span>
			{#key wordIndex}
				<span class="hero-word" aria-hidden="true">{words[wordIndex]}</span>
			{/key}
		</SheetHeading>

		<div class="hero-actions">
			<kit:btn href="/docs/getting-started" color="accent" size="lg" rounded="full">
				{#snippet prepend()}
					<kit:icon>
						<Rocket />
					</kit:icon>
				{/snippet}
				Get started
			</kit:btn>

			<kit:btn
				href={links['github-repo-lapikit'].url}
				target="_blank"
				rel="noopener noreferrer"
				variant="text"
				size="lg"
				rounded="full"
			>
				{#snippet prepend()}
					<kit:icon class="hero-star">
						<Star />
					</kit:icon>
				{/snippet}
				Star on GitHub
			</kit:btn>
		</div>

		<div class="hero-install">
			<InstallCommand />
		</div>

		<div class="hero-built">
			<p class="hero-built-label">Built for</p>
			<ul class="hero-stack">
				{#each stack as { label, svg, src } (label)}
					<li>
						<kit:chip variant="outline" rounded="full">
							{#snippet prepend()}
								<span class="hero-stack-logo" aria-hidden="true">
									{#if svg}
										{@html svg}
									{:else}
										<img {src} alt="" width="16" height="16" />
									{/if}
								</span>
							{/snippet}
							{label}
						</kit:chip>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="hero-preview">
		<VsCode {version} />
	</div>
</SheetSection>

<style lang="scss">
	.hero-intro {
		display: grid;
		justify-items: center;
		gap: 28px;
		padding: clamp(3rem, 2rem + 4vw, 6rem) 0 clamp(2.5rem, 1.5rem + 3vw, 4.5rem);
		text-align: center;
	}

	.hero-intro :global(.sheet-heading) {
		max-width: 960px;
	}

	.hero-intro :global(.sheet-heading-description) {
		max-width: 40rem;
	}

	.hero-install :global(.install-command-managers) {
		justify-content: center;
	}

	.hero-word {
		display: inline-block;
		color: var(--kit-color-accent);
		animation: hero-word-in 0.5s cubic-bezier(0.22, 1, 0.36, 1);

		@media (prefers-reduced-motion: reduce) {
			animation: none;
		}
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 12px;
	}

	.hero-install {
		width: min(100%, 440px);
		text-align: start;
	}

	.hero-built {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 12px;
	}

	.hero-built-label {
		font-size: var(--text-sm);
		color: var(--kit-color-text-muted);
	}

	.hero-stack {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 8px;
	}

	.hero-stack-logo {
		display: inline-flex;
		width: 16px;
		height: 16px;
		color: var(--kit-color-svelte);

		:global(svg),
		img {
			width: 100%;
			height: 100%;
		}
	}

	.hero-actions :global(.hero-star) {
		color: var(--kit-color-star);

		:global(svg) {
			fill: currentColor;
		}
	}

	.hero-preview {
		padding: clamp(12px, 0.5rem + 1.5vw, 28px);
		border-radius: calc(var(--site-radius) + 8px);
		background-color: var(--site-panel);
	}

	@keyframes hero-word-in {
		from {
			opacity: 0;
			transform: translateY(0.25em);
		}
	}
</style>
