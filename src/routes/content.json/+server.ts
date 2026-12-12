import type { SearchEntry } from '#lib/types.js';
import { site } from '#lib/server/content.ts';

export const prerender = true;

export function GET() {
	const entries = site.pages.map(
		({ path, title, head, category, keywords, state }): SearchEntry => ({
			pathname: path.pathname,
			title,
			label: head?.title || title,
			...(head?.description && { description: head.description }),
			...(category && { category }),
			...(keywords?.length && { keywords }),
			...(state === 'deprecated' && { deprecated: true })
		})
	);

	return Response.json(entries);
}
