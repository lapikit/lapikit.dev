<script lang="ts">
	let sent = $state('');

	function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
		event.preventDefault();
		sent = String(new FormData(event.currentTarget).get('payment'));
	}
</script>

<form
	onsubmit={submit}
	style="display: flex; flex-direction: column; align-items: flex-start; gap: 1rem;"
>
	<fieldset style="margin: 0; padding: 0; border: 0; display: flex; flex-direction: column;">
		<legend>Payment</legend>
		<kit:radio name="payment" value="card" label="Card" required />
		<kit:radio name="payment" value="transfer" label="Bank transfer" required />
	</fieldset>
	<kit:btn type="submit">Send</kit:btn>
	<output>{sent}</output>
</form>
