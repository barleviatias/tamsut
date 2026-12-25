export interface NewsItem {
	/** Short headline for this item, in our own words. */
	title: string;
	/** Practice-area page this item relates to (services.ts slug), for an internal link. */
	serviceSlug?: string;
	/** Our own summary: what happened and why it matters to the reader. Never copied text. */
	paragraphs: string[];
	/** Optional sub-sections for a longer analysis item (e.g. "מה קרה", "מה קבע בית המשפט"). */
	sections?: { h3: string; paragraphs?: string[]; bullets?: string[] }[];
	/** Where we read about it. Always cite at least one source; url is optional for a ruling cited by number. */
	sources: { name: string; url?: string }[];
}

export interface NewsPost {
	slug: string;
	title: string;
	metaTitle: string;
	metaDescription: string;
	keywords: string[];
	/** Dates the summary covers, e.g. 13-19 בדצמבר 2026. */
	period: string;
	/** Short opening paragraph. */
	intro: string;
	items: NewsItem[];
	/** Optional "question of the week" answered in plain language. */
	question?: { q: string; a: string[] };
	published: string;
	/**
	 * true until Tomer approves the post. Drafts show on the local dev site with a "טיוטה" label
	 * and are left out of the real build, so nothing goes live without approval.
	 */
	draft?: boolean;
}
