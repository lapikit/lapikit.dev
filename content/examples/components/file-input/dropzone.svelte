<div style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	<kit:file-input label="Photos" accept="image/*" dropzone multiple clearable />
	<kit:file-input
		label="Resume"
		accept=".pdf"
		dropzone
		clearable
		variant="outline"
		placeholder="Drop your resume here"
		message="PDF only"
		persistentMessage
	/>
</div>
