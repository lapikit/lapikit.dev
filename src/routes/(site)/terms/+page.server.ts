import { renderSheetPage } from '#lib/server/sheet-pages.ts';

export function load() {
	return renderSheetPage('/terms');
}
