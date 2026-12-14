<script lang="ts">
	let accepted = $state(false);
</script>

<kit:checkbox
	label="I accept the terms"
	bind:checked={accepted}
	message="Thank you!"
	error={!accepted}
	errorMessage="You have to accept the terms"
/>
