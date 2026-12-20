export interface NewsletterIssue {
	readonly id: string;
	readonly issueNumber: number;
	readonly seriesTitle: string;
	readonly title: string;
	readonly dateDisplay: string;
	readonly isoDate: string;
	readonly highlights: readonly string[];
	readonly thumbnailUrl: string;
	readonly thumbnailAlt: string;
	readonly pdfUrl: string;
	readonly ctaLabel: string;
}

export interface TechnicalReport {
	readonly id: string;
	readonly typeLabel: string;
	readonly title: string;
	readonly dateDisplay: string;
	readonly isoDate: string;
	readonly summary: string;
	readonly thumbnailUrl: string;
	readonly thumbnailAlt: string;
	readonly pdfUrl: string;
	readonly ctaLabel: string;
}

export interface PressFeature {
	readonly id: string;
	readonly publication: string;
	readonly title: string;
	readonly authors: string;
	readonly dateDisplay: string;
	readonly isoDate: string;
	readonly summary: string;
	readonly pdfUrl: string;
	readonly ctaLabel: string;
}

export interface EchoesStory {
	readonly id: string;
	readonly author: string;
	readonly title: string;
	readonly location: string;
	readonly excerpt: string;
	readonly imageUrl: string;
	readonly imageAlt: string;
}

export type IecLanguage = 'English' | 'Assamese' | 'Bodo';
export type IecFormat = 'poster' | 'flyer';

export interface IecAsset {
	readonly id: string;
	readonly language: IecLanguage;
	readonly format: IecFormat;
	readonly title: string;
	readonly theme: string;
	readonly fileUrl: string;
	readonly alt: string;
}

export interface OutreachLanguageNotes {
	readonly downloadableLanguages: readonly IecLanguage[];
	readonly downloadableAssetCount: number;
	readonly taglineLanguages: readonly string[];
	readonly allOutreachLanguages: readonly string[];
	readonly totalOutreachLanguageCount: number;
	readonly requestEmail: string;
	readonly requestNote: string;
}

export const NEWSLETTERS: readonly NewsletterIssue[] = [
	{
		id: 'nl-01',
		issueNumber: 1,
		seriesTitle: 'Views & Voices',
		title: 'Views & Voices — Issue No. 01, Vol. 1',
		dateDisplay: '15 August 2025',
		isoDate: '2025-08-15',
		highlights: [
			'Inaugural Independence Day edition summarizing CRE India milestones and impact metrics',
			'School outreach across 27 schools reaching 4,953 students in Assam',
			'Memorandum of Understanding signed with Assam Agricultural University on 5 June 2025',
			'Grassroots One Health Seminar at Udalguri College (20 February 2025) and ISVEE 17 Sydney special session',
			'Field reflection by Ganesh Daimary and Dr. Parimala Mohanty Swiss Excellence Postdoctoral Fellowship'
		],
		thumbnailUrl: '/media/latest News/1st Newsletter 15 Aug 2025.png',
		thumbnailAlt: 'Cover page of CRE India Views & Voices Newsletter Issue 01, dated 15 August 2025',
		pdfUrl: '/docs/Newsletter/CREIndia_Newsletter_15 Aug 2025.pdf',
		ctaLabel: 'Download Issue 01 PDF'
	},
	{
		id: 'nl-02',
		issueNumber: 2,
		seriesTitle: 'Views & Voices',
		title: 'Views & Voices — Issue No. 02',
		dateDisplay: 'April 2026',
		isoDate: '2026-04-01',
		highlights: [
			'Plenary talk at Rabies in Borneo (RIB 2025) in Kuching, Malaysia, and Annual Veterinary Public Health Conference poster',
			'Free mass anti-rabies vaccination drive and Khwmabari village engagement in Udalguri District',
			'WOHI exchange visit to University of Bern and Swiss TPH with Dr. Jakob Zinsstag and Dr. Salome Dürr',
			'Walkthrough of the CRE India digital dog enumeration application',
			'The Hindu national media spotlight and field reflection by Dr. Dilwar Hussain'
		],
		thumbnailUrl: '/media/latest News/April 2026.png',
		thumbnailAlt: 'Cover page of CRE India Views & Voices Newsletter Issue 02, dated April 2026',
		pdfUrl: '/docs/Newsletter/Newsletter CREIndia_April-2026.pdf',
		ctaLabel: 'Download Issue 02 PDF'
	},
	{
		id: 'nl-03',
		issueNumber: 3,
		seriesTitle: 'News & Views',
		title: 'News & Views — Issue No. 03',
		dateDisplay: 'July 2026',
		isoDate: '2026-07-01',
		highlights: [
			'Launch of the multinational Tracking Tails project with University of Bern, SNSF, and Makerere University across five countries',
			'Eleven-block dog-bite economic burden surveys across Udalguri District',
			'World Veterinary Congress 2026 presentation in Tokyo and University of Bern PhD module teaching',
			'Udalguri GPS dog collaring fieldwork and Jorpukhuri vaccination camp',
			'Assam internship reflection by Dr. Aishwarya Shetty and welcome note for Dr. Ishani Gogoi'
		],
		thumbnailUrl: '/media/latest News/July 2026.png',
		thumbnailAlt: 'Cover page of CRE India News & Views Newsletter Issue 03, dated July 2026',
		pdfUrl: '/docs/Newsletter/Newsletter_July.pdf',
		ctaLabel: 'Download Issue 03 PDF'
	},
	{
		id: 'nl-04',
		issueNumber: 4,
		seriesTitle: 'Views & Voices',
		title: 'Views & Voices — Issue No. 04, Vol. 1',
		dateDisplay: 'September 2026',
		isoDate: '2026-09-01',
		highlights: [
			'ENTRVST Scientific Webinar talk delivered on 23 September 2026',
			'Nature Conference 2026 poster and short talk at MAHE, Karnataka',
			'Meghalaya rabies elimination collaboration and ₹1 lakh institutional contribution',
			'OCTAVATE NEST Cluster Tech Conclave at IIT Guwahati (10–12 August 2026)',
			'India One Health School Program peer training with JBMSHST IIT Guwahati and IIPH Gandhinagar, plus reflection by Darshana Padmapati'
		],
		thumbnailUrl: '/media/latest News/4 newsletter.png',
		thumbnailAlt: 'Cover page of CRE India Views & Voices Newsletter Issue 04, dated September 2026',
		pdfUrl: '/docs/Newsletter/CREIndia newsletter sept.pdf',
		ctaLabel: 'Download Issue 04 PDF'
	}
];

export const TECHNICAL_REPORTS: readonly TechnicalReport[] = [
	{
		id: 'rep-01',
		typeLabel: 'Technical Report',
		title: 'One Health Initiative at the Grassroots',
		dateDisplay: '20 February 2025',
		isoDate: '2025-02-20',
		summary:
			'Proceedings and key recommendations from the grassroots One Health seminar hosted at Udalguri College, bringing together educators, veterinarians, public-health practitioners, and community stakeholders.',
		thumbnailUrl: '/docs/report/OneHealth_page-0001.jpg',
		thumbnailAlt: 'First page cover of One Health Initiative at the Grassroots seminar report',
		pdfUrl: '/docs/report/OneHealth.pdf',
		ctaLabel: 'Download seminar report PDF'
	},
	{
		id: 'rep-02',
		typeLabel: 'Workshop Report',
		title:
			'Sustainable pedagogical approaches to improve awareness of dog-mediated rabies and free-roaming dogs among school children in Udalguri',
		dateDisplay: '18–19 October 2024',
		isoDate: '2024-10-18',
		summary:
			'Documentation of the two-day educator workshop designing culturally appropriate classroom modules on dog-bite prevention, post-exposure care, and humane coexistence with free-roaming dogs.',
		thumbnailUrl: '/docs/report/WorkshopRep_page-0001.jpg',
		thumbnailAlt: 'First page cover of the Udalguri school educator workshop report',
		pdfUrl: '/docs/report/WorkshopRep.pdf',
		ctaLabel: 'Download workshop report PDF'
	},
	{
		id: 'rep-03',
		typeLabel: 'Campaign Report',
		title: 'World Rabies Day / Week 2024 Report',
		dateDisplay: '28 September 2024',
		isoDate: '2024-09-28',
		summary:
			'Field outcomes, vaccination outreach, and school and tea-estate engagement from Borengajuli Tea Estate and Udalguri District during World Rabies Day and Week 2024.',
		thumbnailUrl: '/docs/report/WorldRabiesDayReport_page-0001.jpg',
		thumbnailAlt: 'First page cover of the World Rabies Day / Week 2024 campaign report',
		pdfUrl: '/docs/report/WorldRabiesDayReport.pdf',
		ctaLabel: 'Download campaign report PDF'
	}
];

export const PRESS_FEATURES: readonly PressFeature[] = [
	{
		id: 'press-01',
		publication: 'The Hindu',
		title: "Rabies: The cruel and expensive disease of India's most impoverished",
		authors: 'Divya Gandhi & Afshan Yasmeen',
		dateDisplay: '26 December 2025',
		isoDate: '2025-12-26',
		summary:
			'Investigative national feature examining the economic and human toll of dog-mediated rabies across low-income communities in India, citing Dr. Harish Kumar Tiwari of CRE India and IIT Guwahati.',
		pdfUrl:
			'/docs/doc/Rabies_ The cruel and expensive disease of India’s most impoverished - The Hindu.pdf',
		ctaLabel: 'Open The Hindu feature PDF'
	}
];

export const ECHOES_STORIES: readonly EchoesStory[] = [
	{
		id: 'echo-01',
		author: 'Riya Rajendra Shigwan',
		title: 'Just a Little Care and Trust',
		location: 'Field Reflection',
		excerpt:
			"A loyal heart that beats under the fur. Pelting stones on me, doesn't make your heart stir? Just a corner needed in this crowded world, a place to rest with my tail softly curled. Adopt us, feed us, love us, but don't abandon us. That's all we ask, it isn't much — just a little care and trust.",
		imageUrl: '/media/Echoes/Riya Rajendra Shigwan.png',
		imageAlt: 'Illustrated field reflection artwork by Riya Rajendra Shigwan on compassionate care for free-roaming dogs'
	},
	{
		id: 'echo-02',
		author: 'Ganesh Daimary',
		title: 'Bound by Trust in Timeless Rhythm',
		location: 'Assam',
		excerpt:
			'On a quiet road where clouds peep when trees whisper, man and cattle walk side by side — no rush, no quarrel. Tethered by ropes, bound by trust in timeless rhythm. Feet and hooves write their marks together, an unspoken harmony — just presence, just care, just belonging.',
		imageUrl: '/media/Echoes/Ganesh.jpg',
		imageAlt: 'Rural Assam road photograph by Ganesh Daimary showing farmers walking alongside cattle'
	},
	{
		id: 'echo-03',
		author: 'Dr. Shanti Priya Kindo',
		title: 'Quiet Village Coexistence',
		location: 'Assam',
		excerpt:
			'A quiet village lane where nature thrives, animals roam freely, and human life blends harmoniously with the environment — a reminder that coexistence shapes a truly sustainable world.',
		imageUrl: '/media/Echoes/Santi.jpeg',
		imageAlt: 'Village lane photograph by Dr. Shanti Priya Kindo depicting calm coexistence between people, animals, and greenery'
	},
	{
		id: 'echo-04',
		author: 'Alakesh Bezbaruah',
		title: 'Souls Who Speak in Silence',
		location: 'Field Reflection',
		excerpt:
			"In a world full of chaos and noise, there exist some souls who speak in silence. A dog and a cat, different by nature, yet bound by peace. They sit together, no words needed — just presence, calm, quiet, enough.",
		imageUrl: '/media/Echoes/Alakesh.jpeg',
		imageAlt: 'Photograph by Alakesh Bezbaruah showing a free-roaming dog and a cat resting calmly side by side'
	},
	{
		id: 'echo-05',
		author: 'Barnali Chakraborty',
		title: 'Reading Body Language in Noonmati',
		location: 'Noonmati, Guwahati',
		excerpt:
			"In the busy Noonmati, Guwahati vegetable market, a free-roaming dog moves hesitantly between stalls and foot traffic with his tail low and ears alert. Free-roaming dogs aren't just background creatures — they are sentient, social, and part of our shared ecosystem. Understanding their body language isn't sympathy; it's survival. For them, and sometimes, for us too.",
		imageUrl: '/media/Echoes/1.jpeg',
		imageAlt: 'Photograph by Barnali Chakraborty of a free-roaming dog navigating a busy vegetable market in Noonmati, Guwahati'
	},
	{
		id: 'echo-06',
		author: 'Barnali Chakraborty',
		title: 'Love Them, and Design for Them',
		location: 'Assam',
		excerpt:
			"Canteens often feed free-roaming dogs out of kindness, but unstructured feeding creates a behavioural loop around bins and plates that can lead to frustration and bites. A simple step: separate food waste from plates so dogs can access leftovers safely without relying on unpredictable hands. Love them. But also, design for them!",
		imageUrl: '/media/Echoes/3.png',
		imageAlt: 'Photograph by Barnali Chakraborty showing a free-roaming dog near a canteen waste area highlighting safer feeding zone design'
	},
	{
		id: 'echo-07',
		author: 'Barnali Chakraborty',
		title: 'One Water, Many Lives',
		location: 'Sonbeel, Assam',
		excerpt:
			'When ducks, humans, and aquatic flora share the same space, health becomes a shared responsibility. #onewater,manylives — Sonbeel, Assam.',
		imageUrl: '/media/Echoes/2.jpeg',
		imageAlt: 'Wetland photograph by Barnali Chakraborty from Sonbeel, Assam showing ducks, people, and aquatic plants sharing the water'
	}
];

export const IEC_LANGUAGES: readonly IecLanguage[] = ['English', 'Assamese', 'Bodo'];

export const IEC_ASSETS: readonly IecAsset[] = [
	// Flyers (2)
	{
		id: 'iec-flyer-en-01',
		language: 'English',
		format: 'flyer',
		title: 'Rabies Prevention & One Health Flyer (English)',
		theme: 'One Health',
		fileUrl: '/media/IEC/Flyers/flyer Eng.jpg',
		alt: 'CRE India printable rabies prevention and One Health awareness flyer in English'
	},
	{
		id: 'iec-flyer-as-01',
		language: 'Assamese',
		format: 'flyer',
		title: 'Rabies Prevention & One Health Flyer (Assamese)',
		theme: 'One Health',
		fileUrl: '/media/IEC/Flyers/flyer---Assa.jpg',
		alt: 'CRE India printable rabies prevention and One Health awareness flyer in Assamese'
	},

	// English Posters (21)
	{
		id: 'iec-en-01',
		language: 'English',
		format: 'poster',
		title: 'Ancestors',
		theme: 'Humane Coexistence',
		fileUrl: '/media/IEC/Posters/English/Ancestors.jpg',
		alt: 'CRE India English poster titled Ancestors promoting respect for indigenous free-roaming dogs'
	},
	{
		id: 'iec-en-02',
		language: 'English',
		format: 'poster',
		title: 'Compassion',
		theme: 'Humane Coexistence',
		fileUrl: '/media/IEC/Posters/English/Compassion.jpg',
		alt: 'CRE India English poster on compassion toward free-roaming dogs'
	},
	{
		id: 'iec-en-03',
		language: 'English',
		format: 'poster',
		title: 'Desi Dog',
		theme: 'Local Adoption',
		fileUrl: '/media/IEC/Posters/English/Desi dog.jpg',
		alt: 'CRE India English poster celebrating native Indian desi dogs'
	},
	{
		id: 'iec-en-04',
		language: 'English',
		format: 'poster',
		title: 'Did You Know?',
		theme: 'Myths & Facts',
		fileUrl: '/media/IEC/Posters/English/Did you know_.jpg',
		alt: 'CRE India English Did You Know poster sharing key facts about rabies prevention'
	},
	{
		id: 'iec-en-05',
		language: 'English',
		format: 'poster',
		title: 'Handwashing After a Bite',
		theme: 'Bite Prevention',
		fileUrl: '/media/IEC/Posters/English/Handwashing.png',
		alt: 'CRE India English poster demonstrating immediate wound washing with soap and water after a dog bite'
	},
	{
		id: 'iec-en-06',
		language: 'English',
		format: 'poster',
		title: 'Home',
		theme: 'Local Adoption',
		fileUrl: '/media/IEC/Posters/English/Home.jpg',
		alt: 'CRE India English poster titled Home encouraging safe shelter and local adoption'
	},
	{
		id: 'iec-en-07',
		language: 'English',
		format: 'poster',
		title: "Let's Fight Rabies",
		theme: 'One Health',
		fileUrl: '/media/IEC/Posters/English/Lets fight rabies.jpg',
		alt: "CRE India English campaign poster titled Let's Fight Rabies"
	},
	{
		id: 'iec-en-08',
		language: 'English',
		format: 'poster',
		title: 'Local Adoption',
		theme: 'Local Adoption',
		fileUrl: '/media/IEC/Posters/English/Local adoption.jpg',
		alt: 'CRE India English poster advocating local adoption of Indian dogs'
	},
	{
		id: 'iec-en-09',
		language: 'English',
		format: 'poster',
		title: 'Myths & Facts 1',
		theme: 'Myths & Facts',
		fileUrl: '/media/IEC/Posters/English/Myths & facts 1.jpg',
		alt: 'CRE India English Myths and Facts Part 1 poster on rabies transmission and care'
	},
	{
		id: 'iec-en-10',
		language: 'English',
		format: 'poster',
		title: 'Myths & Facts 2',
		theme: 'Myths & Facts',
		fileUrl: '/media/IEC/Posters/English/Myths & facts 2.jpg',
		alt: 'CRE India English Myths and Facts Part 2 poster addressing misconceptions about rabies'
	},
	{
		id: 'iec-en-11',
		language: 'English',
		format: 'poster',
		title: 'Myths & Facts 3',
		theme: 'Myths & Facts',
		fileUrl: '/media/IEC/Posters/English/Myths & facts 3.jpg',
		alt: 'CRE India English Myths and Facts Part 3 poster on evidence-based rabies prevention'
	},
	{
		id: 'iec-en-12',
		language: 'English',
		format: 'poster',
		title: 'Rabies Is Preventable',
		theme: 'Vaccination',
		fileUrl: '/media/IEC/Posters/English/Rabies is preventable.jpg',
		alt: 'CRE India English poster explaining that rabies is preventable through vaccination and prompt care'
	},
	{
		id: 'iec-en-13',
		language: 'English',
		format: 'poster',
		title: 'Responsible Behaviour',
		theme: 'Bite Prevention',
		fileUrl: '/media/IEC/Posters/English/Responsible behaviour.jpg',
		alt: 'CRE India English poster on responsible behaviour around free-roaming dogs'
	},
	{
		id: 'iec-en-14',
		language: 'English',
		format: 'poster',
		title: 'Scared',
		theme: 'Humane Coexistence',
		fileUrl: '/media/IEC/Posters/English/Scared.jpg',
		alt: 'CRE India English poster titled Scared highlighting fear and body language in dogs'
	},
	{
		id: 'iec-en-15',
		language: 'English',
		format: 'poster',
		title: 'Seeking a Home',
		theme: 'Local Adoption',
		fileUrl: '/media/IEC/Posters/English/Seeking for home.jpg',
		alt: 'CRE India English poster encouraging communities to welcome indigenous dogs into loving homes'
	},
	{
		id: 'iec-en-16',
		language: 'English',
		format: 'poster',
		title: 'Shelter',
		theme: 'Humane Coexistence',
		fileUrl: '/media/IEC/Posters/English/Shelter.jpg',
		alt: 'CRE India English poster on humane shelter and shared community space for dogs'
	},
	{
		id: 'iec-en-17',
		language: 'English',
		format: 'poster',
		title: 'Transmission of Rabies',
		theme: 'Bite Prevention',
		fileUrl: '/media/IEC/Posters/English/Transmission of rabies.jpg',
		alt: 'CRE India English poster illustrating how rabies is transmitted and prevented'
	},
	{
		id: 'iec-en-18',
		language: 'English',
		format: 'poster',
		title: 'Transmission of Virus',
		theme: 'Bite Prevention',
		fileUrl: '/media/IEC/Posters/English/Transmission of virus.jpg',
		alt: 'CRE India English educational poster on pathways of rabies virus transmission'
	},
	{
		id: 'iec-en-19',
		language: 'English',
		format: 'poster',
		title: 'Vaccination',
		theme: 'Vaccination',
		fileUrl: '/media/IEC/Posters/English/Vaccination.jpg',
		alt: 'CRE India English poster promoting timely anti-rabies vaccination for dogs'
	},
	{
		id: 'iec-en-20',
		language: 'English',
		format: 'poster',
		title: 'Victims',
		theme: 'Bite Prevention',
		fileUrl: '/media/IEC/Posters/English/Victims.jpg',
		alt: 'CRE India English awareness poster focused on protecting children and dog-bite victims'
	},
	{
		id: 'iec-en-21',
		language: 'English',
		format: 'poster',
		title: 'What Is Rabies?',
		theme: 'One Health',
		fileUrl: '/media/IEC/Posters/English/What is rabies.jpg',
		alt: 'CRE India English introductory poster explaining what rabies is and how to stop it'
	},

	// Assamese Posters (21)
	{
		id: 'iec-as-01',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 01',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/1.png',
		alt: 'CRE India Assamese One Health and rabies awareness poster 01'
	},
	{
		id: 'iec-as-02',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 02',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/2.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 02'
	},
	{
		id: 'iec-as-03',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 03',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/3.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 03'
	},
	{
		id: 'iec-as-04',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 04',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/4.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 04'
	},
	{
		id: 'iec-as-05',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 05',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/5.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 05'
	},
	{
		id: 'iec-as-06',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 06',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/6.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 06'
	},
	{
		id: 'iec-as-07',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 07',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/7.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 07'
	},
	{
		id: 'iec-as-08',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 08',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/8.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 08'
	},
	{
		id: 'iec-as-09',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 09',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/9.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 09'
	},
	{
		id: 'iec-as-10',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 10',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/10.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 10'
	},
	{
		id: 'iec-as-11',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 11',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/11.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 11'
	},
	{
		id: 'iec-as-12',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 12',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/12.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 12'
	},
	{
		id: 'iec-as-13',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 13',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/13.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 13'
	},
	{
		id: 'iec-as-14',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 14',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/14.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 14'
	},
	{
		id: 'iec-as-15',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 15',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/15.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 15'
	},
	{
		id: 'iec-as-16',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 16',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/16.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 16'
	},
	{
		id: 'iec-as-17',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 17',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/17.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 17'
	},
	{
		id: 'iec-as-18',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 18',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/18.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 18'
	},
	{
		id: 'iec-as-19',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 19',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/19.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 19'
	},
	{
		id: 'iec-as-20',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 20',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/20.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 20'
	},
	{
		id: 'iec-as-21',
		language: 'Assamese',
		format: 'poster',
		title: 'Assamese Awareness Poster 21',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Assamese/21.jpg',
		alt: 'CRE India Assamese One Health and rabies awareness poster 21'
	},

	// Bodo Posters (19 — numbered 1–4 and 6–20; poster #5 does not exist on disk)
	{
		id: 'iec-brx-01',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 01',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/1-F (1).jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 01'
	},
	{
		id: 'iec-brx-02',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 02',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/2-F (1).jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 02'
	},
	{
		id: 'iec-brx-03',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 03',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/3-F (1).jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 03'
	},
	{
		id: 'iec-brx-04',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 04',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/4-F (1).jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 04'
	},
	{
		id: 'iec-brx-06',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 06',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/6-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 06'
	},
	{
		id: 'iec-brx-07',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 07',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/7-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 07'
	},
	{
		id: 'iec-brx-08',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 08',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/8-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 08'
	},
	{
		id: 'iec-brx-09',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 09',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/9-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 09'
	},
	{
		id: 'iec-brx-10',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 10',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/10-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 10'
	},
	{
		id: 'iec-brx-11',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 11',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/11-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 11'
	},
	{
		id: 'iec-brx-12',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 12',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/12-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 12'
	},
	{
		id: 'iec-brx-13',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 13',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/13-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 13'
	},
	{
		id: 'iec-brx-14',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 14',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/14-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 14'
	},
	{
		id: 'iec-brx-15',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 15',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/15-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 15'
	},
	{
		id: 'iec-brx-16',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 16',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/16-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 16'
	},
	{
		id: 'iec-brx-17',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 17',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/17-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 17'
	},
	{
		id: 'iec-brx-18',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 18',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/18-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 18'
	},
	{
		id: 'iec-brx-19',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 19',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/19-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 19'
	},
	{
		id: 'iec-brx-20',
		language: 'Bodo',
		format: 'poster',
		title: 'Bodo Awareness Poster 20',
		theme: 'Community Outreach',
		fileUrl: '/media/IEC/Posters/Bodo/20-F (1)_page-0001.jpg',
		alt: 'CRE India Bodo One Health and rabies awareness poster 20'
	}
];

export const IEC_REQUEST_NOTE =
	'Downloadable IEC posters and flyers are currently available in English, Assamese, and Bodo (63 assets). CRE India regional One Health messaging spans 8 languages (English, Assamese, Bodo, Bengali, Marathi, Tamil, Telugu, and Sanskrit). Write to info@CREIndia.org to request custom language adaptations for your district or school.';

export const OUTREACH_LANGUAGE_NOTES: OutreachLanguageNotes = {
	downloadableLanguages: IEC_LANGUAGES,
	downloadableAssetCount: IEC_ASSETS.length,
	taglineLanguages: ['English', 'Telugu', 'Tamil', 'Sanskrit', 'Marathi', 'Assamese', 'Bengali'],
	allOutreachLanguages: [
		'English',
		'Assamese',
		'Bodo',
		'Bengali',
		'Marathi',
		'Tamil',
		'Telugu',
		'Sanskrit'
	],
	totalOutreachLanguageCount: 8,
	requestEmail: 'info@CREIndia.org',
	requestNote: IEC_REQUEST_NOTE
};
