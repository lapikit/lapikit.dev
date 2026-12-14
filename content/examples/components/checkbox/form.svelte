<script lang="ts">
	let sent = $state('');

	function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		sent = new FormData(event.currentTarget).getAll('topics').join(', ');
	}
</script>

<form
	onsubmit={submit}
	style="display: flex; flex-direction: column; align-items: flex-start; gap: 1rem;"
>
	<fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-direction: column;">
		<legend>Topics</legend>
		<kit:checkbox name="topics" value="svelte" label="Svelte" checked />
		<kit:checkbox name="topics" value="css" label="CSS" />
		<kit:checkbox name="topics" value="a11y" label="Accessibility" />
	</fieldset>
	<kit:btn type="submit">Send</kit:btn>
	<output>{sent}</output>
</form>
