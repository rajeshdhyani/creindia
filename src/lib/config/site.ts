export interface NavItem {
	label: string;
	href: string;
}

export interface ExternalLinkItem {
	label: string;
	href: string;
}

export type SocialPlatform = 'facebook' | 'x' | 'instagram' | 'linkedin';

export interface SocialLinkItem extends ExternalLinkItem {
	id: SocialPlatform;
}

export const SITE_INFO = {
	name: 'CreIndia',
	legalName: 'JH CreIndia Foundation',
	descriptor: 'A public-health and One Health organisation.',
	address: 'IIT Guwahati, Guwahati, Assam, India',
	phoneDisplay: '(+91) 9181936406',
	phoneHref: 'tel:+919181936406',
	email: 'info@creindia.org',
	emailHref: 'mailto:info@creindia.org',
	// email: 'creindia.org@gmail.com',
	// emailHref: 'mailto:creindia.org@gmail.com',
	domain: 'creindia.org',
	copyrightYear: 2026
} as const;

export const PRIMARY_NAV: readonly NavItem[] = [
	{ label: 'About', href: '/about' },
	{ label: 'Our Work', href: '/work' },
	{ label: 'Resources', href: '/resources' },
	{ label: 'Impact', href: '/impact' },
	{ label: 'Get Involved', href: '/get-involved' },
	{ label: 'News', href: '/news' }
] as const;

export const HEADER_NAV: readonly NavItem[] = [
	{ label: 'Home', href: '/' },
	...PRIMARY_NAV,
	{ label: 'Contact Us', href: '/contact' }
] as const;

export const DONATE_CTA: NavItem = {
	label: 'Donate',
	href: '/donate'
} as const;

export const PORTAL_LINKS: readonly ExternalLinkItem[] = [
	{ label: 'Superadmin Portal', href: 'https://superadmin.creindia.org/login' },
	{ label: 'CreIndia Admin', href: 'https://creadmin.creindia.org/login' },
	{ label: 'Organisation Admin', href: 'https://orgadmin.creindia.org/login' },
	{ label: 'Data Analysis Portal', href: 'https://dataanalysis.creindia.org/login' }
] as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
	{
		id: 'facebook',
		label: 'Facebook',
		href: 'https://www.facebook.com/people/JH-CreIndia/61590331330020/'
	},
	{
		id: 'x',
		label: 'X',
		href: 'https://x.com/creindia28'
	},
	{
		id: 'instagram',
		label: 'Instagram',
		href: 'https://www.instagram.com/creindia28/'
	},
	{
		id: 'linkedin',
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/creindia-foundation-1507b628b/'
	}
] as const;

export const FOOTER_LEGAL_LINKS: readonly NavItem[] = [
	{ label: 'Contact Us', href: '/contact' },
	{ label: 'Privacy Policy', href: '/privacy' },
	{ label: 'Donate', href: '/donate' }
] as const;
