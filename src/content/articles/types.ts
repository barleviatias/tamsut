export interface ArticleSection {
	h2: string;
	paragraphs?: string[];
	bullets?: string[];
}

export interface ArticleExpansion {
	sections?: ArticleSection[];
	faq?: { q: string; a: string }[];
}

export interface Article {
	slug: string;
	/** Practice-area page this article belongs to. */
	serviceSlug: string;
	title: string;
	metaTitle: string;
	metaDescription: string;
	keywords: string[];
	/** Short direct answer shown first. Written to be quoted by Google and AI answers. */
	summary: string;
	sections: ArticleSection[];
	faq: { q: string; a: string }[];
	/** First-person note from Tomer ("מהניסיון שלי"). */
	voice?: string[];
	published: string;
	/** Last content update (defaults to published). Shown on the page and in schema. */
	updated?: string;
}
