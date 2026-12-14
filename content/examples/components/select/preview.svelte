<script lang="ts">
	const frameworks = ['Svelte', 'React', 'Vue', 'Angular', 'Solid'];

	let framework = $state<string | null>(null);
	let stack = $state(['Svelte', 'Vue']);
</script>

<div style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	<kit:select
		label="Framework"
		placeholder="Choose a framework"
		options={frameworks}
		bind:value={framework}
	/>
	<kit:select label="Stack" options={frameworks} bind:value={stack} multiple clearable />
</div>
