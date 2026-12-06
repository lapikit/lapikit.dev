<script lang="ts">
	import { ArrowDown } from 'lucide-svelte';

	type Code = {
		content: string;
		lapikit?: boolean;
		indent: number;
	};

	let {
		code,
		render,
		filename = 'App.svelte'
	}: {
		code: Code[];
		render: Code[];
		filename?: string;
	} = $props();

	const keyboard_scrollable = { tabindex: 0 };
</script>

{#snippet pane(label: string, lines: Code[], compiled: boolean)}
	<div class="repl-pane" class:is-compiled={compiled}>
		<p class="repl-pane-label">{label}</p>
		<pre class="repl-pane-code" {...keyboard_scrollable}><code
				>{#each lines as { content, indent, lapikit }, index (index)}<span class="repl-line"
						><span class="repl-line-number" aria-hidden="true">{index + 1}</span><span
							class="repl-line-content"
							class:is-lapikit={lapikit}
							style:padding-left="{indent * 2}ch">{content}</span
						></span
					>{/each}</code
			></pre>
	</div>
{/snippet}

<figure class="repl">
	<figcaption class="repl-bar">
		<span class="repl-dots" aria-hidden="true"><span></span><span></span><span></span></span>
		<span class="repl-filename">{filename}</span>
	</figcaption>

	{@render pane('Source', code, false)}

	<p class="repl-step">
		<span class="repl-step-pill">
			<ArrowDown size={14} aria-hidden="true" />
			Compiled by Lili
		</span>
	</p>

	{@render pane('Output', render, true)}
</figure>

<style lang="scss">
	@use '$lib/styles/scrollbar' as *;
	.repl {
		overflow: hidden;
		margin: 0;
		border: var(--lapikit-border);
		border-radius: calc(var(--site-radius) - 8px);
		background-color: var(--site-raised);
		box-shadow: 0 24px 48px -32px color-mix(in oklab, var(--kit-color-text), transparent 75%);
		font-family: var(--font-mono);
		word-spacing: normal;
		font-size: 13px;
	}

	.repl-bar {
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 14px 20px;
		border-bottom: var(--lapikit-border);
	}

	.repl-dots {
		display: flex;
		gap: 6px;

		span {
			width: 10px;
			height: 10px;
			border-radius: 50%;
			background-color: var(--kit-color-border);
		}
	}

	.repl-filename {
		color: var(--kit-color-text-muted);
		font-size: var(--text-xs);
	}

	.repl-pane {
		display: grid;
		gap: 12px;
		padding: 20px;

		&.is-compiled {
			background-color: var(--site-panel);
		}
	}

	.repl-pane-label {
		width: fit-content;
		padding: 2px 10px;
		border-radius: 999px;
		background-color: var(--site-panel);
		color: var(--kit-color-text-muted);
		font-family: var(--font-sans);
		font-size: var(--text-2xs);
		font-weight: 600;

		.is-compiled & {
			background-color: var(--site-raised);
		}
	}

	.repl-pane-code {
		margin: 0;
		overflow-x: auto;
		line-height: 1.75;
		@include quiet-scrollbar;

		code {
			display: block;
			width: max-content;
			min-width: 100%;
		}
	}

	.repl-line {
		display: flex;
		gap: 16px;
	}

	.repl-line-number {
		flex: none;
		min-width: 2ch;
		color: var(--kit-color-text-muted);
		text-align: right;
		user-select: none;
	}

	.repl-line-content {
		white-space: pre;
		color: var(--kit-color-text);
		opacity: 0.8;

		&.is-lapikit {
			color: var(--site-accent-ink);
			font-weight: 600;
			opacity: 1;
		}
	}

	.repl-step {
		position: relative;
		display: flex;
		justify-content: center;
		margin: 0;
		height: 0;
	}

	.repl-step-pill {
		position: absolute;
		top: 50%;
		z-index: 1;
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 4px 12px;
		border-radius: 999px;
		background-color: var(--kit-color-accent);
		color: var(--kit-color-on-accent);
		font-family: var(--font-sans);
		font-size: var(--text-xs);
		font-weight: 600;
		white-space: nowrap;
		transform: translateY(-50%);
	}
</style>
