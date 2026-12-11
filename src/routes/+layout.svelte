<script lang="ts">
	import type { LayoutProps } from './$types';
	import { PUBLIC_BASE_URL, PUBLIC_DEV } from '$app/env/public';

	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import { onMount, setContext, untrack } from 'svelte';
	import { themeScript } from 'lapikit/hooks';
	import { MediaQuery } from 'svelte/reactivity';

	import { getBreadcrumbStructuredData } from '#lib/seo/breadcrumbs.ts';
	import {
		getTechArticleStructuredData,
		getWebsiteStructuredData
	} from '#lib/seo/structured-data.ts';
	import { capitalize, printConsoleMessage } from '#lib/utils/index.ts';
	import { setNpmStats } from '#lib/state/npm.svelte.ts';
	import { setGithubStats } from '#lib/state/github.svelte.ts';
	import { NavState, setNavContext } from '#lib/state/nav.svelte.ts';
	import { code_lang_script, persistPreferences } from '#lib/state/ui.svelte.ts';

	// components
	// consent stays static: for a new visitor it is the LCP element, a dynamic import would add
	// a network round trip before it can paint
	import ConsentModal from '#lib/components/layout/consent-modal.svelte';
	import Header from '#lib/components/layout/header.svelte';
	import Footer from '#lib/components/layout/footer.svelte';

	let { children, data }: LayoutProps = $props();

	import '@fontsource-variable/archivo';
	import '@fontsource-variable/jetbrains-mono';
	import '#lib/styles/layout.scss';

	// search and click spark are not needed for the first render: their JS loads on demand
	const loadSearch = () => import('#lib/components/search/search.svelte');
	const loadClickSpark = () => import('#lib/components/layout/click-spark.svelte');

	persistPreferences();

	const isDesktop = new MediaQuery('min-width: 1024px');
	const path = $derived(page.url.pathname.replace(/\/$/, '') || '/');
	const seo = $derived(page.data.seo);
	const seoTitle = $derived(getHeadString(seo.head, 'title') ?? seo.title);
	const seoDescription = $derived(getHeadString(seo.head, 'description') ?? `Read ${seo.title}.`);
	const seoType = $derived(seo.type === 'website' ? 'website' : 'article');
	const origin = PUBLIC_BASE_URL.replace(/\/$/, '');
	const canonicalUrl = $derived(`${origin}${path}`);
	const ogImage = `${origin}/og/default.png`;
	const ogImageAlt = 'Lapikit, simple and optimized components library for Svelte';
	// error pages must not be indexed nor declare the URL they failed on as canonical
	const isError = $derived(page.status >= 400);
	// deprecated pages stay reachable for existing links but leave the index (and the sitemap)
	const noIndex = $derived(isError || seo.state === 'deprecated');
	const pageTitle = $derived(getPageTitle());
	const breadcrumbs = $derived(page.data.breadcrumbs);
	const breadcrumbSchema = $derived(getBreadcrumbStructuredData(breadcrumbs, origin));
	const structuredData = $derived(
		[
			breadcrumbSchema,
			path === '/' ? getWebsiteStructuredData(origin) : null,
			path.startsWith('/docs/') && !noIndex
				? getTechArticleStructuredData(seo, {
						origin,
						url: canonicalUrl,
						headline: capitalize(seoTitle),
						description: seoDescription,
						image: ogImage
					})
				: null
		].filter(Boolean)
	);
	const structuredDataTags = $derived(structuredData.map(toJsonLdScriptTag).join(''));

	function getPageTitle() {
		if (isError) return `${page.status === 404 ? 'Page not found' : 'Error'} • Lapikit`;
		if (path === '/') return `${capitalize(seoTitle)} • Svelte Components Library`;
		// matches the searched phrase ("svelte button component") rather than the bare name
		if (path.startsWith('/docs/components/')) {
			return `Svelte ${capitalize(seoTitle)} Component • Lapikit`;
		}
		// hook names are code identifiers: "useTheme" must not become "UseTheme"
		const title = /^use[A-Z]/.test(seoTitle) ? seoTitle : capitalize(seoTitle);
		return `${title} • Lapikit Svelte Components`;
	}

	function getHeadString(head: unknown, key: 'title' | 'description') {
		if (typeof head !== 'object' || head === null) return undefined;
		const value = (head as Record<string, unknown>)[key];
		return typeof value === 'string' && value.trim() ? value.trim() : undefined;
	}

	function toJsonLdScriptTag(data: unknown) {
		const json = JSON.stringify(data).replace(/</g, '\\u003c');

		// eslint-disable-next-line no-useless-escape
		return `<script type="application/ld+json">${json}<\/script>`;
	}

	untrack(() => {
		setNpmStats(data.npm);
		setGithubStats(data.github);
	});

	// states
	let searchOpen = $state(false);
	let searchLoaded = $state(false);
	let idle = $state(false);

	function toggleSearch() {
		searchLoaded = true;
		searchOpen = !searchOpen;
	}

	// once loaded, search.svelte handles CTRL+K itself: this one only covers the first press
	function handleKeydown(event: KeyboardEvent) {
		if (searchLoaded) return;
		if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
			event.preventDefault();
			toggleSearch();
		}
	}

	onMount(() => {
		printConsoleMessage();

		const done = () => (idle = true);

		if ('requestIdleCallback' in window) requestIdleCallback(done, { timeout: 2000 });
		else setTimeout(done, 1000);
	});

	const nav = setNavContext(new NavState());

	afterNavigate(({ shallow, type }) => {
		if (shallow && type === 'goto') return;

		return nav.close();
	});

	$effect(() => {
		if (searchOpen) nav.close();
	});

	setContext('search', {
		get open() {
			return searchOpen;
		},
		toggle: toggleSearch
	});
</script>

<svelte:head>
	{@html themeScript()}
	{@html code_lang_script}
	<title>{pageTitle}</title>
	<link rel="icon" href="/favicon.ico" sizes="48x48" />
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<link rel="manifest" href="/manifest.webmanifest" />
	{#if !isError}
		<link rel="canonical" href={canonicalUrl} />
	{/if}
	<meta name="description" content={seoDescription} />
	<meta
		name="robots"
		content={PUBLIC_DEV === 'true'
			? 'noindex, nofollow'
			: noIndex
				? 'noindex, follow'
				: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}
	/>
	<meta name="generator" content="Lapikit" />
	<meta name="application-name" content="Lapikit" />
	<meta name="referrer" content="strict-origin-when-cross-origin" />
	<meta property="og:locale" content="en_US" />
	<meta property="og:site_name" content="Lapikit" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={seoDescription} />
	<meta property="og:type" content={seoType} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={ogImageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={seoDescription} />
	<meta name="twitter:image" content={ogImage} />
	<meta name="twitter:image:alt" content={ogImageAlt} />

	<meta name="color-scheme" content="light dark" />

	{#if !isError}
		{@html structuredDataTags}
	{/if}
</svelte:head>

<svelte:window onkeydown={handleKeydown} />

{#if isDesktop.current && idle}
	{#await loadClickSpark() then { default: ClickSpark }}
		<ClickSpark sparkColor="#2a6df4" />
	{/await}
{/if}

<kit:app>
	<Header />

	{@render children()}

	<Footer />

	<ConsentModal />
	{#if searchLoaded}
		{#await loadSearch() then { default: Search }}
			<Search bind:open={searchOpen} />
		{/await}
	{/if}
</kit:app>
