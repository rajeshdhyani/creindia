export type ProgrammeIconKey =
	| 'rabies'
	| 'one-health'
	| 'surveillance'
	| 'capacity'
	| 'amr'
	| 'community';

export type ProgrammeThemeColor = 'navy' | 'green' | 'teal' | 'header-blue';

export interface Programme {
	readonly slug: string;
	readonly number: string;
	readonly title: string;
	readonly shortTitle: string;
	readonly iconKey: ProgrammeIconKey;
	readonly summary: string;
	readonly activities: readonly string[];
	readonly imageUrl: string;
	readonly imageAlt: string;
	readonly ctaLabel: string;
	readonly relatedSiteSlugs: readonly string[];
	readonly relatedPublicationIds: readonly string[];
	readonly themeColor: ProgrammeThemeColor;
}

export const PROGRAMMES: readonly Programme[] = [
	{
		slug: 'dog-mediated-rabies',
		number: '01',
		title: 'Dog-Mediated Rabies Elimination',
		shortTitle: 'Rabies Elimination',
		iconKey: 'rabies',
		summary:
			'Protecting families and free-roaming dogs through ecological research, GPS-tracked mass dog vaccination, integrated bite surveillance, and timely post-exposure care.',
		activities: [
			'Study free-roaming dog ecology, including population density, home ranges, habitat use, and local behaviour',
			'Deliver mass dog vaccination drives with QR-linked records and antibody titre monitoring',
			'Integrate human and livestock bite surveillance with district health and veterinary teams',
			'Strengthen timely Post-Exposure Prophylaxis (PEP) and wound-management access at primary health centres',
			'Promote responsible dog guardianship and local adoption rooted in humane coexistence'
		],
		imageUrl: '/media/Our work/Dog-mediated Rabies.png',
		imageAlt:
			'Illustrated One Health diagram representing dog-mediated rabies prevention linking vaccination, bite care, and community health',
		ctaLabel: 'Explore rabies programme',
		relatedSiteSlugs: ['udalguri', 'kamrup-metro', 'panchkula', 'baramati', 'meghalaya'],
		relatedPublicationIds: [],
		themeColor: 'navy'
	},
	{
		slug: 'one-health-systems',
		number: '02',
		title: 'One Health Systems & Zoonoses',
		shortTitle: 'One Health Systems',
		iconKey: 'one-health',
		summary:
			'Connecting the connected health of people, animals, and the environment so health, veterinary, forestry, and municipal departments act early and together against zoonotic threats.',
		activities: [
			'Build cross-sectoral coordination forums linking district health, veterinary, forestry, and civic authorities',
			'Address zoonotic and trans-boundary animal diseases affecting rural livelihoods and food security',
			'Support state and district One Health action plans grounded in local operational evidence',
			'Guide policy alignment across public-health, animal-welfare, and environmental agencies'
		],
		imageUrl: '/media/Our work/One Health Framework 2.png',
		imageAlt:
			'Framework diagram illustrating how human health, animal health, and environmental systems connect under One Health',
		ctaLabel: 'Explore One Health systems',
		relatedSiteSlugs: ['udalguri', 'meghalaya', 'baramati'],
		relatedPublicationIds: [],
		themeColor: 'teal'
	},
	{
		slug: 'epidemiology-surveillance',
		number: '03',
		title: 'Field Epidemiology & Digital Surveillance',
		shortTitle: 'Epidemiology & Data',
		iconKey: 'surveillance',
		summary:
			'Turning systematic field surveys, photographic sight-resight modelling, and QR/GPS mobile tools into reliable population estimates and disease-control evidence.',
		activities: [
			'Run multi-day photographic sight-resight surveys and Application SuperDuplicates (AS) population modelling',
			'Conduct quantitative risk assessments and household economic-burden surveys across developmental blocks',
			'Deploy GPS collar tracking and QR-coded dog registration for longitudinal field monitoring',
			'Evaluate coverage, turnaround, and effectiveness of state and national disease-control plans'
		],
		imageUrl: '/media/Our work/Epidemiology.png',
		imageAlt:
			'Visual graphic depicting field epidemiology, spatial GPS mapping, and digital surveillance workflows',
		ctaLabel: 'Explore surveillance methods',
		relatedSiteSlugs: ['udalguri', 'kamrup-metro', 'iit-guwahati', 'panchkula', 'baramati'],
		relatedPublicationIds: [],
		themeColor: 'header-blue'
	},
	{
		slug: 'capacity-building',
		number: '04',
		title: 'Workforce & Educator Capacity Building',
		shortTitle: 'Capacity Building',
		iconKey: 'capacity',
		summary:
			'Equipping field veterinarians, doctors, nurses, paramedics, researchers, and school teachers with practical diagnostic, surveillance, and prevention skills.',
		activities: [
			'Deliver hands-on rabies surveillance and field-investigation workshops for government veterinarians',
			'Train primary-healthcare doctors, nurses, and paramedics on wound washing and PEP protocols',
			'Co-design classroom prevention modules with school teachers through modified-Delphi workshops',
			'Mentor students and early-career researchers in qualitative methods, systematic reviews, and quantitative analysis'
		],
		imageUrl: '/media/Our work/Capacity building 1.png',
		imageAlt:
			'Graphic representing training workshops and practical capacity building for veterinary, health, and education teams',
		ctaLabel: 'Explore training programmes',
		relatedSiteSlugs: ['udalguri', 'kamrup-metro', 'baramati', 'iit-guwahati'],
		relatedPublicationIds: [],
		themeColor: 'green'
	},
	{
		slug: 'antimicrobial-resistance',
		number: '05',
		title: 'Antimicrobial Resistance (AMR)',
		shortTitle: 'AMR Research',
		iconKey: 'amr',
		summary:
			'Studying the social, veterinary, agricultural, and environmental drivers of antimicrobial use while strengthening laboratory-guided stewardship across sectors.',
		activities: [
			'Support intersectoral surveillance linking human clinics, veterinary care, and environmental monitoring',
			'Promote laboratory-guided antimicrobial stewardship in partnership with veterinary and medical colleges',
			'Investigate socio-cultural, dietary, farming, and climate drivers shaping antimicrobial usage patterns',
			'Share practical evidence briefs with students, clinicians, and livestock stakeholders'
		],
		imageUrl: '/media/Our work/AMR.png',
		imageAlt:
			'Illustration highlighting antimicrobial stewardship across human health, animal care, and shared environments',
		ctaLabel: 'Explore AMR research',
		relatedSiteSlugs: ['iit-guwahati', 'udalguri'],
		relatedPublicationIds: [],
		themeColor: 'teal'
	},
	{
		slug: 'community-education-iec',
		number: '06',
		title: 'Community Education & Multilingual IEC',
		shortTitle: 'Community & IEC',
		iconKey: 'community',
		summary:
			'Co-creating culturally rooted school assemblies, tea-estate dialogues, traditional-healer consultations, and illustrated posters in Assamese, Bodo, and English.',
		activities: [
			'Conduct interactive school sessions on safe behaviour around free-roaming dogs and bite prevention',
			'Host community dialogues across tea estates, villages, and urban neighbourhoods with local leaders',
			'Engage traditional healers on timely referral for medical wound care and vaccination',
			'Publish open-access posters and flyers on 15-minute soap-and-water wound washing, PEP, and compassionate coexistence'
		],
		imageUrl: '/media/IEC/Posters/English/Compassion.jpg',
		imageAlt:
			'CRE India English IEC poster promoting compassionate coexistence with free-roaming dogs and rabies prevention',
		ctaLabel: 'Explore community education',
		relatedSiteSlugs: ['udalguri', 'kamrup-metro', 'panchkula', 'baramati'],
		relatedPublicationIds: [],
		themeColor: 'green'
	}
] as const;
