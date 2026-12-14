<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;">
	{#each ['xs', 'sm', 'md', 'lg', 'xl'] as size (size)}
		<kit:checkbox {size} label={size} checked />
	{/each}
</div>
