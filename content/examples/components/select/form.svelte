<script lang="ts">
	let sent = $state('');

	function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		sent = `${data.get('country')} / ${data.getAll('languages').join(', ')}`;
	}
</script>

<form onsubmit={submit} style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	<kit:select
		name="country"
		label="Country"
		placeholder="Choose a country"
		options={[
			{ value: 'fr', label: 'France' },
			{ value: 'be', label: 'Belgium' },
			{ value: 'ch', label: 'Switzerland' }
		]}
		required
	/>
	<kit:select
		name="languages"
		label="Languages"
		placeholder="Choose your languages"
		options={['English', 'French', 'Dutch', 'German']}
		multiple
	/>
	<div style="display: flex; gap: 0.5rem;">
		<kit:btn type="submit">Send</kit:btn>
		<kit:btn type="reset" variant="outline">Reset</kit:btn>
	</div>
	<output>{sent}</output>
</form>
