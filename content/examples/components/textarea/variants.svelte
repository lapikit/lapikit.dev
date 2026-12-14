<div style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	{#each ['filled', 'tonal', 'outline', 'surface', 'text'] as variant (variant)}
		<kit:textarea {variant} color="accent" rows={2} aria-label={variant} placeholder={variant} />
	{/each}
</div>
