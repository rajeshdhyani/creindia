<script lang="ts">
	import type { PageData } from './$types';
	import {
		CollaboratorsStrip,
		FieldChapters,
		GetInvolvedSection,
		HeroSection,
		ImpactMetricsBand,
		MissionCredentialsSplit,
		NewsResearchSpotlight,
		ProgrammesGrid
	} from '$lib/components/home';
	import { SITE_INFO, SOCIAL_LINKS } from '$lib/data';

	let { data }: { data: PageData } = $props();

	const orgJsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': ['NGO', 'Organization'],
		name: data.organization.legalName,
		alternateName: data.organization.name,
		url: `https://${SITE_INFO.domain}`,
		logo: `https://${SITE_INFO.domain}/brand/logos/CREIndia-logo-primary.svg`,
		description: data.organization.mission,
		email: SITE_INFO.email,
		telephone: SITE_INFO.phoneHref.replace(/^tel:/, ''),
		address: {
			'@type': 'PostalAddress',
			streetAddress: 'IIT Guwahati',
			addressLocality: 'Guwahati',
			addressRegion: 'Assam',
			addressCountry: 'IN'
		},
		sameAs: SOCIAL_LINKS.map((s) => s.href)
	});

	const jsonLdScript = $derived(
		'<script type="application/ld+json">' +
			JSON.stringify(orgJsonLd).replace(/</g, '\\u003c') +
			'<' +
			'/script>'
	);
</script>

<svelte:head>
	<title>CREIndia — Stopping rabies at the source | JH CREIndia Foundation</title>
	<meta
		name="description"
		content="JH CREIndia Foundation is a Section 8 public-health and One Health organisation working to eliminate dog-mediated rabies across India through vaccination, surveillance, research, and community outreach."
	/>
	<meta property="og:title" content="CREIndia — Stopping rabies at the source" />
	<meta
		property="og:description"
		content="Verified One Health rabies elimination, free-roaming dog vaccination, field research, and community programmes across 4 Indian states."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://CREIndia.org/" />
	<link rel="canonical" href="https://CREIndia.org/" />
	{@html jsonLdScript}
</svelte:head>

<HeroSection />
<ImpactMetricsBand metrics={data.metrics} lastUpdated={data.metricsLastUpdated} />
<MissionCredentialsSplit />
<ProgrammesGrid programmes={data.programmes} />
<FieldChapters sites={data.fieldSites} />
<NewsResearchSpotlight items={data.spotlight} />
<CollaboratorsStrip logoPartners={data.logoPartners} namedPartners={data.namedPartners} />
<GetInvolvedSection />
