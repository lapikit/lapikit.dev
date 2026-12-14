import type { NavPage } from '#lib/types.js';

export type PageFreshness = 'new' | 'updated';

const fresh_days = 30;
const day_ms = 24 * 60 * 60 * 1000;

const isFresh = (date: string | undefined, now: number) =>
	date !== undefined && now - Date.parse(date) < fresh_days * day_ms;

export function pageFreshness(
	{ added, updated }: Pick<NavPage, 'added' | 'updated'>,
	now: number
): PageFreshness | undefined {
	if (isFresh(added, now)) return 'new';
	if (isFresh(updated, now)) return 'updated';
}
