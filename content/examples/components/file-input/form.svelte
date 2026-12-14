<script lang="ts">
	let sent = $state('');

	function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		const files = new FormData(event.currentTarget).getAll('documents') as File[];
		sent = files.map((file) => file.name).join(', ');
	}
</script>

<form onsubmit={submit} style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	<kit:file-input name="documents" label="Documents" multiple required />
	<div style="display: flex; gap: 0.5rem;">
		<kit:btn type="submit">Send</kit:btn>
		<kit:btn type="reset" variant="outline">Reset</kit:btn>
	</div>
	<output>{sent}</output>
</form>
