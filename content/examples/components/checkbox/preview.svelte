<script lang="ts">
	let accepted = $state(true);
</script>

<div style="display: flex; flex-direction: column; align-items: flex-start;">
	<kit:checkbox label="I accept the terms" bind:checked={accepted} />
	<kit:checkbox label="Send me the newsletter" message="One email per month" />
</div>
