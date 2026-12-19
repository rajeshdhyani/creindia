export interface UpiDetailsConfig {
	readonly accountName: string;
	readonly upiId: string;
	readonly qrImage: string;
	readonly qrAlt: string;
	readonly upiBannerImage: string;
	readonly upiBannerAlt: string;
	readonly receiptEmail: string;
}

export interface ContactExtendedConfig {
	readonly addressLine: string;
	readonly email: string;
	readonly phoneDisplay: string;
	readonly phoneHref: string;
	readonly whatsappDisplay: string;
	readonly whatsappHref: string;
	readonly mapEmbedUrl: string;
	readonly mapTitle: string;
	readonly mapExternalUrl: string;
	readonly responseExpectation: string;
}

export interface DonationImpactArea {
	readonly id: string;
	readonly title: string;
	readonly description: string;
	readonly metricContext: string;
}

export interface CsrCredentialItem {
	readonly label: string;
	readonly detail: string;
}

export interface CsrPartnershipBrief {
	readonly heading: string;
	readonly summary: string;
	readonly credentials: readonly CsrCredentialItem[];
	readonly deliverables: readonly string[];
}

export interface VolunteerTrack {
	readonly id:
		| 'field-outreach'
		| 'veterinary-support'
		| 'public-health-internships'
		| 'digital-editorial';
	readonly title: string;
	readonly description: string;
	readonly commitment: string;
}

export interface SponsorshipOption {
	readonly id: string;
	readonly title: string;
	readonly description: string;
	readonly focusArea: string;
	readonly partnerType: 'vaccination-sponsorship';
	readonly ctaLabel: string;
	readonly ctaHref: string;
}

export interface PrivacySection {
	readonly id: string;
	readonly title: string;
	readonly paragraphs: readonly string[];
	readonly bullets?: readonly string[];
}

export const UPI_DETAILS: UpiDetailsConfig = {
	accountName: 'JH CreIndia Foundation',
	upiId: 'creindia@sbi',
	qrImage: '/media/official/QR_Creindia.png',
	qrAlt: 'Official JH CreIndia Foundation UPI QR code for creindia@sbi',
	upiBannerImage: '/media/official/Creindia_upi_id.png',
	upiBannerAlt: 'JH CreIndia Foundation official UPI handle creindia@sbi',
	receiptEmail: 'info@creindia.org'
} as const;

export const CONTACT_EXTENDED: ContactExtendedConfig = {
	addressLine: 'Indian Institute of Technology Guwahati (IIT Guwahati), Guwahati, Assam, India',
	email: 'info@creindia.org',
	phoneDisplay: '(+91) 9181936406',
	phoneHref: 'tel:+919181936406',
	whatsappDisplay: '(+91) 9181936406',
	whatsappHref: 'https://wa.me/919181936406',
	mapEmbedUrl:
		'https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d57279.95390179636!2d91.696194!3d26.196772!3m2!1i1024!2i768!4f13.1!2m1!1sIIT%20Guwahati%20Guwahati%2C%20Assam!5e0!3m2!1sen!2sin!4v1745152263036!5m2!1sen!2sin',
	mapTitle: 'Map showing Indian Institute of Technology Guwahati, Guwahati, Assam, India',
	mapExternalUrl: 'https://www.google.com/maps/search/?api=1&query=26.196772,91.696194',
	responseExpectation: 'Our team typically responds to enquiries within 2 to 3 working days.'
} as const;

export const SECTION_8_DISCLOSURE =
	'JH CreIndia Foundation is a registered Section 8 non-profit organisation in India hosted within the IIT Guwahati public-health ecosystem. Eligible donations qualify for tax-exemption documentation under applicable Indian law. Donors and institutional partners may request formal receipts and statutory certificates by emailing info@creindia.org or submitting the receipt acknowledgement form.' as const;

export const DONATION_IMPACT_AREAS: readonly DonationImpactArea[] = [
	{
		id: 'community-vaccination',
		title: 'Community Vaccination Drives',
		description:
			'Supports field anti-rabies vaccination camps, vaccine cold-chain supplies, and humane handling for free-roaming and community dogs across partner districts.',
		metricContext: '1,325 dogs vaccinated in active digital field campaigns'
	},
	{
		id: 'gps-qr-surveillance',
		title: 'GPS & QR Surveillance Tracking',
		description:
			'Supports mobile population enumeration, GPS geo-tagging, and QR tag registration so every vaccinated dog maintains an auditable longitudinal health record.',
		metricContext: '570+ unique dog profiles with 100% GPS and QR tracking'
	},
	{
		id: 'school-awareness-kits',
		title: 'School Rabies-Awareness Kits',
		description:
			'Prints and delivers multilingual IEC posters and bite-prevention flyers in English, Assamese, and Bodo for schools, tea estates, and primary health centres.',
		metricContext: '4,953 schoolchildren across 27 schools reached; 63 open-access IEC assets'
	},
	{
		id: 'workforce-training',
		title: 'Field Veterinarian & Educator Training',
		description:
			'Equips government-nominated field veterinarians, school teachers, and paramedical staff with practical surveillance, rabies prevention, and wound-management training.',
		metricContext: '32 field veterinarians and 37 school teachers trained'
	}
] as const;

export const CSR_PARTNERSHIP_BRIEF: CsrPartnershipBrief = {
	heading: 'Institutional & CSR Partnership Brief',
	summary:
		'JH CreIndia Foundation partners with CSR foundations, state health and veterinary departments, academic institutions, and civil-society organisations to deliver accountable One Health — the connected health of people, animals, and the environment — programmes across India.',
	credentials: [
		{
			label: 'Section 8 legal structure',
			detail:
				'Registered non-profit organisation in India operating with formal donor acknowledgement and statutory documentation available on request.'
		},
		{
			label: 'Peer-reviewed research accountability',
			detail:
				'Over 50 peer-reviewed publications spanning rabies epidemiology, free-roaming dog ecology, One Health economics, and community health systems (2006–2026).'
		},
		{
			label: 'Research & fellowship ecosystem',
			detail:
				'Hosted within the IIT Guwahati public-health ecosystem alongside DBT Wellcome Trust India Alliance fellowship work and international academic collaborators.'
		},
		{
			label: 'Formal MoU experience',
			detail:
				'Active Memorandum of Understanding with Assam Agricultural University (College of Veterinary Science, Khanapara) supporting postgraduate rabies research up to ₹1,00,000.'
		},
		{
			label: 'State-level collaboration',
			detail:
				'Ongoing rabies elimination partnership in Meghalaya including a ₹1,00,000 institutional contribution toward strengthening state field readiness.'
		}
	],
	deliverables: [
		'Defined district or municipal geography agreed jointly with local health and veterinary stakeholders.',
		'Baseline and endline enumeration metrics supported by GPS-tagged field records and QR dog profiles.',
		'Transparent financial and programmatic reporting tied directly to verifiable digital field records.',
		'Co-branded multilingual IEC outreach kits in English, Assamese, Bodo, or partner-requested regional languages where appropriate.'
	]
} as const;

export const VOLUNTEER_CONTEXT_NOTE =
	'Verified field record: 25 active volunteers and 5 internships and projects reported in Views & Voices Issue 01 (15 August 2025).' as const;

export const VOLUNTEER_TRACKS: readonly VolunteerTrack[] = [
	{
		id: 'field-outreach',
		title: 'Field & Community Outreach',
		description:
			'Support community dialogues, school bite-prevention assemblies, tea-estate outreach, and distribution of multilingual IEC materials alongside local coordinators.',
		commitment: 'Camp-based or short district placements'
	},
	{
		id: 'veterinary-support',
		title: 'Veterinary & Vaccination Support',
		description:
			'Assist licensed veterinary teams with humane handling, cold-chain logistics, post-vaccination observation, and QR tag recording during field drives.',
		commitment: 'Drive days or multi-week field blocks'
	},
	{
		id: 'public-health-internships',
		title: 'Public Health & Epidemiology Internships',
		description:
			'Contribute to KAP survey data collection, dog enumeration datasets, literature syntheses, and One Health field evaluations with academic mentorship.',
		commitment: '4 to 12 week structured internships'
	},
	{
		id: 'digital-editorial',
		title: 'Digital & Editorial Contributions',
		description:
			'Strengthen multilingual translation review, accessible science communication, Echoes field photo-stories, and open-access knowledge toolkits.',
		commitment: 'Flexible remote collaboration'
	}
] as const;

export const SPONSORSHIP_OPTIONS: readonly SponsorshipOption[] = [
	{
		id: 'district-vaccination-drive',
		title: 'District Mass Vaccination Drive',
		description:
			'Back a coordinated anti-rabies vaccination drive for free-roaming and community dogs with cold-chain management, GPS/QR tracking, and post-drive coverage reporting.',
		focusArea: 'District Mass Vaccination Drive',
		partnerType: 'vaccination-sponsorship',
		ctaLabel: 'Sponsor a vaccination drive',
		ctaHref:
			'/get-involved?type=vaccination-sponsorship&focus=District+Mass+Vaccination+Drive#partner'
	},
	{
		id: 'school-awareness-workshop',
		title: 'School Bite-Prevention Workshop & IEC Kit',
		description:
			'Support teacher-led bite-prevention workshops paired with printed Assamese, Bodo, or English IEC posters explaining wound washing and timely post-exposure care.',
		focusArea: 'School Bite-Prevention Workshop & IEC Kit',
		partnerType: 'vaccination-sponsorship',
		ctaLabel: 'Support school awareness kits',
		ctaHref:
			'/get-involved?type=vaccination-sponsorship&focus=School+Bite-Prevention+Workshop+%26+IEC+Kit#partner'
	},
	{
		id: 'vet-surveillance-training',
		title: 'Field Veterinarian Surveillance Training',
		description:
			'Enable practical hands-on workshops strengthening animal rabies surveillance, sample referral, and wound-management coordination among government field teams.',
		focusArea: 'Field Veterinarian Surveillance Training',
		partnerType: 'vaccination-sponsorship',
		ctaLabel: 'Fund surveillance training',
		ctaHref:
			'/get-involved?type=vaccination-sponsorship&focus=Field+Veterinarian+Surveillance+Training#partner'
	}
] as const;

export const PRIVACY_EFFECTIVE_DATE = '19 December 2026' as const;

export const PRIVACY_SECTIONS: readonly PrivacySection[] = [
	{
		id: 'who-we-are',
		title: 'Who We Are & Scope',
		paragraphs: [
			'This Privacy and Data Ethics Policy applies to the public website operated by JH CreIndia Foundation (CRE India — Collaborate for Rabies Eradication India), a registered Section 8 non-profit organisation in India hosted within the Indian Institute of Technology Guwahati (IIT Guwahati) public-health ecosystem.',
			'We collect only the information necessary to respond to enquiries, coordinate volunteering and institutional partnerships, send requested updates, and prepare donor acknowledgement records. For any question about this policy, email info@creindia.org.'
		]
	},
	{
		id: 'information-we-collect',
		title: 'Information We Collect Through Forms',
		paragraphs: [
			'Each form on this website is limited to the specific purpose stated above it. Submitting a form is voluntary, and we do not sell, rent, or trade contact details with third parties.'
		],
		bullets: [
			'Contact enquiries: name, email address, subject, message, and optional phone number or organisation to answer your request.',
			'Volunteer and internship expressions of interest: name, email, location, preferred track, availability, motivation, and optional background or phone number to evaluate participation.',
			'Partner and CSR enquiries: contact name, organisation, email, partnership category, geographic focus, and brief description to scope institutional collaboration.',
			'Newsletter subscriptions: email address, optional first name, and topic preference to share Views & Voices editions and field updates.',
			'Donor receipt requests: donor name, email, donor category, contribution amount, transaction date, UTR reference, and optional phone, organisation, notes, or PAN strictly to reconcile and issue formal donation documentation.'
		]
	},
	{
		id: 'donor-privacy-and-upi',
		title: 'Donor Transparency, UPI Payments & Tax-Receipt Data',
		paragraphs: [
			'All UPI contributions made to creindia@sbi take place directly inside your own UPI or banking application. This website never asks for, transmits, or stores debit or credit card numbers, CVVs, netbanking passwords, or UPI PINs.',
			'When you voluntarily provide a Permanent Account Number (PAN) to prepare eligible tax-exemption receipts under Indian law, it is formatted for verification only, masked in confirmation displays (for example XXXXX1234X), and never written to application logs.'
		]
	},
	{
		id: 'research-and-field-ethics',
		title: 'Field Research, Community Photography & One Health Data Ethics',
		paragraphs: [
			'JH CreIndia Foundation operates under formal research ethics and humane public-health standards aligned with One Health — the connected health of people, animals, and the environment.',
			'Human participant studies, interviews, and community stories published on this website are collected with informed consent and respect for community dignity. GPS coordinates and QR dog profiles in our digital surveillance records track vaccinated free-roaming dogs and public vaccination sites — never the private movements of individual citizens.'
		]
	},
	{
		id: 'cookies-and-embeds',
		title: 'Cookies, Third-Party Embeds & External Portals',
		paragraphs: [
			'This public website uses zero third-party advertising trackers or behavioural profiling cookies. Certain pages provide links or embedded services operated by external providers, which apply their own privacy policies:'
		],
		bullets: [
			'Google Maps embed on the Contact page displaying the IIT Guwahati campus location.',
			'External academic publishers and DOI repositories linked from peer-reviewed publications on the Resources page.',
			'Operational field portals hosted on *.creindia.org subdomains (superadmin, creadmin, orgadmin, and dataanalysis), which are governed by role-based authentication and separate operational access controls.'
		]
	},
	{
		id: 'retention-and-rights',
		title: 'Data Retention & Your Rights',
		paragraphs: [
			'We retain enquiry, volunteering, and newsletter records only for as long as needed to fulfil the stated communication purpose or comply with legal accounting obligations applicable to Section 8 non-profit organisations in India.',
			'You may request access to, correction of, or deletion of your personal contact details, or opt out of newsletter updates at any time, by emailing info@creindia.org from the address associated with your submission.'
		]
	},
	{
		id: 'updates-and-contact',
		title: 'Policy Updates & Grievance Contact',
		paragraphs: [
			'We review this policy periodically as our field programmes and digital tools evolve. Any material update will be reflected on this page alongside the revised effective date above.',
			'Privacy enquiries, data requests, and grievances may be directed to JH CreIndia Foundation, Indian Institute of Technology Guwahati (IIT Guwahati), Guwahati, Assam, India — email info@creindia.org or telephone (+91) 9181936406.'
		]
	}
] as const;
