<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
	{#each ['xs', 'sm', 'md', 'lg', 'xl'] as size (size)}
		<kit:radio name="size" value={size} {size} label={size} checked={size === 'md'} />
	{/each}
</div>
