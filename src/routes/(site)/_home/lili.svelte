<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		replComponentPreCompil,
		replComponentSvelte,
		replDirectivePreCompil,
		replDirectiveSvelte
	} from './code';

	import { BookOpenText } from 'lucide-svelte';

	import SheetSection from '$lib/components/sheet/sheet-section.svelte';
	import SheetGrid from '$lib/components/sheet/sheet-grid.svelte';
	import SheetHeading from '$lib/components/sheet/sheet-heading.svelte';
	import LiliPipeline from './lili-pipeline.svelte';
	import Repl from './repl.svelte';
</script>

<SheetSection labelledby="lili-title">
	<SheetGrid>
		<div class="lili-intro">
			<SheetHeading id="lili-title" eyebrow="Lili preprocessor" align="center">
				One syntax. <span class="accent-text">Zero imports.</span>
				{#snippet description()}
					Lili is the Svelte preprocessor at the core of Lapikit. It turns
					<code>&lt;kit:*&gt;</code> tags into regular Svelte components at compile time, so there is
					nothing to import and nothing extra in your bundle.
				{/snippet}
			</SheetHeading>
		</div>
	</SheetGrid>

	<SheetGrid>
		<div class="lili-diagram">
			<LiliPipeline />
		</div>
	</SheetGrid>

	<SheetGrid columns={{ lg: 12 }}>
		<div class="lili-feature">
			<h3 class="lili-feature-title">
				Components with the <code class="accent-text">&lt;kit:*&gt;</code> syntax
			</h3>
			<p>
				Write <code>&lt;kit:list&gt;</code> and <code>&lt;kit:list-item&gt;</code> directly in your template.
				Lili handles the imports, the component naming and the snippet adaptations for you.
			</p>
			<p>
				The example shows the same list written with the <code>&lt;kit:*&gt;</code> syntax, then compiled
				to standard Svelte imports.
			</p>
			<kit:btn
				href={resolve('/docs/essentials/template-syntax')}
				color="accent"
				size="lg"
				rounded="full"
			>
				{#snippet prepend()}
					<kit:icon>
						<BookOpenText />
					</kit:icon>
				{/snippet}
				Learn the template syntax
			</kit:btn>
		</div>

		<div class="lili-demo">
			<Repl filename="List.svelte" code={replComponentSvelte} render={replComponentPreCompil} />
		</div>

		<div class="lili-demo lili-demo-start">
			<Repl filename="Toolbar.svelte" code={replDirectiveSvelte} render={replDirectivePreCompil} />
		</div>

		<div class="lili-feature">
			<h3 class="lili-feature-title">
				<code class="accent-text">class:</code> and <code class="accent-text">style:</code> directives
				on every component
			</h3>
			<p>
				Svelte only accepts <code>class:</code> and <code>style:</code> on native HTML elements.
				Lili lifts that limit: toggle a class or set a CSS variable on any
				<code>&lt;kit:*&gt;</code>
				tag, exactly like on a <code>&lt;div&gt;</code>.
			</p>
			<p>
				The <code>class</code> attribute takes strings, arrays and objects too. Working without the
				preprocessor? The <code>s-class</code> and <code>s-style</code> props do the same job.
			</p>
			<kit:btn
				href={resolve('/docs/essentials/class-and-style')}
				color="accent"
				size="lg"
				rounded="full"
			>
				{#snippet prepend()}
					<kit:icon>
						<BookOpenText />
					</kit:icon>
				{/snippet}
				Read about class and style
			</kit:btn>
		</div>
	</SheetGrid>
</SheetSection>

<style lang="scss">
	@use '$lib/styles/breakpoints' as *;

	code {
		font-family: var(--font-mono);
		word-spacing: normal;
		font-size: 0.9em;
	}

	.lili-intro {
		padding: var(--sheet-cell-padding-lg) var(--sheet-cell-padding);
	}

	.lili-diagram {
		display: grid;
		gap: 24px;
		justify-items: center;
		padding: var(--sheet-cell-padding);
		overflow: hidden;
	}

	.lili-feature {
		display: grid;
		align-content: center;
		justify-items: start;
		gap: 20px;
		padding: var(--sheet-cell-padding-lg) var(--sheet-cell-padding);

		@include up(lg) {
			grid-column: span 5;
		}

		p {
			max-width: 60ch;
			color: var(--kit-color-text-muted);
			line-height: 1.6;
		}

		code {
			color: var(--kit-color-text);
		}
	}

	.lili-feature-title {
		font-size: var(--text-3xl);
		font-weight: 700;
		line-height: 1.15;
		letter-spacing: -0.02em;
		text-wrap: balance;
	}

	.lili-demo {
		display: grid;
		align-content: center;
		min-width: 0;
		padding: var(--sheet-cell-padding);

		@include up(lg) {
			grid-column: span 7;
		}
	}

	.lili-demo-start {
		order: 1;

		@include up(lg) {
			order: 0;
		}
	}
</style>
