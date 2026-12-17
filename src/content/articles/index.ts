import type { Article } from './types';
import { trafficArticles } from './traffic';
import { rightsArticles } from './rights';
import { civilArticles } from './civil';

export type { Article } from './types';

export const articles: Article[] = [...trafficArticles, ...rightsArticles, ...civilArticles];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const articlesForService = (serviceSlug: string) =>
	articles.filter((a) => a.serviceSlug === serviceSlug);

export const articlePath = (a: Article) => `/articles/${a.slug}`;
