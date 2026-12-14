<script lang="ts">
	import type { FileInputRejection } from 'lapikit/components';

	const reasons = { type: 'is not an image', size: 'is larger than 1 MB' };

	let rejections = $state<FileInputRejection[]>([]);
	let errorMessage = $derived(
		rejections.map(({ file, reason }) => `${file.name} ${reasons[reason]}`).join(', ')
	);
</script>

<div style="max-width: 360px;">
	<kit:file-input
		label="Avatar"
		accept="image/*"
		maxSize={1_000_000}
		message="An image of 1 MB at most"
		persistentMessage
		error={rejections.length > 0}
		{errorMessage}
		onchange={() => (rejections = [])}
		onreject={(rejected: FileInputRejection[]) => (rejections = rejected)}
	/>
</div>
