<script lang="ts">
	import MascotLapikitStar from '$lib/assets/images/mascot/stars.webp?enhanced';
	import LogoSvelte from '$lib/assets/images/svelte.webp?enhanced';
	import ViteIcon from '$lib/assets/icons/vite.js.svg?url';
	import RollupIcon from '$lib/assets/icons/rollup.js.svg?url';
	import WebpackIcon from '$lib/assets/icons/webpack.svg?url';

	import { ArrowDown, ArrowRight, FileCode2, Monitor } from 'lucide-svelte';

	type Bundler = {
		name: string;
		icon: string;
		plugin: string;
		supported: boolean;
	};

	const bundlers: Bundler[] = [
		{ name: 'Vite', icon: ViteIcon, plugin: '@sveltejs/vite-plugin-svelte', supported: true },
		{ name: 'Rollup', icon: RollupIcon, plugin: 'rollup-plugin-svelte', supported: false },
		{ name: 'Webpack', icon: WebpackIcon, plugin: 'svelte-loader', supported: false }
	];

	let selectedName = $state(bundlers[0].name);
	const selected = $derived(bundlers.find(({ name }) => name === selectedName) ?? bundlers[0]);
</script>

{#snippet arrow()}
	<li class="pipeline-arrow" aria-hidden="true">
		<span class="pipeline-arrow-down"><ArrowDown size={16} /></span>
		<span class="pipeline-arrow-right"><ArrowRight size={16} /></span>
	</li>
{/snippet}

{#snippet stepArrow()}
	<li class="pipeline-step-arrow" aria-hidden="true"><ArrowDown size={14} /></li>
{/snippet}

<div class="pipeline">
	<ol class="pipeline-flow">
		<li class="pipeline-node">
			<div class="pipeline-intro">
				<p class="pipeline-label"><span class="pipeline-label-index">1</span>Write</p>
				<p class="pipeline-label-text">
					Use any Lapikit component as a tag. No import line, no naming convention to remember.
				</p>
			</div>
			<div class="pipeline-card">
				<p class="pipeline-file">
					<FileCode2 size={14} aria-hidden="true" />
					App.svelte
				</p>
				<pre class="pipeline-code"><code
						>&lt;kit:btn&gt;
  Save
&lt;/kit:btn&gt;</code
					></pre>
			</div>
		</li>

		{@render arrow()}

		<li class="pipeline-node pipeline-bundler">
			<div class="pipeline-bundler-head">
				<div class="pipeline-intro">
					<p class="pipeline-label"><span class="pipeline-label-index">2</span>Build with</p>
					<p class="pipeline-label-text">
						Your bundler runs Lili first: it adds the imports and adapts the snippets for you.
					</p>
				</div>
				<div class="pipeline-bundlers" role="group" aria-label="Bundler">
					{#each bundlers as bundler (bundler.name)}
						<button
							type="button"
							class="pipeline-bundler-option"
							aria-pressed={bundler.name === selectedName}
							onclick={() => (selectedName = bundler.name)}
						>
							<img src={bundler.icon} alt="" width="16" height="16" />
							{bundler.name}
							{#if !bundler.supported}
								<span class="pipeline-soon">Soon</span>
							{/if}
						</button>
					{/each}
				</div>
			</div>

			<ol class="pipeline-steps" class:is-pending={!selected.supported}>
				<li class="pipeline-step is-lili">
					<span class="pipeline-step-icon">
						<enhanced:img src={MascotLapikitStar} alt="" sizes="28px" />
					</span>
					<p class="pipeline-step-title">Lili preprocessor</p>
					<p class="pipeline-step-text">
						Rewrites <code>&lt;kit:btn&gt;</code> into an imported Svelte component.
					</p>
				</li>

				{@render stepArrow()}

				<li class="pipeline-step">
					<span class="pipeline-step-icon is-muted">TS</span>
					<p class="pipeline-step-title">Other preprocessors</p>
					<p class="pipeline-step-text">TypeScript, SCSS… when your project uses them.</p>
				</li>

				{@render stepArrow()}

				<li class="pipeline-step is-svelte">
					<span class="pipeline-step-icon">
						<enhanced:img src={LogoSvelte} alt="" sizes="24px" />
					</span>
					<p class="pipeline-step-title">Svelte compiler</p>
					<p class="pipeline-step-text">Compiles the components to JavaScript and CSS.</p>
				</li>
			</ol>

			<p class="pipeline-plugin" aria-live="polite">
				{#if selected.supported}
					Runs through <code>{selected.plugin}</code>
				{:else}
					{selected.name} support is coming soon, through <code>{selected.plugin}</code>
				{/if}
			</p>
		</li>

		{@render arrow()}

		<li class="pipeline-node">
			<div class="pipeline-intro">
				<p class="pipeline-label"><span class="pipeline-label-index">3</span>Ship</p>
				<p class="pipeline-label-text">
					Nothing to configure, nothing extra in the bundle: the code you would write by hand.
				</p>
			</div>
			<div class="pipeline-card pipeline-browser">
				<div class="pipeline-browser-bar" aria-hidden="true">
					<span></span>
					<span></span>
					<span></span>
				</div>
				<div class="pipeline-browser-body">
					<Monitor size={28} aria-hidden="true" />
					<p>Plain Svelte 5</p>
					<p class="pipeline-browser-note">No extra runtime</p>
				</div>
			</div>
		</li>
	</ol>
</div>

<style lang="scss">
	.pipeline {
		container-type: inline-size;
		width: 100%;
	}

	.pipeline-flow,
	.pipeline-steps {
		display: grid;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.pipeline-flow {
		justify-items: center;
		gap: 16px;
	}

	.pipeline-steps {
		gap: 6px;
		transition: opacity 0.2s ease;

		&.is-pending {
			opacity: 0.55;
		}
	}

	.pipeline-node {
		display: grid;
		align-content: start;
		gap: 16px;
		width: 100%;
		max-width: 440px;
	}

	.pipeline-label {
		display: flex;
		align-items: center;
		gap: 10px;
		margin: 0;
		font-size: var(--text-md);
		font-weight: 600;
	}

	.pipeline-intro {
		display: grid;
		gap: 8px;
	}

	.pipeline-label-text {
		margin: 0;
		color: var(--kit-color-text-muted);
		font-size: var(--text-sm);
		line-height: 1.55;
	}

	.pipeline-label-index {
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		border-radius: 50%;
		background-color: var(--kit-color-accent);
		color: var(--kit-color-on-accent);
		font-size: var(--text-xs);
		font-weight: 700;
	}

	.pipeline-card {
		overflow: hidden;
		border-radius: var(--site-radius-sm);
		background-color: var(--site-raised);
		box-shadow: 0 16px 32px -24px color-mix(in oklab, var(--kit-color-text), transparent 70%);
	}

	.pipeline-file {
		display: flex;
		align-items: center;
		gap: 8px;
		margin: 0;
		padding: 12px 18px;
		border-bottom: var(--lapikit-border);
		font-family: var(--font-mono);
		word-spacing: normal;
		font-size: var(--text-xs);
		color: var(--kit-color-text-muted);
	}

	.pipeline-code {
		margin: 0;
		padding: 20px 18px 24px;
		font-family: var(--font-mono);
		word-spacing: normal;
		font-size: var(--text-md);
		line-height: 1.7;
		color: var(--site-accent-ink);
	}

	.pipeline-arrow,
	.pipeline-step-arrow {
		display: flex;
		justify-content: center;
		align-items: center;
		color: var(--kit-color-text-muted);
	}

	.pipeline-arrow {
		width: 36px;
		height: 36px;
		border-radius: 50%;
		background-color: var(--site-raised);
	}

	.pipeline-arrow-right {
		display: none;
	}

	.pipeline-bundler {
		max-width: 520px;
		padding: 20px;
		border-radius: var(--site-radius);
		background-color: var(--site-raised);
		box-shadow: 0 16px 32px -24px color-mix(in oklab, var(--kit-color-text), transparent 70%);
	}

	.pipeline-bundler-head {
		display: grid;
		gap: 12px;
	}

	.pipeline-bundlers {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.pipeline-bundler-option {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		min-height: 34px;
		padding: 0 14px 0 10px;
		border: var(--lapikit-border);
		border-radius: 999px;
		background-color: var(--site-raised);
		color: var(--kit-color-text);
		font: inherit;
		font-size: var(--text-sm);
		cursor: pointer;
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease;

		&:hover {
			background-color: var(--site-panel);
		}

		&:focus-visible {
			outline: 2px solid var(--kit-color-accent);
			outline-offset: 2px;
		}

		&[aria-pressed='true'] {
			border-color: var(--kit-color-accent);
			background-color: color-mix(in oklab, var(--kit-color-accent), transparent 90%);
			color: var(--site-accent-ink);
			font-weight: 600;
		}
	}

	.pipeline-soon {
		padding: 1px 8px;
		border-radius: 999px;
		background-color: var(--site-panel-strong);
		color: var(--kit-color-text-muted);
		font-size: var(--text-2xs);
		font-weight: 500;
	}

	.pipeline-step {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		column-gap: 14px;
		row-gap: 2px;
		align-items: center;
		padding: 14px;
		border-radius: 14px;
		background-color: var(--site-panel);

		&.is-lili {
			background-color: color-mix(in oklab, var(--kit-color-accent), var(--site-panel) 90%);
		}

		&.is-svelte {
			background-color: color-mix(in oklab, var(--kit-color-svelte), var(--site-panel) 92%);
		}
	}

	.pipeline-step-icon {
		display: flex;
		grid-row: span 2;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		border-radius: 12px;
		background-color: var(--kit-color-accent);

		:global(picture),
		:global(img) {
			width: 28px;
			height: 28px;
			object-fit: contain;
		}

		&.is-muted {
			background-color: var(--site-raised);
			color: var(--kit-color-text-muted);
			font-family: var(--font-mono);
			word-spacing: normal;
			font-size: var(--text-xs);
			font-weight: 600;
		}

		.is-svelte & {
			background-color: var(--site-raised);
		}
	}

	.pipeline-step-title {
		margin: 0;
		font-size: var(--text-md);
		font-weight: 600;
	}

	.pipeline-step-text {
		margin: 0;
		font-size: var(--text-sm);
		line-height: 1.5;
		color: var(--kit-color-text-muted);

		code {
			font-family: var(--font-mono);
			word-spacing: normal;
			font-size: 0.92em;
			color: var(--kit-color-text);
		}
	}

	.pipeline-plugin {
		margin: 0;
		font-size: var(--text-sm);
		color: var(--kit-color-text-muted);

		code {
			font-family: var(--font-mono);
			word-spacing: normal;
			font-size: 0.92em;
			color: var(--kit-color-text);
		}
	}

	.pipeline-browser-bar {
		display: flex;
		gap: 6px;
		padding: 14px 18px;
		border-bottom: var(--lapikit-border);

		span {
			width: 10px;
			height: 10px;
			border-radius: 50%;
			background-color: var(--kit-color-border);
		}
	}

	.pipeline-browser-body {
		display: grid;
		justify-items: center;
		gap: 6px;
		padding: 40px 18px;
		color: var(--kit-color-accent);

		p {
			margin: 0;
			font-size: var(--text-lg);
			font-weight: 600;
			color: var(--kit-color-text);
		}

		.pipeline-browser-note {
			font-size: var(--text-sm);
			font-weight: 400;
			color: var(--kit-color-text-muted);
		}
	}

	@container (max-width: 319.98px) {
		.pipeline-step {
			grid-template-columns: minmax(0, 1fr);
			align-items: start;
		}

		.pipeline-step-icon {
			grid-row: auto;
			width: 36px;
			height: 36px;
			margin-bottom: 8px;
		}
	}

	@container (min-width: 900px) {
		.pipeline-flow {
			grid-template-columns: minmax(0, 1fr) auto minmax(0, 1.3fr) auto minmax(0, 1fr);
			align-items: center;
			justify-items: stretch;
			gap: 20px;

			> .pipeline-arrow .pipeline-arrow-down {
				display: none;
			}

			> .pipeline-arrow .pipeline-arrow-right {
				display: flex;
			}
		}

		.pipeline-node,
		.pipeline-bundler {
			max-width: none;
		}
	}
</style>
