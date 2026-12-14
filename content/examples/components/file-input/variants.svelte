<div style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	{#each ['filled', 'tonal', 'outline', 'surface', 'text'] as variant (variant)}
		<kit:file-input {variant} color="accent" aria-label={variant} placeholder={variant} />
	{/each}
</div>
