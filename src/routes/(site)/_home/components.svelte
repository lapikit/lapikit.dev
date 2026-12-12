<script lang="ts">
	import { page } from '$app/state';
	import type { MarqueeComponent } from '#lib/types.js';

	const row_count = 3;
	const min_items_per_row = 10;

	const components: MarqueeComponent[] = page.data.components ?? [];

	function fill(items: MarqueeComponent[]): MarqueeComponent[] {
		if (items.length === 0) return items;
		const out: MarqueeComponent[] = [];
		while (out.length < min_items_per_row) out.push(...items);
		return out;
	}

	const rows = Array.from({ length: row_count }, (_, row) => {
		const unique = components.filter((_, index) => index % row_count === row);
		return {
			items: fill(unique),
			uniqueCount: unique.length,
			duration: [56, 68, 62][row] ?? 60,
			reverse: row % 2 === 1
		};
	});
</script>

<div class="marquee">
	{#each rows as { items, uniqueCount, duration, reverse }, row (row)}
		<div class="marquee-row" class:reverse style:--duration="{duration}s">
			<ul>
				{#each [...items, ...items] as component, index (row + '-' + index)}
					{@const copy = index >= uniqueCount}
					<li class:copy>
						<kit:chip
							href={component.url}
							aria-hidden={copy}
							tabindex={copy ? -1 : 0}
							rounded="full"
							size="lg"
							class="marquee-chip"
						>
							{#snippet prepend()}
								<img
									class="marquee-icon"
									src={component.image}
									alt=""
									width="28"
									height="28"
									loading="lazy"
									decoding="async"
								/>
							{/snippet}
							<span class="marquee-name">&lt;{component.name}/&gt;</span>
						</kit:chip>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</div>

<style lang="scss">
	.marquee {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 14px;
		overflow: hidden;
		mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
	}

	.marquee-row {
		min-width: 0;
		overflow: clip;
		overflow-clip-margin: 8px;

		ul {
			display: flex;
			width: max-content;
			gap: 10px;
			margin: 0;
			padding: 0;
			list-style: none;
			animation: scroll-horizontal-chip var(--duration, 60s) linear infinite;
			will-change: transform;

			&:hover,
			&:focus-within {
				animation-play-state: paused;
			}
		}

		&.reverse ul {
			animation-direction: reverse;
		}

		@media (prefers-reduced-motion: reduce) {
			overflow-x: auto;

			ul {
				animation: none;
			}

			.copy {
				display: none;
			}
		}
	}

	.marquee :global(.marquee-chip) {
		--kit-chip-color: var(--site-raised);
		--kit-chip-border: var(--kit-color-border);

		padding-inline: 6px 16px;
		box-shadow: 0 6px 16px -12px color-mix(in oklab, var(--kit-color-text), transparent 70%);
	}

	.marquee-icon {
		display: block;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		object-fit: cover;
	}

	.marquee-name {
		font-family: var(--font-mono);
		word-spacing: normal;
		font-size: var(--text-sm);
	}
</style>
