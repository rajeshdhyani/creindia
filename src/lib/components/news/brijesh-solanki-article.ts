export interface ArticleSection {
	readonly heading?: string;
	readonly paragraphs: readonly string[];
}

export interface BrijeshSolankiArticle {
	readonly slug: string;
	readonly title: string;
	readonly author: string;
	readonly authorRole: string;
	readonly dateDisplay: string;
	readonly readingTime: string;
	readonly imageUrl: string;
	readonly imageAlt: string;
	readonly summary: string;
	readonly publicHealthTakeaway: string;
	readonly keyTakeaways: readonly string[];
	readonly sections: readonly ArticleSection[];
	readonly closingLine: string;
}

/**
 * Recovered and proofread public-health essay originally stored in legacy `blog.php:34-115`.
 * Minor legacy grammar/typo issues are cleaned while preserving factual content and author voice.
 */
export const BRIJESH_SOLANKI_ARTICLE: BrijeshSolankiArticle = {
	slug: 'a-bite-too-late-brijesh-solanki',
	title: 'A Bite Too Late — What Brijesh Solanki’s Death Teaches Us About Rabies',
	author: 'Dr. Parimala Mohanty',
	authorRole: 'Senior Consultant · Public Health Specialist & Epidemiologist',
	dateDisplay: 'Editorial Essay',
	readingTime: '4 min read',
	imageUrl: '/media/blog/Brijesh Solanki.png',
	imageAlt:
		'Editorial illustration accompanying Dr. Parimala Mohanty’s public-health essay about Brijesh Solanki and rabies prevention',
	summary:
		'A respectful public-health reflection on the preventable loss of 22-year-old state-level kabaddi player Brijesh Solanki in Madhya Pradesh — and why 15-minute wound washing, timely vaccination, and proactive awareness across schools and homes must happen long before an emergency.',
	publicHealthTakeaway:
		'Wash any dog bite or scratch immediately with soap and running water for at least 15 minutes, seek prompt medical evaluation, and receive the anti-rabies vaccine (ARV) along with rabies immunoglobulin (RIG) when indicated — even for a seemingly minor nip from a puppy.',
	keyTakeaways: [
		'Immediate 15-minute wound washing with soap and running water is the critical first step after any bite or scratch.',
		'Post-Exposure Prophylaxis (ARV and RIG when indicated) must be sought promptly even for minor puppy nips.',
		'Proactive school, household, and community awareness (“From Collar to Classroom”) must precede tragedy rather than follow it.'
	],
	sections: [
		{
			paragraphs: [
				'On a humid summer evening in a small town in Madhya Pradesh, Brijesh Solanki, a 22-year-old state-level kabaddi player, spotted a shivering puppy stuck in a roadside drain. Moved by compassion, he scooped up the animal, unaware that this simple act of kindness would turn fatal. Weeks later, the promising athlete lost his life to rabies — a disease that is entirely preventable, yet still claims thousands of lives in India every year.'
			]
		},
		{
			heading: 'Brijesh’s story is heartbreaking — but it is not unique',
			paragraphs: [
				'Each year, India accounts for more than one-third of global human deaths due to rabies, a disease that has been nearly eliminated in many parts of the world. Most of these deaths, like Brijesh’s, are avoidable.',
				'An ambitious state-level kabaddi player with instinctive kindness picked up the distressed pup, gently cleaned it off, and brought it home. A small nip, almost forgettable, left a red mark on his finger. He did not give it much thought. After all, it was just a puppy. Just a bite.',
				'Three weeks later, Brijesh was dead — not from a brutal injury or a chronic illness, but from rabies, a 100% preventable yet almost universally fatal disease once symptoms begin. His death ended a promising sports career and exposed deep fault lines in our public health system, community awareness, and approach to zoonotic diseases — those that pass between animals and humans. His passing is a stark reminder that awareness, timely vaccination, and community-level interventions are not merely important; they are life-saving.'
			]
		},
		{
			heading: 'Rabies — the silent killer we keep ignoring',
			paragraphs: [
				'Rabies is one of the oldest known infectious diseases, transmitted primarily through the bite or scratch of an infected animal, most commonly dogs. It attacks the central nervous system, and once clinical symptoms appear, the disease is almost always fatal.',
				'In Brijesh’s case, the bite from a seemingly harmless puppy was shrugged off. He never received Post-Exposure Prophylaxis (PEP) — the series of life-saving rabies vaccines recommended after any suspected exposure. When symptoms finally appeared weeks later — restlessness, anxiety, fever, and confusion — it was already too late.',
				'Despite the devastating nature of rabies, the medical steps that prevent it are clear: immediate wound washing with soap and running water for 15 minutes, prompt medical evaluation, administration of the anti-rabies vaccine (ARV), and, when required, rabies immunoglobulin (RIG).'
			]
		},
		{
			heading: 'Beyond the hospital walls: the need for community engagement',
			paragraphs: [
				'One of the biggest gaps in rabies control is not only vaccine availability, but community awareness and grassroots health education.',
				'Following Brijesh’s death, health officials rushed to his village, vaccinated 29 people who might have been exposed, and held awareness drives. Yet this kind of outreach should happen long before tragedy unfolds.',
				'At CRE India, we believe rabies control does not start with the syringe — it begins with community awareness.'
			]
		},
		{
			heading: 'From Collar to Classroom',
			paragraphs: [
				'Our teams conduct interactive awareness sessions in villages and schools. We train healthcare workers, veterinarians, and schoolchildren to recognise rabies risks and manage bite cases properly. And we build trust, because public health messages must be delivered with empathy, not fear.'
			]
		},
		{
			heading: 'A disease of poverty, neglect, and misconceptions',
			paragraphs: [
				'Rabies does not strike everyone equally. It disproportionately affects low-income families, children, and communities with limited access to reliable health information. The disease thrives where free-roaming dogs remain unvaccinated, where healthcare access is patchy, and where folk remedies replace medical advice.',
				'We can change this narrative. India already has the tools: safe vaccines, a dedicated network of ASHAs and veterinarians, and a growing commitment to the “Zero by 30” goal to eliminate dog-mediated human rabies deaths by 2030. What is needed is coordination between departments, between science and society, and between compassion and action.'
			]
		},
		{
			heading: 'Brijesh’s case: time for a wake-up call',
			paragraphs: [
				'If Brijesh had received the rabies vaccine in time, he would be alive today. If someone had told him what to do right after the bite, he could have been saved. His story should never become just another line in a report or a fleeting headline.',
				'Instead, let it be a turning point. Let us talk about rabies more openly in schools, in public health campaigns, in veterinary clinics, and in homes. Let us build a nation where rescuing a puppy is never a death sentence.',
				'At CRE India, we are doing our part — but eliminating rabies requires citizens, professionals, and policymakers alike to care enough to act, because no one should have to die from a disease we already know how to prevent.'
			]
		}
	],
	closingLine: 'Dr. Parimala Mohanty'
};
