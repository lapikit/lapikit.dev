<script lang="ts">
	import type { SelectOption } from 'lapikit/components';

	const roles = [
		{ value: 'admin', label: 'Admin' },
		{ value: 'editor', label: 'Editor' },
		{ value: 'viewer', label: 'Viewer' }
	];

	const details: Record<string, string> = {
		admin: 'Manages the members and the billing',
		editor: 'Creates and edits the content',
		viewer: 'Reads the content'
	};

	let role = $state('editor');
</script>

<div style="max-width: 360px;">
	<kit:select label="Role" options={roles} bind:value={role}>
		{#snippet option(item: SelectOption)}
			<span style="display: block;">{item.label}</span>
			<small style="display: block; opacity: 0.75;">{details[String(item.value)]}</small>
		{/snippet}
	</kit:select>
</div>
