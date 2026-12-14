<script lang="ts">
	let tasks = $state([
		{ label: 'Design', done: true },
		{ label: 'Code', done: false },
		{ label: 'Release', done: false }
	]);

	let allDone = $derived(tasks.every((task) => task.done));
	let someDone = $derived(tasks.some((task) => task.done) && !allDone);

	function toggleAll() {
		const done = !allDone;
		for (const task of tasks) task.done = done;
	}
</script>

<div style="display: flex; flex-direction: column; align-items: flex-start;">
	<kit:checkbox
		label="All the tasks"
		checked={allDone}
		indeterminate={someDone}
		onchange={toggleAll}
	/>
	<div style="display: flex; flex-direction: column; padding-inline-start: 1.5rem;">
		{#each tasks as task (task.label)}
			<kit:checkbox label={task.label} bind:checked={task.done} />
		{/each}
	</div>
</div>
