import type { RequestHandler } from './$types';
import { emptyNpmStats, getNpmStats } from '#lib/server/npm.ts';

export const prerender = false;

export const GET: RequestHandler = async () =>
	Response.json((await getNpmStats()) ?? emptyNpmStats);
