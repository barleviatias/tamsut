import React from 'react';
import { Helmet } from 'react-helmet';
import { siteText } from '../config';
import { SITE_URL } from '../config/business';

interface SEOProps {
	title?: string;
	description?: string;
	keywords?: string;
	path?: string;
	image?: string;
	/** What WhatsApp, Facebook etc. show when the link is shared; defaults to title/description. */
	shareTitle?: string;
	shareDescription?: string;
	type?: string;
	jsonLd?: object[];
	article?: { published: string; modified?: string; section?: string };
}

const SEO: React.FC<SEOProps> = ({
	title = siteText.meta.title,
	description = siteText.meta.description,
	keywords = siteText.meta.keywords,
	path = '/',
	image = `${SITE_URL}/og-tomer.jpg`,
	shareTitle,
	shareDescription,
	type = 'website',
	jsonLd = [],
	article,
}) => {
	const url = `${SITE_URL}${path}`;

	return (
		<Helmet>
			<html lang="he" dir="rtl" />
			<title>{title}</title>
			<meta name="description" content={description} />
			<meta name="keywords" content={keywords} />
			<meta name="author" content={siteText.meta.author} />
			<meta
				name="robots"
				content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
			/>
			<link rel="canonical" href={url} />

			<meta property="og:type" content={type} />
			<meta property="og:url" content={url} />
			<meta property="og:title" content={shareTitle ?? title} />
			<meta property="og:description" content={shareDescription ?? description} />
			<meta property="og:image" content={image} />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />
			<meta property="og:image:alt" content='עו"ד תומר תמסות, משרד עורכי דין' />
			<meta property="og:locale" content="he_IL" />
			<meta property="og:site_name" content="תומר תמסות - משרד עורכי דין" />

			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:title" content={shareTitle ?? title} />
			<meta name="twitter:description" content={shareDescription ?? description} />
			<meta name="twitter:image" content={image} />

			{article && <meta property="article:published_time" content={article.published} />}
			{article && <meta property="article:modified_time" content={article.modified ?? article.published} />}
			{article && <meta property="article:author" content={`${SITE_URL}/about`} />}
			{article?.section && <meta property="article:section" content={article.section} />}

			<meta name="geo.region" content="IL-Z" />
			<meta name="geo.placename" content="יקנעם" />

			{jsonLd.map((data, i) => (
				<script key={i} type="application/ld+json">
					{JSON.stringify(data)}
				</script>
			))}
		</Helmet>
	);
};

export default SEO;
