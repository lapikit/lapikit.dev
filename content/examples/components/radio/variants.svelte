<div style="display: flex; flex-direction: column; gap: 0.5rem;">
	{#each ['filled', 'tonal'] as variant (variant)}
		<div style="display: flex; flex-wrap: wrap; gap: 1rem;">
			<kit:radio name="{variant}-default" value="1" {variant} label={variant} checked />
			<kit:radio name="{variant}-info" value="1" {variant} label="info" color="info" checked />
			<kit:radio
				name="{variant}-success"
				value="1"
				{variant}
				label="success"
				color="success"
				checked
			/>
		</div>
	{/each}
</div>
