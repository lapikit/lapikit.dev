import type { RequestHandler } from './$types';
import { emptyGithubStats, getGithubStats } from '#lib/server/github.ts';

export const prerender = false;

export const GET: RequestHandler = async () =>
	Response.json((await getGithubStats()) ?? emptyGithubStats);
