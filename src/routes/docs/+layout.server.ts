import { docs } from '#lib/server/content.ts';

export function load() {
	return { navigation: docs.navigation };
}
