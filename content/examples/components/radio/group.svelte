<script lang="ts">
	const delays = [
		{ value: 1, label: 'Express', message: 'Tomorrow' },
		{ value: 3, label: 'Standard', message: 'In 3 days' },
		{ value: 7, label: 'Eco', message: 'In one week' }
	];

	let delay = $state<number | null>(null);
</script>

<fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-direction: column;">
	<legend>Delivery</legend>
	{#each delays as { value, label, message } (value)}
		<kit:radio name="delay" {value} {label} {message} bind:group={delay} />
	{/each}
</fieldset>

<p>Chosen: {delay ?? 'nothing yet'}</p>
