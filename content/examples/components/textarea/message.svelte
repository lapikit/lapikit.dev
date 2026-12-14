<script lang="ts">
	let bio = $state('I build apps with Svelte.');
	let hasError = $derived(bio.length < 10);
</script>

<div style="max-width: 360px;">
	<kit:textarea
		label="Bio"
		bind:value={bio}
		maxlength={120}
		counter
		clearable
		message="A few words about you"
		persistentMessage
		error={hasError}
		errorMessage="Write at least 10 characters"
	/>
</div>
