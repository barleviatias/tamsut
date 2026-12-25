import type { Article } from './types';
import { trafficArticles } from './traffic';
import { rightsArticles } from './rights';
import { civilArticles } from './civil';
import { privacyArticles } from './privacy';
import { criminalArticles } from './criminal';
import { monthlyArticles202612 } from './monthly-2026-12';
import { mainExpansions } from './expansions-main';
import { otherExpansions } from './expansions-other';
import { voices } from './voices';

import { factExpansions } from './expansions-facts';
import type { ArticleExpansion } from './types';

const sources: Record<string, ArticleExpansion>[] = [mainExpansions, otherExpansions, factExpansions];

// Extra sections go before the closing section of each article; extra FAQs are appended.
const expand = (a: Article): Article => {
	// First-person notes are off for now (user's request); voices.ts is kept to switch back on.
	void voices;
	const xs = sources.map((s) => s[a.slug]).filter(Boolean);
	if (!xs.length) return a;
	const last = a.sections.length - 1;
	return {
		...a,
		sections: [...a.sections.slice(0, last), ...xs.flatMap((x) => x.sections ?? []), a.sections[last]],
		faq: [...a.faq, ...xs.flatMap((x) => x.faq ?? [])],
	};
};

export type { Article } from './types';

export const articles: Article[] = [...trafficArticles, ...rightsArticles, ...civilArticles, ...privacyArticles, ...criminalArticles, ...monthlyArticles202612].map(expand);

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const articlesForService = (serviceSlug: string) =>
	articles.filter((a) => a.serviceSlug === serviceSlug);

export const articlePath = (a: Article) => `/articles/${a.slug}`;
