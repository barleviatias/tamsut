import type { Article } from './types';
import { trafficArticles } from './traffic';
import { rightsArticles } from './rights';
import { civilArticles } from './civil';
import { mainExpansions } from './expansions-main';
import { otherExpansions } from './expansions-other';
import { voices } from './voices';

const expansions = { ...mainExpansions, ...otherExpansions };

// Extra sections go before the closing section of each article; extra FAQs are appended.
const expand = (a: Article): Article => {
	const x = expansions[a.slug];
	// First-person notes are off for now (user's request); voices.ts is kept to switch back on.
	void voices;
	if (!x) return a;
	const last = a.sections.length - 1;
	return {
		...a,
		sections: [...a.sections.slice(0, last), ...x.sections, a.sections[last]],
		faq: [...a.faq, ...(x.faq ?? [])],
	};
};

export type { Article } from './types';

export const articles: Article[] = [...trafficArticles, ...rightsArticles, ...civilArticles].map(expand);

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const articlesForService = (serviceSlug: string) =>
	articles.filter((a) => a.serviceSlug === serviceSlug);

export const articlePath = (a: Article) => `/articles/${a.slug}`;
