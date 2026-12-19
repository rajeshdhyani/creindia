import { DONATE_CTA, PORTAL_LINKS, SITE_INFO, SOCIAL_LINKS } from '$lib/config/site';

export { DONATE_CTA, PORTAL_LINKS, SITE_INFO, SOCIAL_LINKS };

export interface StrategicPillar {
	readonly number: string;
	readonly title: string;
	readonly description: string;
}

export interface UpiDetails {
	readonly id: string;
	readonly qrImageUrl: string;
	readonly idImageUrl: string;
}

export interface Coordinates {
	readonly lat: number;
	readonly lng: number;
}

export interface FlagshipGrant {
	readonly title: string;
	readonly funder: string;
	readonly fellowship: string;
	readonly hostInstitution: string;
	readonly partners: readonly string[];
}

export interface TrackingTailsProject {
	readonly title: string;
	readonly leadInstitution: string;
	readonly funder: string;
	readonly partnerUniversity: string;
	readonly countries: readonly string[];
	readonly indiaPartner: string;
}

export interface TaglineTranslation {
	readonly language: string;
	readonly text: string;
	readonly scriptNote?: string;
}

export interface OrganizationProfile {
	readonly name: string;
	readonly legalName: string;
	readonly acronymExpansion: string;
	readonly promise: string;
	readonly descriptor: string;
	readonly oneHealthDefinition: string;
	readonly mission: string;
	readonly vision: string;
	readonly narrative: string;
	readonly strategicPillars: readonly StrategicPillar[];
	readonly legalStatus: string;
	readonly legalDisclosure: string;
	readonly upi: UpiDetails;
	readonly coordinates: Coordinates;
	readonly secondaryNewsletterPhone: string;
	readonly flagshipGrant: FlagshipGrant;
	readonly trackingTailsProject: TrackingTailsProject;
	readonly taglineTranslations: readonly TaglineTranslation[];
	readonly iecAssetLanguages: readonly string[];
	readonly totalLanguagesAcrossOutreachAndIec: number;
	readonly iecLanguageNote: string;
}

export const ORGANIZATION: OrganizationProfile = {
	name: SITE_INFO.name,
	legalName: SITE_INFO.legalName,
	acronymExpansion: 'Collaborate for Rabies Eradication India',
	promise: 'Evidence that works where life happens.',
	descriptor: SITE_INFO.descriptor,
	oneHealthDefinition: 'the connected health of people, animals, and the environment',
	mission:
		'To eliminate rabies, mitigate zoonoses and strengthen public-health systems in India through One Health action.',
	vision: 'Resilient communities, empowered by One Health solutions rooted in Indian realities.',
	narrative:
		'Health is shared. A dog bite, a missed vaccination, a weak surveillance link, or a gap in local knowledge can put a family and an entire community at risk. CreIndia connects research, government systems, professionals, and communities to act early, act together, and prevent avoidable harm. Rabies elimination is the immediate priority; stronger One Health systems are the lasting outcome.',
	strategicPillars: [
		{
			number: '01',
			title: 'Prevent rabies',
			description: 'Protect people and animals through evidence-based prevention.'
		},
		{
			number: '02',
			title: 'Connect health systems',
			description: 'Make human, animal, and environmental health work together.'
		},
		{
			number: '03',
			title: 'Build local capability',
			description: 'Equip professionals and communities with knowledge, tools, and confidence.'
		},
		{
			number: '04',
			title: 'Turn evidence into action',
			description: 'Translate research and field learning into programmes and policy.'
		}
	],
	legalStatus: 'Section 8 non-profit organisation (Companies Act, India)',
	legalDisclosure:
		'JH CreIndia Foundation is a registered Section 8 non-profit organisation in India. Donations are eligible for tax-exemption documentation; contact info@creindia.org for institutional receipts and statutory certificates.',
	upi: {
		id: 'creindia@sbi',
		qrImageUrl: '/media/official/QR_Creindia.png',
		idImageUrl: '/media/official/Creindia_upi_id.png'
	},
	coordinates: {
		lat: 26.196772,
		lng: 91.696194
	},
	secondaryNewsletterPhone: '(+91) 7738-088-699',
	flagshipGrant: {
		title:
			'Implementing a comprehensive One Health approach to eradicate dog-mediated rabies from India',
		funder: 'DBT Wellcome Trust India Alliance',
		fellowship: 'Clinical & Public Health Intermediate Fellowship (Dr. Harish Kumar Tiwari)',
		hostInstitution:
			'Indian Institute of Technology Guwahati (Jyoti and Bhupat Mehta School of Health Sciences and Technology)',
		partners: [
			'JH CreIndia Foundation',
			'University of Bern',
			'University of Sydney',
			'Swiss Tropical and Public Health Institute (Swiss TPH, Basel)',
			'University of Glasgow',
			'Gauhati Medical College & Hospital (GMCH)'
		]
	},
	trackingTailsProject: {
		title: 'Tracking Tails',
		leadInstitution: 'University of Bern',
		funder: 'Swiss National Science Foundation (SNSF)',
		partnerUniversity: 'Makerere University',
		countries: ['Uganda', 'Chad', 'India', 'Indonesia', 'Switzerland'],
		indiaPartner: 'JH CreIndia Foundation'
	},
	taglineTranslations: [
		{
			language: 'English',
			text: "Fighting Rabies Through 'One Health'"
		},
		{
			language: 'Telugu',
			text: 'ఒక ఆరోగ్యం ద్వారా రాబీస్‌తో పోరాడడం'
		},
		{
			language: 'Tamil',
			text: 'ஒரு ஆரோக்கியத்தின் மூலம் ரேபிஸை எதிர்த்துப் போராடுதல்'
		},
		{
			language: 'Sanskrit',
			text: 'एकस्वास्थ्यस्य माध्यमेन रेबिजविरुद्धं युद्धम्'
		},
		{
			language: 'Marathi',
			text: 'एका आरोग्याद्वारे रेबीजशी लढा'
		},
		{
			language: 'Assamese',
			text: "'এক স্বাস্থ্য' (One Health) দৃষ্টিভংগীৰ জৰিয়তে জলাতংক ৰোগৰ বিৰুদ্ধে যুঁজ দিয়া"
		},
		{
			language: 'Bengali',
			text: 'ওয়ান হেলথ (One Health)-এর মাধ্যমে জলাতঙ্কের বিরুদ্ধে লড়াই'
		}
	],
	iecAssetLanguages: ['English', 'Assamese', 'Bodo'],
	totalLanguagesAcrossOutreachAndIec: 8,
	iecLanguageNote:
		"CRE India's One Health tagline is communicated across 7 languages in public outreach (English, Telugu, Tamil, Sanskrit, Marathi, Assamese, and Bengali), while downloadable illustrated IEC posters and flyers are currently published in English, Assamese, and Bodo — 8 Indian and global languages total."
} as const;
