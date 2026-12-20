export type TeamGroup =
	| 'leadership'
	| 'advisory'
	| 'core-research'
	| 'core-field'
	| 'digital-editorial'
	| 'alumni';

export interface TeamGroupMeta {
	readonly id: TeamGroup;
	readonly label: string;
	readonly description: string;
}

export interface TeamMember {
	readonly slug: string;
	readonly name: string;
	readonly initials: string;
	readonly group: TeamGroup;
	readonly role: string;
	readonly specialty: string;
	readonly bio: string;
	readonly highlights: readonly string[];
	readonly photoUrl: string | null;
	readonly photoAlt?: string;
	readonly email?: string;
	readonly linkedinUrl?: string;
	readonly twitterUrl?: string;
	readonly isCurrent: boolean;
}

export const TEAM_GROUPS: readonly TeamGroupMeta[] = [
	{
		id: 'leadership',
		label: 'Leadership',
		description: 'Founder and executive direction guiding CRE India’s One Health mission.'
	},
	{
		id: 'advisory',
		label: 'Advisory Board',
		description: 'International One Health and veterinary public-health mentorship.'
	},
	{
		id: 'core-research',
		label: 'Core Research & Technical Team',
		description:
			'Epidemiologists, health economists, and veterinary scientists leading evidence synthesis and research design.'
	},
	{
		id: 'core-field',
		label: 'Core Field & Veterinary Team',
		description:
			'Frontline veterinarians, field coordinators, and interns running vaccination, enumeration, and outreach in Assam.'
	},
	{
		id: 'digital-editorial',
		label: 'Digital & Editorial',
		description:
			'Engineers and editors supporting CRE India’s data platforms, website, and quarterly publications.'
	},
	{
		id: 'alumni',
		label: 'Project Alumni',
		description:
			'Researchers, veterinarians, and fellows whose field and analytical contributions shaped earlier project phases.'
	}
];

export const TEAM_MEMBERS: readonly TeamMember[] = [
	{
		slug: 'harish-kumar-tiwari',
		name: 'Dr. Harish Kumar Tiwari',
		initials: 'HT',
		group: 'leadership',
		role: 'Founder & Director',
		specialty: 'Veterinary Epidemiologist & One Health Specialist',
		bio: 'Veterinary epidemiologist and One Health specialist who served 16 years in the Indian Army Remount Veterinary Corps, retiring as Lieutenant Colonel. Leads JH CREIndia Foundation’s research, district vaccination programmes, and policy collaborations as a DBT Wellcome Trust India Alliance Intermediate Fellow at IIT Guwahati.',
		highlights: [
			'PhD, Murdoch University, Australia (International Postgraduate Research Fellowship)',
			'MVSc, PAU Ludhiana (ICAR JRF); BVSc, Assam Agricultural University',
			'Former Research Fellow with APCOVE (University of Sydney); consultant to Ausvet, FAO, WOAH, and CHAI'
		],
		photoUrl: '/media/people/Director/Harish.webp',
		photoAlt: 'Portrait of Dr. Harish Kumar Tiwari, Founder and Director of CRE India',
		email: 'harish@CREIndia.org',
		isCurrent: true
	},
	{
		slug: 'jully-gogoi-tiwari',
		name: 'Dr. Jully Gogoi Tiwari',
		initials: 'JT',
		group: 'advisory',
		role: 'Advisor',
		specialty: 'Senior Lecturer in One Health',
		bio: 'Senior Lecturer in One Health at the School of Veterinary Medicine, Murdoch University, Australia, bringing more than 20 years of experience across academia, policy, and animal-health preparedness. Advises CRE India on research rigor, veterinary public health, and international One Health partnerships.',
		highlights: [
			'Former Senior Policy Officer for Emergency Animal Disease Preparedness, DPIRD Western Australia',
			'Former Research Fellow at Curtin Medical School and Assistant Professor at Central Agricultural University, Mizoram',
			'Author of 51 international research papers including work on mastitis biosensor diagnostics'
		],
		photoUrl: '/media/people/Advisor/Dr. Jully Gogoi Tiwari1.jpg',
		photoAlt: 'Portrait of Dr. Jully Gogoi Tiwari, Advisory Board member at CRE India',
		email: 'Jully.GogoiTiwari@murdoch.edu.au',
		isCurrent: true
	},
	{
		slug: 'parimala-mohanty',
		name: 'Dr. Parimala Mohanty',
		initials: 'PM',
		group: 'core-research',
		role: 'Senior Consultant',
		specialty: 'Public Health Specialist & Epidemiologist',
		bio: 'Community-medicine specialist and epidemiologist modelling One Health rabies economics and leading systematic evidence synthesis at CRE India. Brings extensive experience across academic medical research, WHO SEARO advisory work, and multidisciplinary project management.',
		highlights: [
			'PhD in Community Medicine; Swiss Government Excellence Postdoctoral Scholar, University of Bern',
			'Former Senior Research Officer at AIIMS Bhubaneswar and Project Manager at JBMSHST, IIT Guwahati',
			'Consultant for ICAM and WHO SEARO; 20+ peer-reviewed publications (210+ citations, H-index 8); proficient in R, STATA, and SPSS'
		],
		photoUrl: '/media/people/Team/Dr Parimala Mohanty.jpg',
		photoAlt: 'Portrait of Dr. Parimala Mohanty, Senior Consultant at CRE India',
		email: 'parimala@CREIndia.org',
		linkedinUrl: 'https://www.linkedin.com/in/parimala-mohanty-6b7b66151/',
		isCurrent: true
	},
	{
		slug: 'laura-da-silva',
		name: 'Laura Cunha Silva (Laura da Silva)',
		initials: 'LS',
		group: 'core-research',
		role: 'Senior Consultant',
		specialty: 'Veterinary Public Health & Epidemiology',
		bio: 'Veterinary public-health researcher, ECVPH resident, and doctoral scholar at the Veterinary Public Health Institute, University of Bern. Advises CRE India on free-roaming dog ecology, sensor-enabled behavioural monitoring, and integrated One Health surveillance.',
		highlights: [
			'Master’s in Veterinary Medicine, University of Lisbon',
			'Veterinary Medicine Assistant and doctoral scholar at the University of Bern',
			'Researches free-roaming dog ecology, geolocated contact sensors, AI in animal welfare and biosafety, and antimicrobial resistance'
		],
		photoUrl: '/media/people/Team/Laura da Silva,.png',
		photoAlt: 'Portrait of Laura Cunha Silva, Senior Consultant at CRE India',
		isCurrent: true
	},
	{
		slug: 'juana-hatwik',
		name: 'Dr. Juana Hatwik',
		initials: 'JH',
		group: 'core-research',
		role: 'Consultant',
		specialty: 'Associate Project Scientist',
		bio: 'Public-health researcher with doctoral training at IIT Guwahati focused on translating infectious-disease science into practical community rabies awareness and prevention programmes across Northeast India.',
		highlights: [
			'PhD, Indian Institute of Technology Guwahati',
			'Health sciences graduate, Savitribai Phule Pune University',
			'Bridges infectious-disease research with accessible community health education'
		],
		photoUrl: '/media/people/Team/Juana_new.png',
		photoAlt: 'Portrait of Dr. Juana Hatwik, Associate Project Scientist at CRE India',
		email: 'h.juana@iitg.ac.in',
		isCurrent: true
	},
	{
		slug: 'monika-koul',
		name: 'Dr. Monika Koul',
		initials: 'MK',
		group: 'core-research',
		role: 'Consultant',
		specialty: 'Veterinary Biotechnologist',
		bio: 'Veterinary biotechnologist specialising in molecular virology, immunology, and serodiagnostics. Supports CRE India’s diagnostic research, laboratory capacity insights, and One Health investigations into host–pathogen interactions.',
		highlights: [
			'MVSc in Veterinary Biotechnology',
			'Expertise in molecular virology, immunology, serodiagnostics, and cell culture',
			'Research experience across academic and international veterinary-science environments'
		],
		photoUrl: '/media/people/Team/Dr. Monika Koul.png',
		photoAlt: 'Portrait of Dr. Monika Koul, Veterinary Biotechnologist at CRE India',
		isCurrent: true
	},
	{
		slug: 'chalasani-satwik',
		name: 'Chalasani Satwik',
		initials: 'CS',
		group: 'core-research',
		role: 'Consultant',
		specialty: 'Public Health & Health Economics Researcher',
		bio: 'Public-health and health-economics researcher contributing to epidemiology, biostatistics, economic-burden field surveys, and community health education across Udalguri District and IIT Guwahati.',
		highlights: [
			'MPH candidate, Indian Institute of Public Health, Delhi',
			'Supports community and household economic-burden surveys for dog-bite injuries in Assam',
			'Contributes to biostatistical analysis and participatory health-education activities'
		],
		photoUrl: '/media/people/Team/Chalasani Satwik.jpg',
		photoAlt: 'Portrait of Chalasani Satwik, Public Health and Health Economics Researcher at CRE India',
		isCurrent: true
	},
	{
		slug: 'ishani-gogoi',
		name: 'Dr. Ishani Gogoi',
		initials: 'IG',
		group: 'core-field',
		role: 'Field Veterinarian & Veterinary Consultant',
		specialty: 'Mass Vaccination & Zoonotic Surveillance',
		bio: 'Field veterinarian leading mass anti-rabies vaccination drives and zoonotic-disease surveillance across Udalguri District, Assam under CRE India’s district One Health framework.',
		highlights: [
			'BVSc & AH, Assam Agricultural University, Khanapara',
			'Directs frontline anti-rabies vaccination camps for free-roaming and community-owned dogs',
			'Coordinates field veterinary monitoring and district surveillance reporting'
		],
		photoUrl: '/media/people/Team/Ishani Gogoi.jpeg',
		photoAlt: 'Portrait of Dr. Ishani Gogoi, Field Veterinarian at CRE India',
		isCurrent: true
	},
	{
		slug: 'ganesh-daimary',
		name: 'Ganesh Daimary',
		initials: 'GD',
		group: 'core-field',
		role: 'Project Assistant & Consultant',
		specialty: 'Udalguri Field Operations & School Outreach',
		bio: 'Field operations coordinator based in Udalguri District, Assam, connecting science education with grassroots rabies control through school sessions, free-roaming dog enumeration, and GPS field tracking.',
		highlights: [
			'B.Sc. in Zoology; former science education instructor at Agastya International Foundation',
			'Leads community outreach and school-based bite-prevention awareness across Udalguri',
			'Coordinates free-roaming dog enumeration and GPS tracking field data collection'
		],
		photoUrl: '/media/people/Team/Ganesh.jpeg',
		photoAlt: 'Portrait of Ganesh Daimary, Project Assistant and Consultant at CRE India',
		isCurrent: true
	},
	{
		slug: 'darshana-padmapati',
		name: 'Darshana Padmapati',
		initials: 'DP',
		group: 'core-field',
		role: 'One Health Intern',
		specialty: 'Community Surveys & Outreach',
		bio: 'Botany scholar supporting community-survey data collection, analytical reporting, and zoonotic-disease prevention outreach across CRE India’s field sites in Assam.',
		highlights: [
			'Undergraduate Botany scholar, Jagannath Barooah University, Jorhat',
			'Prior conservation research experience at Titabor Orchid Conservation Centre and Assam Kaziranga University',
			'Supports field survey logistics, data organisation, and public-health outreach'
		],
		photoUrl: '/media/people/Team/Darshana Padmapati.jpeg',
		photoAlt: 'Portrait of Darshana Padmapati, One Health Intern at CRE India',
		isCurrent: true
	},
	// {
	// 	slug: 'alakesh-bezbaruah',
	// 	name: 'Alakesh Bezbaruah',
	// 	initials: 'AB',
	// 	group: 'digital-editorial',
	// 	role: 'IT Consultant',
	// 	specialty: 'Full-Stack & Cloud Architect',
	// 	bio: 'Software engineer and cloud architect with more than eight years building full-stack platforms and AWS infrastructure. Supports CRE India’s digital systems, field-data tools, and publication design alongside work with the Program Management Unit at JBMSHST, IIT Guwahati.',
	// 	highlights: [
	// 		'8+ years in full-stack software engineering, AWS cloud architecture, and digital platforms',
	// 		'Associated with the Program Management Unit (PMU) at JBMSHST, IIT Guwahati (Mehta Family Foundation)',
	// 		'Supports CRE India web engineering and quarterly newsletter publication design'
	// 	],
	// 	photoUrl: '/media/people/Team/Alakesh.jpg',
	// 	photoAlt: 'Portrait of Alakesh Bezbaruah, IT Consultant at CRE India',
	// 	email: 'alakesh@CREIndia.org',
	// 	linkedinUrl: 'https://www.linkedin.com/in/alakesh-bezbaruah/',
	// 	twitterUrl: 'https://x.com/AlakeshBez',
	// 	isCurrent: true
	// },
	{
		slug: 'hridi-dutta',
		name: 'Hridinayana (Hridi) Dutta',
		initials: 'HD',
		group: 'digital-editorial',
		role: 'Consultant',
		specialty: 'Full-Stack Developer & Newsletter Editor',
		bio: 'Full-stack web and mobile developer with more than eight years of experience designing, building, and deploying scalable software applications. Served as Editor for Views & Voices Issue 01, shaping CRE India’s inaugural Independence Day newsletter.',
		highlights: [
			'8+ years designing, developing, and deploying web and mobile applications',
			'Editor of Views & Voices Issue 01 (August 2025)',
			'Supports digital publishing workflows and web-platform engineering'
		],
		photoUrl: null,
		isCurrent: true
	},
	{
		slug: 'dilwar-hussain',
		name: 'Dr. Dilwar Hussain',
		initials: 'DH',
		group: 'alumni',
		role: 'Project Manager (Alumni)',
		specialty: 'Population & Public Health Researcher',
		bio: 'Population-health researcher who served as Project Manager at JBMSHST, IIT Guwahati for the DBT-supported rabies elimination project, bringing quantitative demographic and spatial-analysis expertise to field surveillance.',
		highlights: [
			'PhD, Centre for the Study of Regional Development, Jawaharlal Nehru University',
			'MPhil and MPS, International Institute for Population Sciences (IIPS), Mumbai',
			'Experienced in NFHS, LASI, and Census analytics using STATA, SPSS, ArcGIS, and GeoDa'
		],
		photoUrl: '/media/people/Team/Dilwar_photo.JPG',
		photoAlt: 'Portrait of Dr. Dilwar Hussain, Project Alumni of CRE India',
		isCurrent: false
	},
	{
		slug: 'shanti-priya-kindo',
		name: 'Dr. Shanti Priya Kindo',
		initials: 'SK',
		group: 'alumni',
		role: 'Consultant (Alumni)',
		specialty: 'Community & Public Health Specialist',
		bio: 'Community-health specialist with grassroots mobilization experience across multiple Indian states, contributing qualitative research on Assam’s tea-estate rabies health systems and community disease control.',
		highlights: [
			'Master of Public Health (MPH) graduate',
			'Co-author on qualitative tea-estate rabies research (BMJ Public Health 2026) and Assam field studies',
			'Prior work across COVID-19 vaccine uptake, Kala-azar programme continuity, and malaria diagnostics'
		],
		photoUrl: '/media/people/Team/Shanti Priya Kindo.jpg',
		photoAlt: 'Portrait of Dr. Shanti Priya Kindo, Project Alumni of CRE India',
		isCurrent: false
	},
	{
		slug: 'barnali-chakraborty',
		name: 'Barnali Chakraborty',
		initials: 'BC',
		group: 'alumni',
		role: 'Behavioral & Social Insights Specialist (Alumni)',
		specialty: 'Participatory One Health Research',
		bio: 'Multidisciplinary field researcher trained across psychology, law, and mathematics, working with forest-fringe and urban communities in Northeast India on indigenous knowledge systems and human–animal behaviour mapping.',
		highlights: [
			'Academic grounding across psychology, law, and mathematics',
			'Field experience with forest-fringe and urban communities in Northeast India',
			'Contributed indigenous knowledge perspectives and participatory One Health behaviour mapping'
		],
		photoUrl: '/media/people/Team/Barnali Chakraborty.jpeg',
		photoAlt: 'Portrait of Barnali Chakraborty, Project Alumni of CRE India',
		email: 'barnali@CREIndia.org',
		isCurrent: false
	},
	{
		slug: 'achyut-pathak',
		name: 'Dr. Achyut Pathak',
		initials: 'AP',
		group: 'alumni',
		role: 'Research Intern (Alumni)',
		specialty: 'Veterinary Field Surveys & Vaccination',
		bio: 'Veterinary professional who conducted free-roaming dog enumeration surveys and anti-rabies vaccination drives for semi-owned dogs in Udalguri town, strengthening district baseline data.',
		highlights: [
			'BVSc & AH, Lakhimpur College of Veterinary Science, Assam',
			'Clinical experience at TVCC and State Veterinary Dispensary, Tamulpur',
			'Led Udalguri town free-roaming dog enumeration and semi-owned dog vaccination fieldwork'
		],
		photoUrl: '/media/people/Team/Achyut Pathak.png',
		photoAlt: 'Portrait of Dr. Achyut Pathak, Project Alumni of CRE India',
		email: 'achyut@CREIndia.org',
		isCurrent: false
	},
	{
		slug: 'dipankar-gogoi',
		name: 'Dipankar Gogoi',
		initials: 'DG',
		group: 'alumni',
		role: 'Consultant & Operations Assistant (Alumni)',
		specialty: 'Field Logistics & Team Coordination',
		bio: 'Operations and project assistant at IIT Guwahati supporting well-coordinated field logistics, team scheduling, and responsible dog-ownership advocacy across CRE India’s Assam campaigns.',
		highlights: [
			'Operations and multi-tasking project support at IIT Guwahati',
			'Maintained smooth field logistics and district team coordination',
			'Advocated responsible dog ownership during community outreach drives'
		],
		photoUrl: '/media/people/Team/Dipankar.png',
		photoAlt: 'Portrait of Dipankar Gogoi, Project Alumni of CRE India',
		email: 'dipankar1990@rnd.iitg.ac.in',
		isCurrent: false
	},
	{
		slug: 'geetika-kujur',
		name: 'Dr. Geetika Kujur',
		initials: 'GK',
		group: 'alumni',
		role: 'Consultant (Alumni)',
		specialty: 'Public Health & Disease Surveillance',
		bio: 'Public-health professional bringing prior malaria-elimination surveillance and primary-care capacity-building experience to Udalguri rabies field data management and programme implementation.',
		highlights: [
			'Master of Public Health (MPH) graduate',
			'Former Vector Borne Disease Specialist in malaria-elimination surveillance',
			'Supported primary-care mental-health capacity building and Udalguri field data management'
		],
		photoUrl: '/media/people/Team/geetika.jpg',
		photoAlt: 'Portrait of Dr. Geetika Kujur, Project Alumni of CRE India',
		isCurrent: false
	},
	{
		slug: 'aishwarya-shetty',
		name: 'Dr. Aishwarya Shetty',
		initials: 'AS',
		group: 'alumni',
		role: 'Consultant (Alumni)',
		specialty: 'Public Health & Community Education',
		bio: 'Public-health professional who completed a two-month field research internship in Udalguri District, Assam, connecting tribal-health and teacher-training experience with rural rabies-prevention fieldwork.',
		highlights: [
			'BNYS and MPH scholar, Yenepoya School of Allied Health Sciences / Edward & Cynthia Institute of Public Health, Mangalore',
			'Conducted tribal-health outreach in coastal Karnataka and Arogya World teacher trainings',
			'Completed a two-month One Health field research internship in Udalguri, Assam'
		],
		photoUrl: '/media/people/Team/Dr Aishwarya Shetty .jpeg',
		photoAlt: 'Portrait of Dr. Aishwarya Shetty, Project Alumni of CRE India',
		isCurrent: false
	},
	{
		slug: 'riya-rajendra-shigwan',
		name: 'Riya Rajendra Shigwan',
		initials: 'RS',
		group: 'alumni',
		role: 'Public Health Consultant (Alumni)',
		specialty: 'Qualitative Health-Systems Research',
		bio: 'Public-health researcher specialising in qualitative health-systems methods, project management, and community health promotion, including co-authorship on CRE India’s Assam tea-estate grounded theory study.',
		highlights: [
			'Co-author on BMJ Public Health (2026) qualitative study of tea-estate rabies health systems in Assam',
			'Focused on qualitative health-systems research and grounded theory analysis',
			'Experienced in public-health project coordination and community health promotion'
		],
		photoUrl: '/media/people/Team/Riya.png',
		photoAlt: 'Portrait of Riya Rajendra Shigwan, Project Alumni of CRE India',
		isCurrent: false
	}
];
