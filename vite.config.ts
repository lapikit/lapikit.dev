import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { lapikitPreprocess } from 'lapikit/preprocess';
import devtoolsJson from 'vite-plugin-devtools-json';
import { sveltekit } from '@sveltejs/kit/vite';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig } from 'vite';

const keyboardWidgetWarnings = [
	'a11y_no_noninteractive_tabindex',
	'a11y_no_noninteractive_element_interactions'
];

export default defineConfig(({ command }) => ({
	plugins: [
		enhancedImages(),
		sveltekit({
			compilerOptions: {
				warningFilter: (warning) =>
					!(
						warning.filename?.endsWith('lapinosaure-game.svelte') &&
						keyboardWidgetWarnings.includes(warning.code)
					)
			},
			preprocess: [lapikitPreprocess({ plugins: ['repl'] }), vitePreprocess()],
			adapter: adapter({ out: 'build', precompress: true, envPrefix: '' }),
			// tested on PageSpeed (2026-10-01): 32768 inlines every stylesheet but doubles TBT
			// (130 -> 270/320 ms) and drops the scores to 86 mobile / 88 desktop. Keep 10240
			inlineStyleThreshold: 10240
		}),
		...(command === 'serve' ? [devtoolsJson()] : [])
	],
	server: { fs: { allow: ['content'] } }
}));
