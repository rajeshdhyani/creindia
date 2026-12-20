export type FaqCategory = 'identity' | 'programmes' | 'methodology' | 'mandate' | 'collaboration';

export interface FaqItem {
	readonly id: string;
	readonly question: string;
	readonly answer: string;
	readonly category: FaqCategory;
}

export const FAQS: readonly FaqItem[] = [
	{
		id: 'what-is-cre-india',
		question: 'What is CRE India and what does it stand for?',
		answer:
			'CRE India (Collaborate for Rabies Eradication India), legally registered as JH CREIndia Foundation (a Section 8 non-profit organisation), is a multidisciplinary public-health organisation dedicated to improving human, animal, and environmental health through collaborative research, field implementation, workforce training, and community engagement under the One Health framework.',
		category: 'identity'
	},
	{
		id: 'programmes-and-projects',
		question: 'What kind of programmes and projects does CRE India undertake?',
		answer:
			'CRE India leads district-level dog-mediated rabies elimination plans, free-roaming dog enumeration and GPS/QR vaccination tracking, zoonotic disease surveillance, antimicrobial resistance (AMR) research, frontline healthcare and veterinary training, and multilingual school and community awareness campaigns.',
		category: 'programmes'
	},
	{
		id: 'field-intervention-design',
		question: 'How does CRE India design its field interventions?',
		answer:
			'We build programmes from the ground up—integrating epidemiological data, local knowledge, and behavioural insights. Every intervention is participatory, culturally rooted, and co-designed with district health authorities, veterinary departments, school teachers, and residents to strengthen lasting community-led solutions.',
		category: 'methodology'
	},
	{
		id: 'beyond-rabies',
		question: 'Does CRE India only work on rabies?',
		answer:
			'Rabies elimination is our immediate flagship priority, aligned with the global Zero by 30 target. At the same time, our mandate spans broader One Health systems—including zoonotic disease preparedness, antimicrobial resistance, livestock health, and public-health education connecting people, animals, and shared ecosystems.',
		category: 'mandate'
	},
	{
		id: 'collaborate-and-support',
		question: 'How can researchers, students, institutions, or donors collaborate with and support CRE India?',
		answer:
			'We partner with state governments, municipal bodies, academic institutions, CSR programmes, NGOs, students, and field volunteers. Individual and institutional supporters can also contribute directly to JH CREIndia Foundation (a Section 8 non-profit eligible for tax exemption) via our Donate or Get Involved pages, or write to info@CREIndia.org.',
		category: 'collaboration'
	}
] as const;
