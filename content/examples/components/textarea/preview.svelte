<script lang="ts">
	let message = $state('');
</script>

<div style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	<kit:textarea label="Message" placeholder="Write your message..." bind:value={message} />
	<kit:textarea label="Comment" placeholder="It grows with your text" variant="outline" autosize />
</div>
