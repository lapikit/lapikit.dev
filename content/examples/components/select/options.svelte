<script lang="ts">
	const plans = [
		{ value: 1, label: 'Free' },
		{ value: 2, label: 'Pro' },
		{ value: 3, label: 'Enterprise', disabled: true }
	];

	const cities = [
		{ label: 'France', options: ['Paris', 'Lyon', 'Nantes'] },
		{ label: 'Belgium', options: ['Brussels', 'Liège'] }
	];

	let plan = $state(1);
</script>

<div style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	<kit:select label="Plan" options={plans} bind:value={plan} />
	<kit:select label="City" placeholder="Choose a city" options={cities} />
</div>
