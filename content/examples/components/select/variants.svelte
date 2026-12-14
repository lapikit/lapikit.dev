<div style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	{#each ['filled', 'tonal', 'outline', 'surface', 'text'] as variant (variant)}
		<kit:select
			{variant}
			color="accent"
			aria-label={variant}
			placeholder={variant}
			options={['Small', 'Medium', 'Large']}
		/>
	{/each}
</div>
