<script lang="ts">
	let files = $state<File[]>([]);
</script>

<div style="max-width: 360px;">
	<kit:file-input
		label="Documents"
		bind:files
		multiple
		clearable
		message="{files.length} selected"
		persistentMessage
	/>
</div>
