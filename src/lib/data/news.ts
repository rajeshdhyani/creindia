export type NewsCategory =
	| 'conference'
	| 'webinar'
	| 'training'
	| 'partnership'
	| 'media'
	| 'outreach'
	| 'consortium'
	| 'policy';

export interface NewsEvent {
	readonly id: string;
	/** Sortable ISO date string; for month- or year-only milestones, represents display order only. */
	readonly isoDate: string;
	readonly dateDisplay: string;
	readonly category: NewsCategory;
	readonly categoryLabel: string;
	readonly headline: string;
	readonly summary: string;
	readonly location?: string;
	readonly imageUrl?: string;
	readonly imageAlt?: string;
	readonly externalUrl?: string;
	readonly documentUrl?: string;
	readonly featured?: boolean;
}

export type BlogSourceType = 'original-blog' | 'newsletter-essay';

export interface BlogPost {
	readonly slug: string;
	readonly title: string;
	readonly author: string;
	readonly authorRole: string;
	readonly dateDisplay: string;
	readonly sourceType: BlogSourceType;
	readonly summary: string;
	readonly keyTakeaways: readonly string[];
	readonly imageUrl?: string;
	readonly imageAlt?: string;
	readonly documentUrl?: string;
	readonly ctaLabel: string;
}

export interface SpotlightItem {
	readonly id: string;
	readonly kind: 'event' | 'publication' | 'media';
	readonly refId: string;
	readonly eyebrow: string;
	readonly title: string;
	readonly dateDisplay: string;
	readonly summary: string;
	readonly imageUrl?: string;
	readonly imageAlt?: string;
	readonly href: string;
	readonly documentUrl?: string;
	readonly externalUrl?: string;
	readonly ctaLabel: string;
}

export const NEWS_EVENTS: readonly NewsEvent[] = [
	{
		id: 'entrvst-2026',
		isoDate: '2026-09-23',
		dateDisplay: '23 Sept 2026',
		category: 'webinar',
		categoryLabel: 'International Webinar',
		headline: 'ENTRVST Scientific Webinar Series Invited Talk',
		summary:
			'Founder Dr. Harish Kumar Tiwari spoke on "Advancing Rabies Elimination in Asia: From Evidence to Coordinated Action", sharing lessons from CRE India’s One Health field research and district collaborations.',
		location: 'Online',
		imageUrl: '/media/latest News/ENTRVST.png',
		imageAlt: 'Poster for the ENTRVST Scientific Webinar Series talk on rabies elimination in Asia'
	},
	{
		id: 'one-health-school-2026',
		isoDate: '2026-09-15',
		dateDisplay: 'Sept 2026',
		category: 'training',
		categoryLabel: 'Academic Training',
		headline: 'India One Health School Program — Peer Training at IIT Guwahati',
		summary:
			'The CRE India team participated in peer training organised by the Jyoti and Bhupat Mehta School of Health Sciences and Technology (JBMSHST), IIT Guwahati, in collaboration with the Indian Institute of Public Health (IIPH) Gandhinagar.',
		location: 'IIT Guwahati, Assam',
		imageUrl: '/media/latest News/JBMSHST.jpeg',
		imageAlt: 'Participants at the India One Health School Program peer training at IIT Guwahati'
	},
	{
		id: 'nature-2026',
		isoDate: '2026-09-10',
		dateDisplay: 'Sept 2026',
		category: 'conference',
		categoryLabel: 'Conference',
		headline: 'Nature Conference 2026 at MAHE, Karnataka',
		summary:
			'Presented a research poster on rabies and canine virus seroprevalence among free-roaming dogs in Udalguri, Northeast India. Dr. Harish Kumar Tiwari delivered a short talk on CRE India’s One Health digital platform for dog enumeration, identification, vaccination monitoring, and bite-response support.',
		location: 'Manipal Academy of Higher Education, Karnataka',
		imageUrl: '/media/gallery/DSC_0197.webp',
		imageAlt: 'CRE India conference presentation at Nature Conference 2026',
		featured: true
	},
	{
		id: 'octavate-2026',
		isoDate: '2026-08-10',
		dateDisplay: '10–12 Aug 2026',
		category: 'conference',
		categoryLabel: 'Tech Conclave',
		headline: 'OCTAVATE — NEST Cluster Tech Conclave at IIT Guwahati',
		summary:
			'The JH CREIndia Foundation team showcased One Health field technology, digital monitoring workflows, and district research outcomes at OCTAVATE at IIT Guwahati.',
		location: 'IIT Guwahati, Assam',
		imageUrl: '/media/latest News/OCTAVATE.jpeg',
		imageAlt: 'CRE India team at the OCTAVATE NEST Cluster Tech Conclave at IIT Guwahati'
	},
	{
		id: 'meghalaya-2026',
		isoDate: '2026-07-25',
		dateDisplay: 'July 2026',
		category: 'partnership',
		categoryLabel: 'State Partnership',
		headline: 'Meghalaya Rabies Elimination Partnership & ₹1 Lakh Contribution',
		summary:
			'JH CREIndia Foundation partnered with Meghalaya to strengthen state rabies-elimination efforts and contributed Rs. 1,00,000 toward field capacity and programme support.',
		location: 'Meghalaya',
		imageUrl:
			'/media/gallery/inaugural ceremony in Meghalaya/2f640886-c074-4b20-9386-9d7f89568922.jpeg',
		imageAlt: 'Inaugural ceremony marking the Meghalaya rabies elimination partnership'
	},
	{
		id: 'iwec-2026',
		isoDate: '2026-07-20',
		dateDisplay: 'July 2026',
		category: 'conference',
		categoryLabel: 'Conference Panel',
		headline: 'International Wildlife Ecology Conference (IWEC) 2026, Ashoka University',
		summary:
			'Dr. Harish Kumar Tiwari served as a panelist examining wildlife–dog–human disease interfaces and coordinated One Health responses at Ashoka University.',
		location: 'Ashoka University, New Delhi',
		imageUrl:
			'/media/gallery/Panel discussion International Wildlife Conference/7b9ec99b-ac45-4e29-92d1-348e025ba024.jpeg',
		imageAlt: 'Panel discussion at the International Wildlife Ecology Conference 2026',
		featured: true
	},
	{
		id: 'dbt-ia-conclave-2026',
		isoDate: '2026-07-15',
		dateDisplay: 'July 2026',
		category: 'conference',
		categoryLabel: 'Funder Conclave',
		headline: 'DBT Wellcome Trust India Alliance Conclave 2026',
		summary:
			'Dr. Harish Kumar Tiwari represented the One Health rabies-elimination fellowship at the India Alliance Conclave 2026, sharing field progress with clinical and public-health peers.',
		location: 'India',
		imageUrl:
			'/media/gallery/DBT Wellcome news Photos/693e4bdc-1336-4974-b748-97b6ca3963a7.jpeg',
		imageAlt: 'Fellows and presenters at the DBT Wellcome Trust India Alliance Conclave 2026'
	},
	{
		id: 'tracking-tails-2026',
		isoDate: '2026-07-01',
		dateDisplay: 'July 2026',
		category: 'consortium',
		categoryLabel: 'Global Consortium',
		headline: 'Launch of Multinational Tracking Tails Research Project',
		summary:
			'CRE India serves as the official India partner in the University of Bern and Swiss National Science Foundation Tracking Tails project, launched with Makerere University across Uganda, Chad, India, Indonesia, and Switzerland.',
		location: 'Uganda, Chad, India, Indonesia & Switzerland'
	},
	{
		id: 'wvc-tokyo-2026',
		isoDate: '2026-04-21',
		dateDisplay: '21–24 Apr 2026',
		category: 'conference',
		categoryLabel: 'Global Congress',
		headline: 'World Veterinary Congress 2026, Tokyo, Japan',
		summary:
			'Dr. Harish Kumar Tiwari presented findings on dog-bite epidemiology and rabies post-exposure prophylaxis adherence across Assam’s tea-estate communities.',
		location: 'Tokyo, Japan'
	},
	{
		id: 'the-hindu-2025',
		isoDate: '2025-12-26',
		dateDisplay: '26 Dec 2025',
		category: 'media',
		categoryLabel: 'National Media',
		headline:
			'Featured in The Hindu: "Rabies: The cruel and expensive disease of India’s most impoverished"',
		summary:
			'National investigative feature by Divya Gandhi and Afshan Yasmeen citing CRE India and IIT Guwahati’s One Health research on rural PEP and RIG access barriers and humane dog management.',
		location: 'The Hindu (National Edition)',
		documentUrl:
			'/docs/doc/Rabies_ The cruel and expensive disease of India’s most impoverished - The Hindu.pdf',
		featured: true
	},
	{
		id: 'rib-2025',
		isoDate: '2025-09-01',
		dateDisplay: '2025',
		category: 'conference',
		categoryLabel: 'International Plenary',
		headline: 'Plenary Address at Rabies in Borneo (RIB 2025), Kuching, Malaysia',
		summary:
			'Dr. Harish Kumar Tiwari delivered an invited plenary address on community education, awareness, and behaviour change toward the global Zero by 30 rabies-elimination target.',
		location: 'Kuching, Malaysia'
	},
	{
		id: 'srma-training-2025',
		isoDate: '2025-06-23',
		dateDisplay: '23 June 2025',
		category: 'training',
		categoryLabel: 'Capacity Building',
		headline: 'In-House Training on Systematic Review and Meta-Analysis (SRMA)',
		summary:
			'Facilitated by Dr. Parimala Mohanty (AIIMS Bhubaneswar / CRE India) to build rigorous systematic evidence-synthesis skills across the research team.',
		location: 'IIT Guwahati, Assam',
		imageUrl: '/media/latest News/23 June 2025.jpeg',
		imageAlt: 'Researchers attending the in-house SRMA training session led by Dr. Parimala Mohanty'
	},
	{
		id: 'boston-kids-workshop-2025',
		isoDate: '2025-06-06',
		dateDisplay: '6 June 2025',
		category: 'outreach',
		categoryLabel: 'School Outreach',
		headline: 'Rabies Awareness Workshop at Boston Kid’s Children Valley',
		summary:
			'Interactive child-safety and dog-bite prevention workshop equipping young learners with practical habits around free-roaming and pet dogs.',
		location: 'Assam',
		imageUrl: '/media/latest News/6 June 2025.jpeg',
		imageAlt: 'Students taking part in the rabies awareness workshop at Boston Kid’s Children Valley'
	},
	{
		id: 'aau-mou-2025',
		isoDate: '2025-06-05',
		dateDisplay: '5 June 2025',
		category: 'partnership',
		categoryLabel: 'Institutional MoU',
		headline:
			'MoU Signed with Assam Agricultural University / College of Veterinary Science, Khanapara',
		summary:
			'Signed by Dr. Harish Kumar Tiwari and Dr. Probodh Borah (Director of Research, Veterinary, AAU) to advance joint rabies and AMR research and support postgraduate scholars up to ₹1,00,000.',
		location: 'Khanapara, Guwahati, Assam',
		imageUrl: '/media/latest News/5 June 2025.jpeg',
		imageAlt: 'Signing of the MoU between JH CREIndia Foundation and Assam Agricultural University'
	},
	{
		id: 'biihr-global-alt-panel-2025',
		isoDate: '2025-06-01',
		dateDisplay: '1 June 2025',
		category: 'policy',
		categoryLabel: 'Policy Panel',
		headline: 'BIIHR & Global-ALT Asia-Pacific One Health Policy Panel',
		summary:
			'Panelist contribution to "Envisioning One Health Research and Policy Advocacy Network in Asia and the Pacific: Dogs, Humans and Everything in Between".',
		location: 'Asia-Pacific Regional Forum',
		imageUrl: '/media/latest News/1 June 2025.jpeg',
		imageAlt: 'BIIHR and Global-ALT Asia-Pacific One Health policy panel graphic'
	},
	{
		id: 'dibrugarh-vet-training-2025',
		isoDate: '2025-05-26',
		dateDisplay: '26–30 May 2025',
		category: 'training',
		categoryLabel: 'Veterinary Training',
		headline: '5-Day Veterinary Capacity-Building Program, Dibrugarh, Assam',
		summary:
			'Dr. Harish Kumar Tiwari served as expert consultant training veterinary professionals and para-professionals on equine health and welfare at the DRDA Training Center.',
		location: 'DRDA Training Center, Dibrugarh, Assam',
		imageUrl: '/media/latest News/26 - 30 May 2025.jpeg',
		imageAlt: 'Five-day veterinary training session at DRDA Training Center in Dibrugarh'
	},
	{
		id: 'khanapara-invited-talk-2025',
		isoDate: '2025-03-04',
		dateDisplay: '4 March 2025',
		category: 'outreach',
		categoryLabel: 'Invited Lecture',
		headline:
			'Invited Talk at Dept. of Animal Biotechnology, College of Veterinary Science, Khanapara',
		summary:
			'Lecture titled "Eliminating Dog-Mediated Rabies in India: What Will It Take?" examining surveillance gaps, mass vaccination coverage, and intersectoral action.',
		location: 'Khanapara, Guwahati, Assam',
		imageUrl: '/media/latest News/talk.jpeg',
		imageAlt: 'Invited lecture at the College of Veterinary Science, Khanapara'
	},
	{
		id: 'udalguri-one-health-seminar-2025',
		isoDate: '2025-02-20',
		dateDisplay: '20 Feb 2025',
		category: 'outreach',
		categoryLabel: 'Grassroots Seminar',
		headline: 'One Health Seminar: "Planting One Health in Our Lives!", Udalguri College',
		summary:
			'Multi-sectoral district seminar co-hosted with Brooke India featuring Udalguri DC Shri Pulak Patgiri, Dr. Salome Dürr (University of Bern), AIIMS Guwahati, ICAR-NIHSAD, forestry and health officials, and six NGOs.',
		location: 'Udalguri College, Assam',
		imageUrl: '/docs/report/OneHealth_page-0001.jpg',
		imageAlt: 'Cover page of the Udalguri College One Health Seminar report',
		documentUrl: '/docs/report/OneHealth.pdf'
	},
	{
		id: 'udalguri-six-schools-campaign-2024',
		isoDate: '2024-12-17',
		dateDisplay: '17–20 Dec 2024',
		category: 'outreach',
		categoryLabel: 'School Campaign',
		headline: 'Direct School Rabies Awareness Campaign Across 6 High Schools in Udalguri',
		summary:
			'Interactive sessions, visual posters, and pamphlets delivered across six high schools, Udalguri College, primary health centres, and the district veterinary office.',
		location: 'Udalguri District, Assam',
		imageUrl: '/media/Find Us/Udalguri District, Assam/10.jpeg',
		imageAlt: 'Students during the school rabies awareness campaign in Udalguri District'
	},
	{
		id: 'isvee-17-sydney-2024',
		isoDate: '2024-11-11',
		dateDisplay: '11–15 Nov 2024',
		category: 'conference',
		categoryLabel: 'Global Symposium',
		headline:
			'17th International Symposium on Veterinary Epidemiology and Economics (ISVEE 17), Sydney',
		summary:
			'Dr. Harish Kumar Tiwari and Dr. Salome Dürr coordinated a two-hour special session on "Eliminating Dog-Mediated Rabies — Synthesising a One Health Approach" featuring six scientific abstracts and an international panel.',
		location: 'Sydney, Australia'
	},
	{
		id: 'udalguri-teachers-workshop-2024',
		isoDate: '2024-10-18',
		dateDisplay: '18–19 Oct 2024',
		category: 'training',
		categoryLabel: 'Educator Workshop',
		headline: 'Two-Day Teachers’ Workshop in Udalguri',
		summary:
			'Trained 18 school teachers on sustainable pedagogical approaches to strengthen ongoing rabies-prevention awareness among schoolchildren.',
		location: 'Udalguri District, Assam',
		imageUrl: '/docs/report/WorkshopRep_page-0001.jpg',
		imageAlt: 'Cover page of the Two-Day Teachers’ Workshop report from Udalguri',
		documentUrl: '/docs/report/WorkshopRep.pdf'
	},
	{
		id: 'guwahati-vet-surveillance-workshop-2024',
		isoDate: '2024-07-25',
		dateDisplay: '25–26 July 2024',
		category: 'training',
		categoryLabel: 'Surveillance Workshop',
		headline: 'Field Veterinarian Surveillance Workshop, Guwahati',
		summary:
			'Skill-enhancement workshop for 32 government-nominated veterinarians on surveillance of dog-mediated rabies in livestock and wildlife in Assam, organised under IIT Guwahati with Brooke India and Worldwide Veterinary Service (Mission Rabies).',
		location: 'Guwahati, Assam'
	}
];

export const BLOG_POSTS: readonly BlogPost[] = [
	{
		slug: 'a-bite-too-late-brijesh-solanki',
		title: 'A Bite Too Late — What Brijesh Solanki’s Death Teaches Us About Rabies',
		author: 'Dr. Parimala Mohanty',
		authorRole: 'Senior Consultant · Public Health Specialist & Epidemiologist',
		dateDisplay: 'Editorial Essay',
		sourceType: 'original-blog',
		summary:
			'A respectful public-health reflection on the preventable loss of 22-year-old state-level kabaddi player Brijesh Solanki in Madhya Pradesh, who died of rabies weeks after rescuing a puppy from a drain and treating a minor nip as harmless. His passing underscores why immediate post-bite wound care, accessible prophylaxis, and proactive education across schools and homes must happen long before an emergency.',
		keyTakeaways: [
			'Wash any dog bite or scratch immediately with soap and running water for at least 15 minutes.',
			'Seek timely anti-rabies vaccination (ARV) and rabies immunoglobulin (RIG) when indicated — even for seemingly minor nips from puppies.',
			'Move beyond reactive post-fatality drives toward sustained school, community, and household awareness ("From Collar to Classroom").'
		],
		imageUrl: '/media/blog/Brijesh Solanki.png',
		imageAlt: 'Editorial illustration accompanying the public-health essay about Brijesh Solanki',
		ctaLabel: 'Read public-health essay'
	},
	{
		slug: 'from-classrooms-to-communities-ganesh-daimary',
		title: 'From Classrooms to Communities: My Journey into One Health',
		author: 'Ganesh Daimary',
		authorRole: 'Project Assistant & Consultant (Udalguri Field Operations)',
		dateDisplay: '15 Aug 2025 · Issue 01',
		sourceType: 'newsletter-essay',
		summary:
			'A frontline reflection on moving from science-education classrooms to coordinating school rabies awareness, free-roaming dog enumeration, and GPS tracking fieldwork in Udalguri District, Assam.',
		keyTakeaways: [
			'Practical science communication builds trust with teachers, students, and village households.',
			'Combining field enumeration with school outreach keeps prevention rooted in daily community life.'
		],
		imageUrl: '/media/latest News/1st Newsletter 15 Aug 2025.png',
		imageAlt: 'Cover of Views & Voices Issue 01 newsletter, August 2025',
		documentUrl: '/docs/Newsletter/CREIndia_Newsletter_15 Aug 2025.pdf',
		ctaLabel: 'Download Issue 01 PDF'
	},
	{
		slug: 'from-research-to-the-field-dilwar-hussain',
		title: 'From Research to the Field: My Journey in Rabies Control and Public Health',
		author: 'Dr. Dilwar Hussain',
		authorRole: 'Project Manager (Alumni), JBMSHST, IIT Guwahati',
		dateDisplay: 'April 2026 · Issue 02',
		sourceType: 'newsletter-essay',
		summary:
			'A personal field note tracing how demographic and spatial-analysis training connected with multi-sector coordination and community realities during the DBT-supported rabies elimination project in Assam.',
		keyTakeaways: [
			'Rigorous household and spatial data sharpen planning for rural health and veterinary teams.',
			'Coordinating academic researchers, government departments, and field staff sustains district implementation.'
		],
		imageUrl: '/media/latest News/April 2026.png',
		imageAlt: 'Cover of Views & Voices Issue 02 newsletter, April 2026',
		documentUrl: '/docs/Newsletter/Newsletter CREIndia_April-2026.pdf',
		ctaLabel: 'Download Issue 02 PDF'
	},
	{
		slug: 'home-away-from-home-aishwarya-shetty',
		title: 'Home Away from Home – My Assam Journey',
		author: 'Dr. Aishwarya Shetty',
		authorRole: 'Public Health Intern & Consultant (Alumni)',
		dateDisplay: 'July 2026 · Issue 03',
		sourceType: 'newsletter-essay',
		summary:
			'Reflections from a two-month One Health field research internship in Udalguri District, Assam, connecting community-listening practices, school sessions, and interdisciplinary public-health fieldwork.',
		keyTakeaways: [
			'Immersive field internships deepen understanding of rural care-seeking and access barriers.',
			'Local hospitality and cross-cultural teamwork strengthen participatory public-health research.'
		],
		imageUrl: '/media/latest News/July 2026.png',
		imageAlt: 'Cover of News & Views Issue 03 newsletter, July 2026',
		documentUrl: '/docs/Newsletter/Newsletter_July.pdf',
		ctaLabel: 'Download Issue 03 PDF'
	}
];

function getRequiredEvent(id: string): NewsEvent {
	const found = NEWS_EVENTS.find((item) => item.id === id);
	if (!found) {
		throw new Error(`Missing required NewsEvent for spotlight: ${id}`);
	}
	return found;
}

const natureSpotlightEvent = getRequiredEvent('nature-2026');
const hinduSpotlightEvent = getRequiredEvent('the-hindu-2025');

export const HOMEPAGE_SPOTLIGHT_META: readonly SpotlightItem[] = [
	{
		id: 'spotlight-nature-2026',
		kind: 'event',
		refId: natureSpotlightEvent.id,
		eyebrow: natureSpotlightEvent.categoryLabel,
		title: natureSpotlightEvent.headline,
		dateDisplay: natureSpotlightEvent.dateDisplay,
		summary: natureSpotlightEvent.summary,
		imageUrl: natureSpotlightEvent.imageUrl,
		imageAlt: natureSpotlightEvent.imageAlt,
		href: `/news#${natureSpotlightEvent.id}`,
		ctaLabel: 'Read conference update'
	},
	{
		id: 'spotlight-pub-51',
		kind: 'publication',
		refId: 'pub-51',
		eyebrow: 'Peer-Reviewed Research',
		title:
			'Strengthening animal rabies surveillance through a public-private One Health collaboration: Insights from a field veterinarian workshop in Assam, India',
		dateDisplay: '2026 · One Health, Vol. 22',
		summary:
			'Peer-reviewed study by Parimala Mohanty, Balaji Chandrasekhar, Dinesh Kumar Gupta, Ganesh Daimary, and Harish Kumar Tiwari reporting insights from Assam’s field veterinarian surveillance workshop.',
		href: '/research#pub-51',
		externalUrl: 'https://doi.org/10.1016/j.onehlt.2026.101462',
		ctaLabel: 'Read journal article'
	},
	{
		id: 'spotlight-the-hindu-2025',
		kind: 'media',
		refId: hinduSpotlightEvent.id,
		eyebrow: hinduSpotlightEvent.categoryLabel,
		title: hinduSpotlightEvent.headline,
		dateDisplay: hinduSpotlightEvent.dateDisplay,
		summary: hinduSpotlightEvent.summary,
		href: `/news#${hinduSpotlightEvent.id}`,
		documentUrl: hinduSpotlightEvent.documentUrl,
		ctaLabel: 'Open press feature'
	}
];

export const HOMEPAGE_SPOTLIGHT: readonly SpotlightItem[] = HOMEPAGE_SPOTLIGHT_META;
