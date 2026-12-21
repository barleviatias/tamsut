import type { NewsPost } from './types';
import { weeklyPosts } from './weekly';

export type { NewsPost, NewsItem } from './types';

// Drafts are visible on the local dev server (npm run dev), and in a local preview build made with
// VITE_SHOW_DRAFTS=true, so Tomer can review them. The live site is built without the flag.
const showDrafts = import.meta.env.DEV || import.meta.env.VITE_SHOW_DRAFTS === 'true';

export const newsPosts: NewsPost[] = weeklyPosts
	.filter((p) => showDrafts || !p.draft)
	.sort((a, b) => b.published.localeCompare(a.published));

export const getNewsPost = (slug: string) => newsPosts.find((p) => p.slug === slug);

export const newsPath = (p: NewsPost) => `/news/${p.slug}`;
