export type MetricGroup = 'primary' | 'secondary';

export type MetricCategory =
	| 'vaccination'
	| 'outreach'
	| 'research'
	| 'footprint'
	| 'capacity'
	| 'funding';

export interface ImpactMetric {
	readonly id: string;
	readonly value: number | string;
	readonly displayValue: string;
	readonly unitLabel?: string;
	readonly label: string;
	readonly context: string;
	readonly sourceCitation: string;
	readonly asOf: string;
	readonly group: MetricGroup;
	readonly category: MetricCategory;
}

export const METRICS_LAST_UPDATED = 'September 2026';

export const METRICS_SUMMARY_NOTE =
	'All figures reflect audited CRE India field databases, published newsletters, and archived peer-reviewed records — no estimates or placeholder projections.';

export const PRIMARY_METRICS: readonly ImpactMetric[] = [
	{
		id: 'dogs-vaccinated',
		value: 1325,
		displayValue: '1,325',
		label: 'Free-roaming & community dogs vaccinated',
		context: 'Logged with 100% GPS and QR digital tracking across active field survey zones',
		sourceCitation: 'CRE India field database (dashboard.php)',
		asOf: '2025–2026',
		group: 'primary',
		category: 'vaccination'
	},
	{
		id: 'people-reached',
		value: 9523,
		displayValue: '9,523',
		label: 'People reached through direct awareness',
		context:
			'4,953 schoolchildren across 27 schools, 2,600 rural residents, 1,660 urban residents, and 310 paramedical staff',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'primary',
		category: 'outreach'
	},
	{
		id: 'publications',
		value: 51,
		displayValue: '51',
		label: 'Peer-reviewed publications',
		context:
			'Rabies epidemiology, free-roaming dog ecology, One Health economics, and public health (2006–2026)',
		sourceCitation: 'CRE India publication archive & News & Views Issue 03',
		asOf: 'September 2026',
		group: 'primary',
		category: 'research'
	},
	{
		id: 'states-sites',
		value: 4,
		displayValue: '4',
		unitLabel: 'States',
		label: 'Indian states across 6 active field sites',
		context:
			'Assam (Udalguri, Kamrup Metro, IIT Guwahati), Meghalaya (Shillong), Haryana (Panchkula), and Maharashtra (Baramati)',
		sourceCitation: 'Field implementation records & Meghalaya partnership',
		asOf: 'September 2026',
		group: 'primary',
		category: 'footprint'
	},
	{
		id: 'iec-assets',
		value: 63,
		displayValue: '63',
		label: 'Open-access IEC posters & flyers',
		context: '61 illustrated posters and 2 flyers in Assamese (22), English (22), and Bodo (19)',
		sourceCitation: 'CRE India IEC visual library',
		asOf: '2026',
		group: 'primary',
		category: 'outreach'
	}
] as const;

export const SECONDARY_METRICS: readonly ImpactMetric[] = [
	{
		id: 'unique-dog-profiles',
		value: 570,
		displayValue: '570+',
		label: 'Unique QR dog profiles',
		context: 'Individually identified free-roaming dogs registered with QR codes and photographs',
		sourceCitation: 'CRE India field database (dashboard.php:51-57)',
		asOf: '2025–2026',
		group: 'secondary',
		category: 'vaccination'
	},
	{
		id: 'linked-dog-images',
		value: 500,
		displayValue: '500+',
		label: 'Linked dog image records',
		context: 'Visual capture histories supporting multi-day re-sighting verification',
		sourceCitation: 'CRE India field database (dashboard.php:63-69)',
		asOf: '2025–2026',
		group: 'secondary',
		category: 'vaccination'
	},
	{
		id: 'digital-survey-locations',
		value: 4,
		displayValue: '4',
		label: 'Digital survey locations',
		context: 'Udalguri, Hattigarh Tea Estate, IIT Guwahati Campus, and Shillong',
		sourceCitation: 'CRE India field database (dashboard.php:39-45)',
		asOf: '2025–2026',
		group: 'secondary',
		category: 'footprint'
	},
	{
		id: 'gps-qr-tracking',
		value: 100,
		displayValue: '100%',
		label: 'GPS & QR tracking rate',
		context: 'Full geolocation and QR-tag traceability for dogs enrolled in digital campaigns',
		sourceCitation: 'CRE India field database (dashboard.php:75-81)',
		asOf: '2025–2026',
		group: 'secondary',
		category: 'vaccination'
	},
	{
		id: 'multidisciplinary-specialists',
		value: 20,
		displayValue: '20',
		label: 'Multidisciplinary specialists',
		context:
			'Leadership, senior advisors, field veterinarians, public-health researchers, and technical specialists',
		sourceCitation: 'CRE India roster (director.php, advisors.php, team.php)',
		asOf: '2026',
		group: 'secondary',
		category: 'capacity'
	},
	{
		id: 'schoolchildren-reached',
		value: 4953,
		displayValue: '4,953',
		label: 'Schoolchildren reached',
		context: 'Students attending structured rabies prevention and humane coexistence sessions',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'outreach'
	},
	{
		id: 'schools-covered',
		value: 27,
		displayValue: '27',
		label: 'Schools covered',
		context: 'Including 15 schools surveyed in Udalguri and 7 Guwahati schools in Kamrup Metro',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'outreach'
	},
	{
		id: 'school-teachers-trained',
		value: 37,
		displayValue: '37',
		label: 'School teachers trained',
		context: '19 teachers in Kamrup Metro (Sept 2023) and 18 teachers in Udalguri (Oct 2024)',
		sourceCitation: 'kamrup_metro.php:24 & udalguri.php:30',
		asOf: 'October 2024',
		group: 'secondary',
		category: 'capacity'
	},
	{
		id: 'tea-gardens-udalguri',
		value: 11,
		displayValue: '11',
		label: 'Tea gardens in Udalguri intervention',
		context: 'Community KAP surveys and outreach across tea-estate settlements',
		sourceCitation: 'udalguri.php:30 & Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'footprint'
	},
	{
		id: 'developmental-blocks-surveyed',
		value: 11,
		displayValue: '11',
		label: 'Developmental blocks surveyed',
		context: 'Economic burden and rabies impact assessment across Udalguri District',
		sourceCitation: 'Newsletter_July.pdf (p. 2)',
		asOf: 'July 2026',
		group: 'secondary',
		category: 'research'
	},
	{
		id: 'paramedical-staff-reached',
		value: 310,
		displayValue: '310',
		label: 'Paramedical staff reached',
		context: 'Frontline clinic staff engaged through bite-management awareness and KAP assessments',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'capacity'
	},
	{
		id: 'urban-residents-reached',
		value: 1660,
		displayValue: '1,660',
		label: 'Urban residents reached',
		context: 'Direct awareness outreach alongside 204 urban households surveyed in Panchkula',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2) & panchkula.php:35',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'outreach'
	},
	{
		id: 'rural-residents-reached',
		value: 2600,
		displayValue: '2,600',
		label: 'Rural residents reached',
		context: 'Village and tea-estate dialogues covering wound washing, PEP, and vaccination',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'outreach'
	},
	{
		id: 'field-veterinarians-trained',
		value: 32,
		displayValue: '32',
		label: 'Field veterinarians trained',
		context: 'Nominated by the Directorate of Animal Husbandry & Veterinary, Government of Assam',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'capacity'
	},
	{
		id: 'workshops-conducted',
		value: 11,
		displayValue: '11',
		label: 'Workshops conducted',
		context: 'Hands-on training workshops across surveillance, qualitative methods, and education',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'capacity'
	},
	{
		id: 'active-volunteers',
		value: 25,
		displayValue: '25',
		label: 'Active volunteers',
		context: 'Community and student volunteers supporting field enumeration and outreach events',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'capacity'
	},
	{
		id: 'internships-and-projects',
		value: 5,
		displayValue: '5',
		label: 'Internships & student projects',
		context: 'Mentored field and research placements in epidemiology and One Health',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'capacity'
	},
	{
		id: 'online-sessions',
		value: 6,
		displayValue: '6',
		label: 'Online learning sessions',
		context: 'Virtual seminars connecting researchers, veterinary students, and practitioners',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'capacity'
	},
	{
		id: 'collaborative-trainings',
		value: 5,
		displayValue: '5',
		label: 'Collaborative trainings',
		context: 'Joint capacity-building programmes delivered with academic and animal-health partners',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2)',
		asOf: 'August 2025',
		group: 'secondary',
		category: 'capacity'
	},
	{
		id: 'meghalaya-contribution',
		value: 100000,
		displayValue: '₹1,00,000',
		label: 'Meghalaya rabies elimination contribution',
		context: 'Financial contribution by JH CreIndia Foundation supporting state-level efforts',
		sourceCitation: 'index.php:323, 792–794 (July 2026)',
		asOf: 'July 2026',
		group: 'secondary',
		category: 'funding'
	},
	{
		id: 'aau-pg-research-grant',
		value: 100000,
		displayValue: 'up to ₹1,00,000',
		label: 'AAU postgraduate research grant support',
		context:
			'Committed under the June 5, 2025 MoU with College of Veterinary Science, AAU Khanapara',
		sourceCitation: 'Views & Voices Issue 01 (Aug 2025, p. 2) & event.php:52–56',
		asOf: 'June 2025',
		group: 'secondary',
		category: 'funding'
	},
	{
		id: 'scientific-conferences',
		value: 7,
		displayValue: '7+',
		label: 'Scientific conferences & symposia',
		context:
			'Nature Conference 2026, World Veterinary Congress Tokyo 2026, IWEC 2026, RIB 2025, ISVEE 17, India Alliance Conclave 2026, and ENTRVST 2026',
		sourceCitation: 'index.php:302–434, event.php:110–114 & Newsletter_July.pdf p. 2',
		asOf: 'September 2026',
		group: 'secondary',
		category: 'research'
	}
] as const;
