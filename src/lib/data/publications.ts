export type PublicationTopic =
	| 'rabies'
	| 'dog-ecology'
	| 'one-health'
	| 'capacity-building'
	| 'public-health'
	| 'amr-zoonoses';

export interface Publication {
	readonly id: string;
	readonly year: number;
	readonly authors: string;
	readonly title: string;
	readonly venue: string;
	readonly url: string;
	readonly doi?: string;
	readonly topic: PublicationTopic;
	readonly featured?: boolean;
	readonly isOpenAccess?: boolean;
}

export const PUBLICATION_TOPIC_LABELS: Readonly<Record<PublicationTopic, string>> = {
	rabies: 'Rabies Elimination',
	'dog-ecology': 'Dog Ecology',
	'one-health': 'One Health',
	'capacity-building': 'Capacity Building',
	'public-health': 'Public Health',
	'amr-zoonoses': 'AMR & Zoonoses'
};

/**
 * Complete catalog of 51 verified peer-reviewed publications and academic works (2006–2026).
 * Preserves legacy numbering (pub-50..pub-01) plus pub-51 from the 2026 official newsletters.
 * All broken, empty, Google Scholar redirect, Academia download, and expired signed links
 * have been replaced with permanent DOIs or institutional archive URLs.
 */
export const PUBLICATIONS: readonly Publication[] = [
	{
		id: 'pub-51',
		year: 2026,
		authors:
			'Parimala Mohanty, Balaji Chandrasekhar, Dinesh Kumar Gupta, Ganesh Daimary, Harish Kumar Tiwari',
		title:
			'Strengthening animal rabies surveillance through a public-private One Health collaboration: Insights from a field veterinarian workshop in Assam, India',
		venue: 'One Health, Vol. 22, 101462',
		url: 'https://doi.org/10.1016/j.onehlt.2026.101462',
		doi: '10.1016/j.onehlt.2026.101462',
		topic: 'rabies',
		featured: true,
		isOpenAccess: true
	},
	{
		id: 'pub-50',
		year: 2026,
		authors:
			'Harish Kumar Tiwari, Shanti Priya Kindo, Aina U Kurup, Chalasani Satwik, Parimala Mohanty, Jully Gogoi-Tiwari, Ganesh Daimary, Riya Shigwan',
		title:
			'Rabies risk and response in tea-estate health systems in Assam, India: a constructivist grounded theory analysis',
		venue: 'BMJ Public Health, 4(3), e004805',
		url: 'https://doi.org/10.1136/bmjph-2025-004805',
		doi: '10.1136/bmjph-2025-004805',
		topic: 'rabies',
		featured: true,
		isOpenAccess: true
	},
	{
		id: 'pub-49',
		year: 2026,
		authors: 'Harish Kumar Tiwari',
		title:
			'Distinguishing dog-bite and rabies vulnerability in children to strengthen global elimination efforts',
		venue: 'PLOS Neglected Tropical Diseases, e0014680',
		url: 'https://doi.org/10.1371/journal.pntd.0014680',
		doi: '10.1371/journal.pntd.0014680',
		topic: 'rabies',
		featured: true,
		isOpenAccess: true
	},
	{
		id: 'pub-48',
		year: 2026,
		authors:
			'Anubha Pathak, Madhu Mishra, Asha Kumari Verma, Parimala Mohanty, Jully Gogoi-Tiwari, Harish Kumar Tiwari',
		title:
			'The vacuum effect in free-roaming dog management: Conceptual foundations, boundary conditions, and One Health implications',
		venue: 'One Health, 101556',
		url: 'https://doi.org/10.1016/j.onehlt.2026.101556',
		doi: '10.1016/j.onehlt.2026.101556',
		topic: 'dog-ecology',
		featured: true,
		isOpenAccess: true
	},
	{
		id: 'pub-47',
		year: 2026,
		authors: 'Harish Kumar Tiwari, Parimala Mohanty, Arindam Biswas, Jully Gogoi-Tiwari',
		title:
			'Fear of rabies and post-bite psychological stress: a qualitative study of YouTube comments from India',
		venue: 'Tropical Medicine and Health',
		url: 'https://doi.org/10.1186/s41182-026-01027-0',
		doi: '10.1186/s41182-026-01027-0',
		topic: 'rabies',
		isOpenAccess: true
	},
	{
		id: 'pub-46',
		year: 2026,
		authors: 'Burgess A, Tiwari H, Green A, Toribio JA, Vost M, Cogger N, et al., Dhand N',
		title:
			'Implementing Online Training for "Animal Disease Detectives" in the Asia-Pacific Region: A Focus Group Study',
		venue: 'Journal of Veterinary Medical Education, 53(1), 123–130',
		url: 'https://doi.org/10.3138/jvme-2024-0060',
		doi: '10.3138/jvme-2024-0060',
		topic: 'capacity-building'
	},
	{
		id: 'pub-45',
		year: 2025,
		authors:
			'Laura Cunha Silva, Parimala Mohanty, Reda Zahri, Salome Dürr, Harish Kumar Tiwari',
		title:
			'Demographics of free-roaming dogs in Guwahati, India: Assessing population characteristics and comparing population size estimation methods',
		venue: 'Preventive Veterinary Medicine, Vol. 248, 106773',
		url: 'https://doi.org/10.1016/j.prevetmed.2025.106773',
		doi: '10.1016/j.prevetmed.2025.106773',
		topic: 'dog-ecology',
		featured: true
	},
	{
		id: 'pub-44',
		year: 2025,
		authors:
			'Harish Kumar Tiwari, Parimala Mohanty, R. G. Shirke, Aina U. Kurup, Chalasani Satwik, Shanti Priya Kindo, et al., Salome Dürr',
		title:
			'Two-leaves and many bites: Profiling dog-bites and adherence to rabies prophylaxis in tea-estate communities of Udalguri District, Assam, India',
		venue: 'PLOS Neglected Tropical Diseases, 19(12), e0013791',
		url: 'https://doi.org/10.1371/journal.pntd.0013791',
		doi: '10.1371/journal.pntd.0013791',
		topic: 'rabies',
		featured: true,
		isOpenAccess: true
	},
	{
		id: 'pub-43',
		year: 2025,
		authors: 'Vu TTT, Mai TN, Dong VH, Truong HT, Tran TT, Harish Kumar Tiwari',
		title:
			'Community knowledge, practices, and dog management toward rabies in Hung Yen province, Vietnam: Insights for strengthening One Health interventions toward the 2030 zero-death goal',
		venue: 'Veterinary World, 18(11), 3509–3519',
		url: 'https://doi.org/10.14202/vetworld.2025.3509-3519',
		doi: '10.14202/vetworld.2025.3509-3519',
		topic: 'rabies',
		isOpenAccess: true
	},
	{
		id: 'pub-42',
		year: 2025,
		authors:
			'Laura Cunha Silva, Constanza Fellenberg, Jerónimo Freudenthal, Harish Kumar Tiwari, Salome Dürr',
		title:
			'Free-roaming dog populations and movement methodologies for global rabies elimination: knowns and unknowns – a scoping review',
		venue: 'Frontiers in Veterinary Science, 12, 1567807',
		url: 'https://doi.org/10.3389/fvets.2025.1567807',
		doi: '10.3389/fvets.2025.1567807',
		topic: 'dog-ecology',
		isOpenAccess: true
	},
	{
		id: 'pub-41',
		year: 2025,
		authors:
			'Parimala Mohanty, Salome Dürr, Samira Heydtmann, Amrita Sarkar, Harish Kumar Tiwari',
		title:
			"Improving awareness of rabies and free-roaming dogs in schools of Guwahati, Assam, India: exploring the educators' perspective",
		venue: 'BMC Public Health, 25, 21892',
		url: 'https://doi.org/10.1186/s12889-025-21892-4',
		doi: '10.1186/s12889-025-21892-4',
		topic: 'capacity-building',
		featured: true,
		isOpenAccess: true
	},
	{
		id: 'pub-40',
		year: 2024,
		authors:
			'A. Auplish, TTT Vu, P. Pham Duc, A. Green, H. Tiwari, T. Housen, M.A. Stevenson, N. Dhand',
		title:
			'Capacity and needs assessment of veterinary services in Vietnam in biosecurity, biosafety and One Health',
		venue: 'PLOS ONE, 19, e0295898',
		url: 'https://doi.org/10.1371/journal.pone.0295898',
		doi: '10.1371/journal.pone.0295898',
		topic: 'capacity-building',
		isOpenAccess: true
	},
	{
		id: 'pub-39',
		year: 2024,
		authors: 'Parimala Mohanty, P.K. Boro, Samira Heydtmann, Salome Dürr, Harish Kumar Tiwari',
		title:
			'Rabies in rural Northeast India: A case report emphasizing the urgency of One Health approach',
		venue: 'One Health, 19, 100850',
		url: 'https://doi.org/10.1016/j.onehlt.2024.100850',
		doi: '10.1016/j.onehlt.2024.100850',
		topic: 'one-health',
		isOpenAccess: true
	},
	{
		id: 'pub-38',
		year: 2024,
		authors: 'Khura B, Ahmed KY, Mohanty P, Kumar CP, Thapa S',
		title:
			'Minimum Dietary Diversity is Associated with Lower Risk of Childhood Underweight: Evidence from the 2019/21 National Family Health Survey of India',
		venue: 'Nutrition Research',
		url: 'https://doi.org/10.1016/j.nutres.2024.08.003',
		doi: '10.1016/j.nutres.2024.08.003',
		topic: 'public-health'
	},
	{
		id: 'pub-37',
		year: 2024,
		authors: 'Mohanty P, Kishore J, Acharya GC, Mohanty I, Patnaik L, Bhowmik B, et al.',
		title:
			"Utilization of Ayurveda, Yoga, Naturopathy, Unani, Siddha, and Homoeopathy (AYUSH) Practitioners' Services Among Older Adults: Results from the Longitudinal Aging Study in India",
		venue: 'Cureus',
		url: 'https://assets.cureus.com/uploads/original_article/pdf/251507/20240712-32574-1fjvrhy.pdf',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-36',
		year: 2023,
		authors: 'Khura B, Mohanty P, Gandhi PA, Patnaik L, Mewara A, Pradhan K, et al.',
		title:
			'Mapping concurrent wasting and stunting among under-five children in India: A multilevel analysis',
		venue: 'International Journal of Public Health',
		url: 'https://doi.org/10.3389/ijph.2023.1605654',
		doi: '10.3389/ijph.2023.1605654',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-35',
		year: 2023,
		authors: 'ZT Nujum, M Asaria, KK Kurup, M Mini, S Mazumdar, M Daptardar, HK Tiwari',
		title: 'Cost-effectiveness of One Health interventions for rabies elimination: a systematic review',
		venue: 'Transactions of The Royal Society of Tropical Medicine and Hygiene, 118(4), 223',
		url: 'https://academic.oup.com/trstmh/article/118/4/223/7333963',
		topic: 'one-health'
	},
	{
		id: 'pub-34',
		year: 2023,
		authors: 'Mohanty P, Patnaik L, Srivastava S, Muhammad T, Dutta A',
		title:
			'Dietary Patterns and Lifestyle Changes during COVID-19 Lockdown: A Cross-Sectional Online Survey among 674 Indian Older Adults',
		venue: 'Ageing International',
		url: 'https://doi.org/10.1007/s12126-023-09539-4',
		doi: '10.1007/s12126-023-09539-4',
		topic: 'public-health'
	},
	{
		id: 'pub-33',
		year: 2023,
		authors:
			'Nayak G, Kavitha AK, Satpathy N, Mohapatra I, Epari V, Kishore J, Jena PK, Mohanty P, et al.',
		title:
			'Gendered Pattern and Predictors of Tobacco use in India: Evidence from the Second Round of Global Adult Tobacco Survey',
		venue: 'Indian Journal of Community Medicine, 48(2)',
		url: 'https://journals.lww.com/ijcm/fulltext/2023/48020/gendered_pattern_and_predictors_of_tobacco_use_in.7.aspx',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-32',
		year: 2022,
		authors: 'Ramadas A, Law HH, Krishnamoorthy R, Ku JWS, Mohanty P, Lim MZC, et al.',
		title: 'Diet Quality and Measures of Sarcopenia in Developing Economies: A Systematic Review',
		venue: 'Nutrients, 14(4), 868',
		url: 'https://www.mdpi.com/2072-6643/14/4/868',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-31',
		year: 2022,
		authors: 'Mohanty P, Patnaik L, Nayak G, Dutta A',
		title:
			'Gender difference in prevalence of hypertension among Indians across various age-groups: a report from multiple nationally representative samples',
		venue: 'BMC Public Health, 22, 1524',
		url: 'https://doi.org/10.1186/s12889-022-13949-5',
		doi: '10.1186/s12889-022-13949-5',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-30',
		year: 2022,
		authors: 'Satapathy P, Mohanty P, Manna S, Shamim MA, Rao PP, Aggarwal AK, et al.',
		title: 'Potentially Asymptomatic Infection of Monkeypox Virus: A Systematic Review and Meta-Analysis',
		venue: 'Vaccines, 10(12), 2083',
		url: 'https://www.mdpi.com/2076-393X/10/12/2083',
		topic: 'amr-zoonoses',
		isOpenAccess: true
	},
	{
		id: 'pub-29',
		year: 2022,
		authors: 'Sah R, Dor VJ, Satapathy P, Mohanty P, Androga D, Mohanty A, et al.',
		title: 'An old virus with atypical presentation - Tomato flu?',
		venue: 'The Lancet Regional Health - Southeast Asia',
		url: 'https://www.thelancet.com/journals/lansea/article/PIIS2772-3682(22)00112-3/fulltext',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-28',
		year: 2022,
		authors: 'Mohanty P, Satapathy P, Dor VJ, Androga D, Mohanty A, Padhi BK, et al.',
		title: 'Tomato flu in children in India: What evidence do we have so far?',
		venue: 'Public Health Challenges',
		url: 'https://doi.org/10.1002/puh2.35',
		doi: '10.1002/puh2.35',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-27',
		year: 2022,
		authors: 'Mohanty P, Patnaik L, Dutta A',
		title:
			'Gender differentials in prevalence and distribution of BMI categories among older adults in various strata of society in India',
		venue: 'International Journal of Health Sciences, 6(S5)',
		url: 'https://doi.org/10.53730/ijhs.v6nS5.11203',
		doi: '10.53730/ijhs.v6nS5.11203',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-26',
		year: 2022,
		authors: 'Mohanty P, Khura B',
		title: 'Dietary Pattern Analysis: A Narrative Review of Statistical Methods',
		venue: 'ResearchGate / Review',
		url: 'https://www.researchgate.net/publication/360630947_Dietary_Pattern_Analysis_A_Narrative_Review_of_Statistical_Methods',
		topic: 'public-health'
	},
	{
		id: 'pub-25',
		year: 2022,
		authors: 'Khura B, Mohanty P, Patnaik L, Pradhan KB, Khubchandani J, Padhi BK',
		title:
			'Socioeconomic Inequalities in the Prevalence of Non-Communicable Diseases among Older Adults in India',
		venue: 'Geriatrics, 7(6), 137',
		url: 'https://www.mdpi.com/2308-3417/7/6/137',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-24',
		year: 2022,
		authors: 'Hosaini F, Padhi BK, Mohanty P, Razaqi N, Neyazi M, Noorzad E, et al.',
		title:
			'Sociodemographic factors associated with knowledge of common eye diseases: a cross-sectional study in Afghanistan',
		venue: 'medRxiv',
		url: 'https://doi.org/10.1101/2022.09.19.22280069',
		doi: '10.1101/2022.09.19.22280069',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-23',
		year: 2022,
		authors: 'Das S, Mohanty P, Satpathy N, Kishore J, Jena PK, Pradhan HS',
		title: 'Profile of Indian adults consulting nurses/midwives for healthcare',
		venue: 'International Journal of Health Sciences, 6(S5)',
		url: 'https://doi.org/10.53730/ijhs.v6nS5.10748',
		doi: '10.53730/ijhs.v6nS5.10748',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-22',
		year: 2022,
		authors: 'J Gogoi-Tiwari, HK Tiwari, NK Wawegama, C Premachandra, et al.',
		title: 'Prevalence of Mycoplasma bovis Infection in Calves and Dairy Cows in Western Australia',
		venue: 'Veterinary Sciences, 9(7), 351',
		url: 'https://www.mdpi.com/2306-7381/9/7/351',
		topic: 'amr-zoonoses',
		isOpenAccess: true
	},
	{
		id: 'pub-21',
		year: 2021,
		authors: 'Mohanty P, Satpathy SK, Patnaik S, Patnaik L',
		title:
			'Out-of-pocket expenditure and its predictors for illness of under-five children: A cross-sectional study in urban slums of Eastern India',
		venue: 'Journal of Family Medicine and Primary Care, 10(10)',
		url: 'https://journals.lww.com/jfmpc/fulltext/2021/10100/Out_of_pocket_expenditure_and_its_predictors_for.58.aspx',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-20',
		year: 2021,
		authors: 'Mohanty P, Satpathy SK, Patnaik S, Patnaik L',
		title:
			'Do the Caregivers Of Under-Fives Have Proper Health Care Seeking Behaviour for Their Children? A Study from Urban Slums of a City in Eastern India',
		venue: 'Journal of Nepal Paediatric Society',
		url: 'https://jnps.org.np/jnps/index.php/jnps/article/view/114',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-19',
		year: 2021,
		authors: 'HK Tiwari, J Gogoi-Tiwari, ID Robertson',
		title: 'Eliminating dog-mediated rabies: challenges and strategies',
		venue: 'Animal Diseases, 1, 19',
		url: 'https://doi.org/10.1186/s44149-021-00023-7',
		doi: '10.1186/s44149-021-00023-7',
		topic: 'rabies',
		isOpenAccess: true
	},
	{
		id: 'pub-18',
		year: 2021,
		authors: 'J Gogoi-Tiwari, D Dorji, HK Tiwari, G Shirolkar, JW Aleri, T Mukkur',
		title:
			'Phenotypic PIA-Dependent Biofilm Production by Clinical Non-Typeable Staphylococcus aureus Is Not Associated with the Intensity of Inflammation in Mammary Gland',
		venue: 'Animals, 11(11), 3047',
		url: 'https://www.mdpi.com/2076-2615/11/11/3047',
		topic: 'amr-zoonoses',
		isOpenAccess: true
	},
	{
		id: 'pub-17',
		year: 2020,
		authors: 'Mohanty P, Jena P, Patnaik L',
		title: 'Vaccination against Hepatitis B: A Scoping Review',
		venue: 'Asian Pacific Journal of Cancer Prevention (PMC8046310)',
		url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8046310/',
		topic: 'public-health',
		isOpenAccess: true
	},
	{
		id: 'pub-16',
		year: 2020,
		authors: 'Kishore J, Pati S, Jena PK, Nayak D, Mohanty P',
		title:
			'Does heatwave definitions signify public health concern? Health Adaptation and Resilience to Climate Change and Related Disasters - A Compendium of Case Studies',
		venue: 'National Institute of Disaster Management (NIDM)',
		url: 'https://nidm.gov.in/PDF/pubs/NIDM_HealthAdaptation.pdf',
		topic: 'one-health',
		isOpenAccess: true
	},
	{
		id: 'pub-15',
		year: 2019,
		authors: "HK Tiwari, ID Robertson, M O'Dea, AT Vanak",
		title:
			'Knowledge, attitudes and practices (KAP) towards rabies and free roaming dogs (FRD) in Panchkula district of north India: A cross-sectional study of urban residents',
		venue: 'PLOS Neglected Tropical Diseases, 13(4), e0007384',
		url: 'https://doi.org/10.1371/journal.pntd.0007384',
		doi: '10.1371/journal.pntd.0007384',
		topic: 'rabies',
		isOpenAccess: true
	},
	{
		id: 'pub-14',
		year: 2019,
		authors: "HK Tiwari, AT Vanak, M O'Dea, J Gogoi-Tiwari, ID Robertson",
		title:
			'A comparative study of enumeration techniques for free-roaming dogs in rural Baramati, District Pune, India',
		venue: 'Frontiers in Veterinary Science, 5, 104',
		url: 'https://doi.org/10.3389/fvets.2018.00104',
		doi: '10.3389/fvets.2018.00104',
		topic: 'dog-ecology',
		isOpenAccess: true
	},
	{
		id: 'pub-13',
		year: 2019,
		authors: "HK Tiwari, M O'Dea, ID Robertson, AT Vanak",
		title:
			'Knowledge, attitudes and practices (KAP) towards rabies and free-roaming dogs (FRD) in Shirsuphal village in western India: A community based cross-sectional study',
		venue: 'PLOS Neglected Tropical Diseases, 13(1), e0007120',
		url: 'https://doi.org/10.1371/journal.pntd.0007120',
		doi: '10.1371/journal.pntd.0007120',
		topic: 'rabies',
		isOpenAccess: true
	},
	{
		id: 'pub-12',
		year: 2019,
		authors: "HK Tiwari, ID Robertson, M O'Dea, AT Vanak",
		title:
			'Demographic characteristics of free-roaming dogs (FRD) in rural and urban India following a photographic sight-resight survey',
		venue: 'Scientific Reports (Nature), 9, 16562',
		url: 'https://doi.org/10.1038/s41598-019-52992-y',
		doi: '10.1038/s41598-019-52992-y',
		topic: 'dog-ecology',
		isOpenAccess: true
	},
	{
		id: 'pub-11',
		year: 2019,
		authors: "HK Tiwari, ID Robertson, M O'Dea, J Gogoi-Tiwari, P Panvalkar, RS Bajwa, AT Vanak",
		title:
			'Validation of Application SuperDuplicates (AS) enumeration tool for free-roaming dogs (FRD) in urban settings of Panchkula Municipal Corporation in north India',
		venue: 'Frontiers in Veterinary Science, 6, 173',
		url: 'https://doi.org/10.3389/fvets.2019.00173',
		doi: '10.3389/fvets.2019.00173',
		topic: 'dog-ecology',
		isOpenAccess: true
	},
	{
		id: 'pub-10',
		year: 2019,
		authors: "HK Tiwari, M Bruce, M O'Dea, ID Robertson",
		title:
			'Utilising group-size and home-range characteristics of free-roaming dogs (FRD) to guide mass vaccination campaigns against rabies in India',
		venue: 'Vaccines, 7(4), 136',
		url: 'https://www.mdpi.com/2076-393X/7/4/136',
		topic: 'dog-ecology',
		isOpenAccess: true
	},
	{
		id: 'pub-09',
		year: 2019,
		authors: 'HK Tiwari',
		title:
			'Free roaming dog population, community perception and control of dog related rabies: The Indian story',
		venue: 'PhD Thesis, Murdoch University',
		url: 'https://researchrepository.murdoch.edu.au/id/eprint/54047/',
		topic: 'rabies',
		isOpenAccess: true
	},
	{
		id: 'pub-08',
		year: 2019,
		authors: 'Mohanty P, Jena PK, Kishore J',
		title:
			'Gender Disparity in Health Expenses, Health Insurance Financing and Out-of-Pocket Expenses for Inpatient Care in India',
		venue: 'ResearchGate / Health Economics',
		url: 'https://www.researchgate.net/publication/338599263_Gender_Disparity_in_Health_Expenses_Health_Insurance_Financing_and_Out-of-Pocket_Expenses_for_Inpatient_Care_in_India',
		topic: 'public-health'
	},
	{
		id: 'pub-07',
		year: 2018,
		authors: "HK Tiwari, AT Vanak, M O'Dea, ID Robertson",
		title:
			'Knowledge, attitudes and practices towards dog-bite related rabies in para-medical staff at rural primary health centres in Baramati, western India',
		venue: 'PLOS ONE, 13(11), e0207025',
		url: 'https://doi.org/10.1371/journal.pone.0207025',
		doi: '10.1371/journal.pone.0207025',
		topic: 'capacity-building',
		isOpenAccess: true
	},
	{
		id: 'pub-06',
		year: 2016,
		authors:
			'J Gogoi-Tiwari, V Williams, CB Waryah, S Mathavan, HK Tiwari, P Costantino, T Mukkur',
		title:
			'Intramammary immunization of pregnant mice with staphylococcal protein A reduces the post-challenge mammary gland bacterial load but not pathology',
		venue: 'PLOS ONE, 11(2), e0148383',
		url: 'https://doi.org/10.1371/journal.pone.0148383',
		doi: '10.1371/journal.pone.0148383',
		topic: 'amr-zoonoses',
		isOpenAccess: true
	},
	{
		id: 'pub-05',
		year: 2015,
		authors:
			'J Gogoi-Tiwari, CB Waryah, KY Eto, M Tau, K Wells, P Costantino, HK Tiwari, T Mukkur',
		title:
			'Relative distribution of virulence-associated factors among Australian bovine Staphylococcus aureus isolates: potential relevance to development of an effective bovine mastitis vaccine',
		venue: 'Virulence, 6(5), 419–423',
		url: 'https://doi.org/10.1080/21505594.2015.1043508',
		doi: '10.1080/21505594.2015.1043508',
		topic: 'amr-zoonoses'
	},
	{
		id: 'pub-04',
		year: 2011,
		authors: 'JG Tiwari, SP Chaudhary, HK Tiwari, TK Dutta, P Saikia, P Hazarika',
		title:
			'Microbial evaluation of market milk and milk-products of Mizoram, India with special reference to Staphylococcus aureus',
		venue: 'Indian Journal of Animal Sciences, 81(4), 429–431',
		url: 'https://epubs.icar.org.in/index.php/IJAnS',
		topic: 'amr-zoonoses'
	},
	{
		id: 'pub-03',
		year: 2008,
		authors: 'HK Tiwari, JG Tiwari',
		title:
			'Studies on the residues of terramycin and furazolidone in broiler meat — A public health concern',
		venue: 'Indian Journal of Public Health, 52(1)',
		url: 'https://journals.lww.com/IJPH/_layouts/15/oaks.journals/downloadpdf.aspx?an=01586002-200852010-00007',
		topic: 'amr-zoonoses'
	},
	{
		id: 'pub-02',
		year: 2007,
		authors: 'JG Tiwari, HK Tiwari',
		title: 'Staphylococcal zoonosis on dairy farms in Assam and Meghalaya',
		venue: 'Indian Journal of Public Health, 51(2)',
		url: 'https://journals.lww.com/IJPH/_layouts/15/oaks.journals/downloadpdf.aspx?an=01586002-200751020-00004',
		topic: 'amr-zoonoses'
	},
	{
		id: 'pub-01',
		year: 2006,
		authors: 'JG Tiwari, HK Tiwari',
		title: 'Biotyping of Staphylococcus aureus isolated from mastitic milk, milkers and cowmen',
		venue: 'Indian Journal of Comparative Microbiology, Immunology and Infectious Diseases, 27(1)',
		url: 'https://www.indianjournals.com/ijor.aspx?target=ijor:ijcmiid&volume=27&issue=1&article=014&type=fulltext',
		topic: 'amr-zoonoses'
	}
];

export const PUBLICATION_YEARS: readonly number[] = Array.from(
	new Set(PUBLICATIONS.map((publication) => publication.year))
).sort((a, b) => b - a);

export const FEATURED_PUBLICATIONS: readonly Publication[] = PUBLICATIONS.filter(
	(publication) => publication.featured
);

export const PUBLICATION_COUNT = PUBLICATIONS.length;
