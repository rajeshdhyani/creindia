export type PartnerCategory =
	| 'host-academic'
	| 'clinical'
	| 'international-research'
	| 'funder'
	| 'implementation';

export interface Partner {
	readonly id: string;
	readonly name: string;
	readonly shortName: string;
	readonly relationship: string;
	readonly category: PartnerCategory;
	readonly url?: string;
	readonly logoUrl?: string;
	readonly logoAlt?: string;
	readonly contextNote: string;
}

export const LOGO_PARTNERS: readonly Partner[] = [
	{
		id: 'iit-guwahati',
		name: 'Indian Institute of Technology Guwahati (IIT Guwahati)',
		shortName: 'IIT Guwahati',
		relationship: 'Host Institution (JBMSHST) & Research Collaborator',
		category: 'host-academic',
		url: 'https://www.iitg.ac.in/',
		logoUrl: '/media/Collaborators/IITG_logo.png',
		logoAlt: 'Indian Institute of Technology Guwahati logo',
		contextNote:
			'Host institution for the DBT Wellcome Trust India Alliance Intermediate Fellowship at the Jyoti and Bhupat Mehta School of Health Sciences and Technology, and active campus dog-ecology survey site.'
	},
	{
		id: 'gmch',
		name: 'Gauhati Medical College and Hospital (GMCH)',
		shortName: 'GMCH Guwahati',
		relationship: 'Clinical & Public Health Collaborator',
		category: 'clinical',
		url: 'https://gmchassam.gov.in/',
		logoUrl: '/media/Collaborators/gmch.png',
		logoAlt: 'Gauhati Medical College and Hospital logo',
		contextNote:
			'Clinical and public-health consortium collaborator supporting human bite surveillance, post-exposure prophylaxis pathways, and rabies elimination research in Assam.'
	},
	{
		id: 'aau-khanapara',
		name: 'College of Veterinary Science, Assam Agricultural University (Khanapara)',
		shortName: 'CVSc, AAU Khanapara',
		relationship: 'Formal MoU Partner (Rabies & AMR Research)',
		category: 'host-academic',
		url: 'https://www.vetbifg.ac.in/',
		logoUrl: '/media/Collaborators/Veterinary Khanapara.jpeg',
		logoAlt: 'College of Veterinary Science, Assam Agricultural University Khanapara logo',
		contextNote:
			'Signed a formal MoU on 5 June 2025 for collaborative rabies and antimicrobial resistance research, including up to ₹1,00,000 postgraduate research grant support. Note: legacy website link upgraded from HTTP to HTTPS.'
	},
	{
		id: 'university-of-bern',
		name: 'University of Bern (Veterinary Public Health Institute)',
		shortName: 'University of Bern',
		relationship: 'International Research & Tracking Tails Lead Partner',
		category: 'international-research',
		url: 'https://www.unibe.ch/index_eng.html',
		logoUrl: '/media/Collaborators/university-of-bern-logo.png',
		logoAlt: 'University of Bern logo',
		contextNote:
			'International consortium collaborator and lead institution for the five-country Tracking Tails research project funded by the Swiss National Science Foundation.'
	},
	{
		id: 'university-of-sydney',
		name: 'Sydney Medical School, The University of Sydney',
		shortName: 'University of Sydney',
		relationship: 'International Consortium & APCOVE Collaborator',
		category: 'international-research',
		url: 'https://www.sydney.edu.au/medicine-health/',
		logoUrl: '/media/Collaborators/Sydney_Medical_School_logo.png',
		logoAlt: 'Sydney Medical School, The University of Sydney logo',
		contextNote:
			'International academic partner across dog-mediated rabies epidemiology, free-roaming dog ecology, and One Health workforce capacity initiatives.'
	}
] as const;

export const NAMED_FUNDERS_AND_PARTNERS: readonly Partner[] = [
	{
		id: 'dbt-wellcome-india-alliance',
		name: 'DBT Wellcome Trust India Alliance',
		shortName: 'India Alliance',
		relationship: 'Primary Fellowship Funder',
		category: 'funder',
		contextNote:
			'Funds the Clinical & Public Health Intermediate Fellowship supporting CRE India flagship dog-mediated rabies elimination research hosted at IIT Guwahati.'
	},
	{
		id: 'snsf',
		name: 'Swiss National Science Foundation (SNSF)',
		shortName: 'SNSF',
		relationship: 'Tracking Tails Funder',
		category: 'funder',
		contextNote:
			'Funds the multinational Tracking Tails study linking Uganda, Chad, India, Indonesia, and Switzerland with JH CREIndia Foundation as the India partner.'
	},
	{
		id: 'swiss-tph',
		name: 'Swiss Tropical and Public Health Institute (Swiss TPH, Basel)',
		shortName: 'Swiss TPH',
		relationship: 'Research Collaborator',
		category: 'international-research',
		contextNote:
			'International research collaborator contributing epidemiological and One Health systems expertise to the rabies elimination consortium.'
	},
	{
		id: 'university-of-glasgow',
		name: 'University of Glasgow',
		shortName: 'University of Glasgow',
		relationship: 'Research Collaborator',
		category: 'international-research',
		contextNote:
			'Academic consortium partner contributing quantitative ecology and rabies elimination modelling expertise.'
	},
	{
		id: 'brooke-india',
		name: 'Brooke India (Brooke Hospital for Animals)',
		shortName: 'Brooke India',
		relationship: 'Assam Veterinary Surveillance Workshop & Udalguri Seminar Co-organiser',
		category: 'implementation',
		contextNote:
			'Implementation partner co-organising the Assam Field Veterinarian Surveillance Workshop and the Grassroots One Health Seminar in Udalguri.'
	},
	{
		id: 'wvs-mission-rabies',
		name: 'Worldwide Veterinary Service (Mission Rabies)',
		shortName: 'WVS / Mission Rabies',
		relationship: 'Assam Field Veterinarian Surveillance Workshop Co-organiser',
		category: 'implementation',
		contextNote:
			'Field implementation partner co-organising practical rabies surveillance training for Assam government field veterinarians.'
	}
] as const;

export const ALL_PARTNERS: readonly Partner[] = [
	...LOGO_PARTNERS,
	...NAMED_FUNDERS_AND_PARTNERS
];
