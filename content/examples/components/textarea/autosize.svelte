<div style="max-width: 360px; display: flex; flex-direction: column; gap: 1rem;">
	<kit:textarea label="Grows without limit" placeholder="Type several lines..." rows={2} autosize />
	<kit:textarea
		label="5 rows at most"
		placeholder="Then it scrolls"
		rows={2}
		maxRows={5}
		autosize
	/>
</div>
