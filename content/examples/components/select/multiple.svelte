<script lang="ts">
	const toppings = ['Mushrooms', 'Olives', 'Onions', 'Peppers', 'Tomatoes'];

	let chosen = $state(['Olives', 'Tomatoes']);
</script>

<div style="max-width: 360px;">
	<kit:select
		label="Toppings"
		placeholder="Choose your toppings"
		options={toppings}
		bind:value={chosen}
		multiple
		clearable
		message="{chosen.length} selected"
		persistentMessage
	/>
</div>
