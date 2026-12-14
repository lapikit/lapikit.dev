<script lang="ts">
	let plan = $state('pro');
</script>

<fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-direction: column;">
	<legend>Plan</legend>
	<kit:radio name="plan" value="free" label="Free" bind:group={plan} />
	<kit:radio name="plan" value="pro" label="Pro" bind:group={plan} />
	<kit:radio name="plan" value="team" label="Team" bind:group={plan} />
</fieldset>
