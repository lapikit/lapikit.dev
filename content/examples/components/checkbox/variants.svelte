<div style="display: flex; flex-direction: column; gap: 0.5rem;">
	{#each ['filled', 'tonal'] as variant (variant)}
		<div style="display: flex; flex-wrap: wrap; gap: 1rem;">
			<kit:checkbox {variant} label={variant} checked />
			<kit:checkbox {variant} label="info" color="info" checked />
			<kit:checkbox {variant} label="success" color="success" checked />
		</div>
	{/each}
</div>
