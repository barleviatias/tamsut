// schema.org structured data. Helps Google and AI answer engines understand
// who the office is, what it does and where it works.
import { business, SITE_URL } from '../config/business';
import { services, ServicePage } from './services';

const OFFICE_ID = `${SITE_URL}/#office`;
const PERSON_ID = `${SITE_URL}/#tomer`;

export const personSchema = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	'@id': PERSON_ID,
	name: 'תומר תמסות',
	alternateName: ['Tomer Tamsut', 'עו"ד תומר תמסות'],
	jobTitle: 'עורך דין',
	description:
		'עורך דין, תובע משטרתי לשעבר לתעבורה, יוצא המשטרה הצבאית שבה שימש חוקר-בוחן תאונות דרכים ורכז מודיעין. מייצג בדיני תעבורה, ביטוח לאומי, משרד הביטחון, נזיקין, הוצאה לפועל, תביעות קטנות וחוזים.',
	image: `${SITE_URL}/assets/images/tomer-800.jpg`,
	url: `${SITE_URL}/about`,
	worksFor: { '@id': OFFICE_ID },
	knowsLanguage: ['he'],
	sameAs: [business.instagram, business.googleProfile],
};

export const officeSchema = {
	'@context': 'https://schema.org',
	'@type': 'LegalService',
	'@id': OFFICE_ID,
	name: 'תומר תמסות - משרד עורכי דין',
	alternateName: ['Tomer Tamsut Law Office', 'תומר תמסות עורך דין תעבורה'],
	slogan: business.motto,
	description:
		'משרד עורכי דין בהובלת עו"ד תומר תמסות. התמחות בדיני תעבורה: נהיגה בשכרות ובהשפעת סמים, נהיגה בזמן פסילה ופסילות של משרד הרישוי. בנוסף: ביטוח לאומי וועדות רפואיות, משרד הביטחון, נזיקין, הוצאה לפועל וחדלות פירעון, תביעות קטנות וחוזים.',
	url: SITE_URL,
	logo: `${SITE_URL}/assets/images/logo.png`,
	image: `${SITE_URL}/linkImg.jpeg`,
	telephone: business.phoneIntl,
	email: business.email,
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'יקנעם עילית',
		addressRegion: 'מחוז הצפון',
		addressCountry: 'IL',
	},
	areaServed: business.areaServed.map((name) =>
		name === 'ישראל'
			? { '@type': 'Country', name: 'ישראל' }
			: { '@type': 'Place', name }
	),
	openingHoursSpecification: {
		'@type': 'OpeningHoursSpecification',
		dayOfWeek: [
			'Sunday',
			'Monday',
			'Tuesday',
			'Wednesday',
			'Thursday',
			'Friday',
			'Saturday',
		],
		opens: '00:00',
		closes: '23:59',
	},
	founder: { '@id': PERSON_ID },
	employee: { '@id': PERSON_ID },
	knowsAbout: [
		'דיני תעבורה',
		'נהיגה בשכרות',
		'נהיגה תחת השפעת סמים',
		'נהיגה בזמן פסילה',
		'פסילת רישיון נהיגה',
		'ביטוח לאומי',
		'ועדות רפואיות',
		'נכי צה"ל',
		'נזיקין',
		'הוצאה לפועל',
		'חדלות פירעון',
		'תביעות קטנות',
		'דיני חוזים',
	],
	hasOfferCatalog: {
		'@type': 'OfferCatalog',
		name: 'תחומי עיסוק',
		itemListElement: services.map((s) => ({
			'@type': 'Offer',
			itemOffered: {
				'@type': 'Service',
				name: s.navTitle,
				url: `${SITE_URL}/${s.slug}`,
			},
		})),
	},
	sameAs: [business.instagram, business.googleProfile],
};

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
	'@context': 'https://schema.org',
	'@type': 'BreadcrumbList',
	itemListElement: items.map((item, i) => ({
		'@type': 'ListItem',
		position: i + 1,
		name: item.name,
		item: `${SITE_URL}${item.path}`,
	})),
});

export const faqSchema = (faq: { q: string; a: string }[]) => ({
	'@context': 'https://schema.org',
	'@type': 'FAQPage',
	mainEntity: faq.map((f) => ({
		'@type': 'Question',
		name: f.q,
		acceptedAnswer: { '@type': 'Answer', text: f.a },
	})),
});

export const articleSchema = (
	a: {
		title: string;
		metaDescription: string;
		summary: string;
		slug: string;
		published: string;
		updated?: string;
		keywords: string[];
		serviceSlug: string;
		sections: { h2: string; paragraphs?: string[]; bullets?: string[] }[];
		faq: { q: string; a: string }[];
	},
	section?: string
) => ({
	'@context': 'https://schema.org',
	'@type': 'Article',
	headline: a.title,
	description: a.metaDescription,
	url: `${SITE_URL}/articles/${a.slug}`,
	mainEntityOfPage: `${SITE_URL}/articles/${a.slug}`,
	datePublished: a.published,
	dateModified: a.updated ?? a.published,
	inLanguage: 'he-IL',
	abstract: a.summary,
	articleSection: section,
	wordCount: [a.summary, ...a.sections.flatMap((s) => [s.h2, ...(s.paragraphs ?? []), ...(s.bullets ?? [])]), ...a.faq.flatMap((f) => [f.q, f.a])]
		.join(' ')
		.split(/\s+/).length,
	about: { '@type': 'Service', name: section, url: `${SITE_URL}/${a.serviceSlug}` },
	isPartOf: { '@type': 'WebSite', name: 'תומר תמסות - משרד עורכי דין', url: SITE_URL },
	speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.article-summary'] },
	keywords: a.keywords.join(', '),
	image: `${SITE_URL}/linkImg.jpeg`,
	author: { '@type': 'Person', '@id': PERSON_ID, name: 'עו"ד תומר תמסות', url: `${SITE_URL}/about`, jobTitle: 'עורך דין' },
	publisher: { '@type': 'LegalService', '@id': OFFICE_ID, name: 'תומר תמסות - משרד עורכי דין', logo: `${SITE_URL}/assets/images/logo.png` },
});

export const serviceSchema = (s: ServicePage) => ({
	'@context': 'https://schema.org',
	'@type': 'Service',
	name: s.h1,
	serviceType: s.navTitle,
	description: s.metaDescription,
	url: `${SITE_URL}/${s.slug}`,
	provider: { '@id': OFFICE_ID },
	areaServed: { '@type': 'Country', name: 'ישראל' },
});
