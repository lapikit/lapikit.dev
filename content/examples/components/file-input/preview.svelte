<script lang="ts">
	let resume = $state<File[]>([]);
	let photos = $state<File[]>([]);
</script>

<div style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	<kit:file-input label="Resume" accept=".pdf" bind:files={resume} clearable />
	<kit:file-input label="Photos" accept="image/*" bind:files={photos} multiple clearable />
</div>
