import type { LayoutServerLoad } from './$types';
import { docs } from '#lib/server/content.ts';
import { pageMeta } from '#lib/server/page-meta.ts';
import { emptyGithubStats, getGithubStats } from '#lib/server/github.ts';
import { emptyNpmStats, getNpmStats } from '#lib/server/npm.ts';

export const load: LayoutServerLoad = async () => {
	const [npm, github] = await Promise.all([getNpmStats(), getGithubStats()]);

	return {
		npm: npm ?? emptyNpmStats,
		github: github ?? emptyGithubStats,
		counts: docs.counts,
		...pageMeta('/')
	};
};
