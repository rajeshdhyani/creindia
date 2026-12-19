import { PORTAL_LINKS, type ExternalLinkItem } from '$lib/config/site';

export type FieldSiteStatus = 'active' | 'completed-study' | 'expansion';

export interface FieldSiteImage {
	readonly url: string;
	readonly alt: string;
}

export interface FieldSite {
	readonly slug: string;
	readonly name: string;
	readonly district: string;
	readonly state: string;
	readonly status: FieldSiteStatus;
	readonly isCoreChapter: boolean;
	readonly headlineStat: string;
	readonly summary: string;
	readonly highlights: readonly string[];
	readonly heroImageUrl: string;
	readonly heroImageAlt: string;
	readonly galleryImages: readonly FieldSiteImage[];
	readonly externalRefUrl?: string;
	readonly externalRefLabel?: string;
	readonly relatedPublicationIds: readonly string[];
	readonly ctaLabel: string;
}

export interface EnumerationStep {
	readonly step: number;
	readonly title: string;
	readonly description: string;
}

export interface EnumerationPlatform {
	readonly stack: readonly string[];
	readonly dogIdExample: string;
	readonly qrScannerUrl: string;
	readonly dataAnalysisPortalUrl: string;
	readonly operationalPortals: readonly ExternalLinkItem[];
	readonly capabilities: readonly string[];
	readonly sampleScreenshots: readonly FieldSiteImage[];
}

export const FIELD_SITES: readonly FieldSite[] = [
	{
		slug: 'udalguri',
		name: 'Udalguri District',
		district: 'Udalguri',
		state: 'Assam',
		status: 'active',
		isCoreChapter: true,
		headlineStat: '11 tea estates · 15 schools · 18 teachers trained',
		summary:
			'District-level rabies elimination model bordering Bhutan and Arunachal Pradesh, combining local field-office operations, tea-estate community surveys, school education, GPS collaring, mass dog vaccination, and economic-burden assessment.',
		highlights: [
			'Healthcare and paramedic KAP surveys conducted across district facilities (April–June 2024)',
			'Community KAP surveys completed across 11 tea estates (May–July 2024), including Borengajuli and Hattigarh',
			'Student surveys in 15 schools, two-day workshop training 18 teachers (October 2024), and direct sessions in 6 high schools (December 2024)',
			'Traditional healer (ojha/kobiraj) consultations alongside free mass dog vaccination and GPS collaring in Rowta, Bandarguri, Kajiamati, Khwmabari, and Jorpukhuri',
			'Economic-burden surveys across 11 developmental blocks, World Rabies Day at Borengajuli Tea Estate Hospital, and Grassroots One Health Seminar at Udalguri College (February 2025)'
		],
		heroImageUrl: '/media/Find Us/Udalguri District, Assam/1.jpeg',
		heroImageAlt:
			'CRE India field team conducting rabies prevention and community engagement activities in Udalguri District, Assam',
		galleryImages: [
			{
				url: '/media/Find Us/Udalguri District, Assam/2.jpeg',
				alt: 'Community awareness session held in Udalguri District, Assam'
			},
			{
				url: '/media/Find Us/Udalguri District, Assam/3.jpeg',
				alt: 'School and educator rabies prevention outreach in Udalguri District'
			},
			{
				url: '/media/Find Us/Udalguri District, Assam/4.jpeg',
				alt: 'Field survey coordination with local partners in Udalguri District'
			},
			{
				url: '/media/Find Us/Udalguri District, Assam/5.jpeg',
				alt: 'Free-roaming dog vaccination and monitoring fieldwork in Udalguri'
			},
			{
				url: '/media/Find Us/Udalguri District, Assam/6.jpeg',
				alt: 'One Health field engagement gathering in Udalguri District, Assam'
			}
		],
		externalRefUrl:
			'https://udalguri.assam.gov.in/information-and-services/rabies-elimination-project-iitg',
		externalRefLabel: 'View Government of Assam project page',
		relatedPublicationIds: [],
		ctaLabel: 'Explore Udalguri case study'
	},
	{
		slug: 'kamrup-metro',
		name: 'Kamrup Metro (Guwahati)',
		district: 'Kamrup Metro (Maligaon & Paltan Bazar)',
		state: 'Assam',
		status: 'active',
		isCoreChapter: true,
		headlineStat: '19 teachers trained across 7 Guwahati schools',
		summary:
			'Urban school engagement and free-roaming dog ecology research in Guwahati pairing a modified-Delphi teachers workshop in Maligaon with GPS dog-collaring and photographic enumeration studies in Paltan Bazar.',
		highlights: [
			'Three-day modified-Delphi workshop (19–21 September 2023) at St. Vivekananda English Academy, Maligaon',
			'Trained 19 teachers across 7 Guwahati schools: St. Vivekananda English Academy, Sonaram High School, Kaliram Baruah Girls High School, Pandu Adarsha HSS, Bidya Mandir HSS, Ambikagiri HSS, and Heritage Public School',
			'Co-designed 8 school-level rabies prevention interventions (published in BMC Public Health, 2025)',
			'GPS collaring and photographic enumeration in Paltan Bazar to map free-roaming dog home ranges and demographics (published in Preventive Veterinary Medicine, 2025)'
		],
		heroImageUrl: '/media/Find Us/Kamrup Metro/Teacher Workshop/1.jpeg',
		heroImageAlt:
			'School teachers participating in the modified-Delphi rabies prevention workshop in Maligaon, Kamrup Metro',
		galleryImages: [
			{
				url: '/media/Find Us/Kamrup Metro/Dog/1.jpeg',
				alt: 'Free-roaming dog observed during photographic enumeration in Paltan Bazar, Guwahati'
			},
			{
				url: '/media/Find Us/Kamrup Metro/Teacher Workshop/2.jpeg',
				alt: 'Educators collaborating on classroom rabies prevention activities in Guwahati'
			},
			{
				url: '/media/Find Us/Kamrup Metro/Dog/2.jpeg',
				alt: 'Urban dog ecology fieldwork supporting home-range mapping in Kamrup Metro'
			}
		],
		relatedPublicationIds: [],
		ctaLabel: 'Explore Kamrup Metro case study'
	},
	{
		slug: 'panchkula',
		name: 'Panchkula Municipal Corporation',
		district: 'Panchkula',
		state: 'Haryana',
		status: 'completed-study',
		isCoreChapter: true,
		headlineStat: '15 municipal sectors · 204 urban households',
		summary:
			'North India urban validation of the Application SuperDuplicates (AS) statistical modelling tool across 15 municipal sectors, paired with a household knowledge, attitudes, and practices (KAP) study.',
		highlights: [
			'Two-month motorcycle survey with GPS trackers and cameras across 15 municipal sectors',
			'Demonstrated reliable free-roaming dog population estimates using just 2 survey rounds instead of 5 or more sight-resight rounds (Frontiers in Veterinary Science, 2019)',
			'Administered urban KAP surveys to 204 households, identifying prevention gaps among lower socio-economic households and families with children aged 14 and under (PLOS NTDs, 2019)'
		],
		heroImageUrl: '/media/Find Us/Panchkula/1.jpeg',
		heroImageAlt:
			'Field survey map and findings from the urban free-roaming dog enumeration study in Panchkula, Haryana',
		galleryImages: [],
		relatedPublicationIds: [],
		ctaLabel: 'Explore Panchkula case study'
	},
	{
		slug: 'baramati',
		name: 'Baramati & Shirsuphal',
		district: 'Pune (Baramati & Shirsuphal)',
		state: 'Maharashtra',
		status: 'completed-study',
		isCoreChapter: true,
		headlineStat: 'Urban-rural enumeration & PHC staff KAP study',
		summary:
			'Western India comparative enumeration and health-systems study across Baramati town and Shirsuphal village examining dog-population methods, rural community awareness, and frontline Primary Health Centre readiness.',
		highlights: [
			'Evaluated free-roaming dog enumeration protocols and validated Application SuperDuplicates in rural Baramati (Frontiers in Veterinary Science, 2019; Scientific Reports, 2019)',
			'Conducted community KAP studies among rural residents in Shirsuphal village (PLOS NTDs, 2019)',
			'Assessed paramedical staff at rural Primary Health Centres (PLOS ONE, 2018), documenting bite-wound management training gaps among non-nursing staff and ARV/RIG supply-chain bottlenecks'
		],
		heroImageUrl: '/media/banner/6.jpeg',
		heroImageAlt:
			'CRE India public-health fieldwork representing comparative urban-rural rabies studies in Baramati and Shirsuphal',
		galleryImages: [],
		relatedPublicationIds: [],
		ctaLabel: 'Explore Baramati case study'
	},
	{
		slug: 'iit-guwahati',
		name: 'IIT Guwahati Campus',
		district: 'Kamrup (IIT Guwahati)',
		state: 'Assam',
		status: 'active',
		isCoreChapter: true,
		headlineStat: 'Zone-by-zone institutional campus dog ecology',
		summary:
			'Systematic zone-by-zone photographic enumeration and ecological assessment of free-roaming dogs inside a protected institutional campus, contrasting age, sex, territoriality, and human-dog interactions with open urban environments.',
		highlights: [
			'Structured zone surveys spanning hostels, canteens, academic blocks, and residential areas',
			'Longitudinal ecological baseline comparing campus free-roaming dog demographics against open city wards',
			'Active digital QR and GPS survey site linked with CRE India epidemiological training and research'
		],
		heroImageUrl: '/media/Find Us/IIT Guwahati/1.jpeg',
		heroImageAlt:
			'Institutional campus dog ecology and photographic enumeration fieldwork at IIT Guwahati, Assam',
		galleryImages: [
			{
				url: '/media/Find Us/IIT Guwahati/2.jpeg',
				alt: 'Survey documentation inside an IIT Guwahati campus zone'
			},
			{
				url: '/media/Find Us/IIT Guwahati/3.jpeg',
				alt: 'Campus free-roaming dog observation supporting photographic sight-resight records'
			},
			{
				url: '/media/Find Us/IIT Guwahati/4.jpeg',
				alt: 'Field researchers recording campus ecological observations at IIT Guwahati'
			},
			{
				url: '/media/Find Us/IIT Guwahati/5.jpeg',
				alt: 'Humane campus dog monitoring and interaction study at IIT Guwahati'
			}
		],
		relatedPublicationIds: [],
		ctaLabel: 'Explore IIT Guwahati study'
	},
	{
		slug: 'meghalaya',
		name: 'Shillong & State Partnership',
		district: 'East Khasi Hills (Shillong)',
		state: 'Meghalaya',
		status: 'expansion',
		isCoreChapter: false,
		headlineStat: '4th digital survey location · ₹1,00,000 contribution',
		summary:
			'Expansion of CRE India digital dog-enumeration and QR surveillance to Shillong, backed by a state-level rabies elimination partnership and a ₹1,00,000 financial contribution from JH CreIndia Foundation (July 2026).',
		highlights: [
			'Active as the fourth digital survey location in CRE India field databases alongside Udalguri, Hattigarh Tea Estate, and IIT Guwahati',
			'Formal state-level partnership launched to strengthen rabies elimination capacity across Meghalaya',
			'Includes a ₹1,00,000 contribution by JH CreIndia Foundation toward state rabies elimination efforts'
		],
		heroImageUrl:
			'/media/gallery/inaugural ceremony in Meghalaya/2f640886-c074-4b20-9386-9d7f89568922.jpeg',
		heroImageAlt:
			'Inaugural ceremony marking JH CreIndia Foundation partnership for rabies elimination in Meghalaya',
		galleryImages: [
			{
				url: '/media/gallery/inaugural ceremony in Meghalaya/d74c99c1-ce8a-44bf-87ff-b9a06fa1ea74.jpeg',
				alt: 'Partners and officials at the Meghalaya rabies elimination launch event'
			},
			{
				url: '/media/gallery/inaugural ceremony in Meghalaya/e605136f-3cd5-49e5-bed6-4fbab6840c9b.jpeg',
				alt: 'Participants gathered during the inaugural Meghalaya One Health ceremony'
			},
			{
				url: '/media/gallery/inaugural ceremony in Meghalaya/9401cf8d-bbaa-4e27-9fd8-f61ffd74122e.jpeg',
				alt: 'State collaboration milestone event in Shillong, Meghalaya'
			}
		],
		relatedPublicationIds: [],
		ctaLabel: 'Explore Meghalaya partnership'
	}
] as const;

export const CORE_FIELD_SITES: readonly FieldSite[] = FIELD_SITES.filter(
	(site) => site.isCoreChapter
);

export const ENUMERATION_STEPS: readonly EnumerationStep[] = [
	{
		step: 1,
		title: 'Design & import survey tracks',
		description:
			'Create survey tracks in Google Maps, export as KML/KMZ files, and import them into the CRE India field app through the Data Analysis Portal.'
	},
	{
		step: 2,
		title: 'Verify lane accessibility',
		description:
			'Field surveyors check route access on the ground and request track adjustments before formal enumeration begins.'
	},
	{
		step: 3,
		title: 'Assign tracks & transport mode',
		description:
			'Each finalised track is assigned to surveyors with a designated transport mode (Walk, Bike, or Car).'
	},
	{
		step: 4,
		title: 'Launch daily GPS-anchored surveys',
		description:
			'At the preset GPS start point, surveyors initiate Place Track 1 Day 1 and repeat consistently through Day 5.'
	},
	{
		step: 5,
		title: 'Capture multi-angle photographs',
		description:
			'Surveyors take multi-angle photographs of every free-roaming dog sighted along the track, excluding dogs inside private house compounds, pedigree breed dogs, and accompanied owned dogs.'
	},
	{
		step: 6,
		title: 'Record morphological & demographic metadata',
		description:
			'Each record captures age group, sex, coat colour, body size, body and coat condition, and distinguishing marks such as collars, scars, spots, or injuries.'
	},
	{
		step: 7,
		title: 'Complete route & sync to server',
		description:
			'Sightings are submitted continuously to the route end point, marked complete, and synced to the central database once connectivity is available.'
	},
	{
		step: 8,
		title: 'Validate five-day capture histories',
		description:
			'After five consecutive survey days, data analysts review submissions to classify unique dogs and merge repeat multi-day re-sightings.'
	},
	{
		step: 9,
		title: 'Assign Unique Dog ID & model population',
		description:
			'Visual and geolocation verification assigns an automatic Unique Dog ID (such as ASUD02A15) to produce reliable capture histories and regional population estimates.'
	}
] as const;

export const ENUMERATION_PLATFORM: EnumerationPlatform = {
	stack: [
		'React.js / Next.js web dashboard',
		'Node.js / Express.js REST API',
		'MongoDB longitudinal database',
		'Offline-capable field mobile app with GPS geo-tagging',
		'AI-assisted image and geolocation deduplication'
	],
	dogIdExample: 'ASUD02A15',
	qrScannerUrl: 'https://qr.scan.creindia.org/',
	dataAnalysisPortalUrl:
		PORTAL_LINKS.find((portal) => portal.href.includes('dataanalysis'))?.href ??
		'https://dataanalysis.creindia.org/login',
	operationalPortals: PORTAL_LINKS,
	capabilities: [
		'Offline sighting capture with automatic server sync when connectivity returns',
		'Visual and GPS-based deduplication across five-day photographic capture histories',
		'Public QR and photo lookup displaying dog vaccination status, vaccination date, and nearest Anti-Rabies Vaccination (ARV) centre'
	],
	sampleScreenshots: [
		{
			url: '/media/dog-1/Screenshot 2026-05-13 at 2.35.24-PM.png',
			alt: 'CRE India digital dog profile screenshot showing registered identification details and QR tracking view'
		},
		{
			url: '/media/dog-1/Screenshot 2026-05-13 at 2.35.34-PM.png',
			alt: 'Digital enumeration record view displaying field sighting metadata'
		},
		{
			url: '/media/dog-1/Screenshot 2026-05-13 at 2.35.42-PM.png',
			alt: 'Mobile bite-response lookup interface linking dog vaccination history'
		},
		{
			url: '/media/dog-1/Screenshot 2026-05-13 at 2.35.48-PM.png',
			alt: 'Vaccination status and nearest ARV referral information screen'
		}
	]
};
