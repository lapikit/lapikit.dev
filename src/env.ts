import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_BASE_URL: { public: true, static: true },
	PUBLIC_DEV: { public: true, static: true },
	GITHUB_TOKEN: { schema: (input) => input },
	PUBLIC_GTM_ID: { public: true, static: true },
	PUBLIC_GTAG_ID: { public: true, static: true }
});
