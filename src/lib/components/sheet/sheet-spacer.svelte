<script lang="ts">
	let { ...rest }: { [key: string]: unknown } = $props();
</script>

<div class="sheet-spacer" aria-hidden="true" {...rest}></div>

<style>
	.sheet-spacer {
		height: var(--site-section-gap);
	}
</style>
