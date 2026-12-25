import { Link, useParams } from 'react-router-dom';
import NotFoundPage from './NotFoundPage';
import SEO from '../components/SEO';
import AuthorCard from '../components/AuthorCard';
import { CallButtons } from './ServicePage';
import { getService } from '../content/services';
import { getNewsPost, newsPath } from '../content/news';
import { breadcrumbSchema, faqSchema, officeSchema } from '../content/schema';
import { SITE_URL } from '../config/business';

const formatDate = (iso: string) =>
	new Date(iso).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' });

export default function NewsPostPage() {
	const { slug = '' } = useParams();
	const post = getNewsPost(slug);
	if (!post) return <NotFoundPage />;

	const path = newsPath(post);
	const newsSchema = {
		'@context': 'https://schema.org',
		'@type': 'NewsArticle',
		headline: post.title,
		description: post.metaDescription,
		url: `${SITE_URL}${path}`,
		mainEntityOfPage: `${SITE_URL}${path}`,
		datePublished: post.published,
		dateModified: post.published,
		inLanguage: 'he-IL',
		keywords: post.keywords.join(', '),
		image: `${SITE_URL}/og-tomer.jpg`,
		author: { '@type': 'Person', name: 'עו"ד תומר תמסות', url: `${SITE_URL}/about` },
		publisher: { '@type': 'LegalService', name: 'תומר תמסות - משרד עורכי דין', url: SITE_URL },
		citation: post.items.flatMap((it) => it.sources.flatMap((s) => (s.url ? [s.url] : []))),
	};

	return (
		<>
			<SEO
				title={post.metaTitle}
				description={post.metaDescription}
				keywords={post.keywords.join(', ')}
				path={path}
				type="article"
				article={{ published: post.published, section: 'מה חדש במשפט' }}
				jsonLd={[
					officeSchema,
					newsSchema,
					...(post.question ? [faqSchema([{ q: post.question.q, a: post.question.a.join(' ') }])] : []),
					breadcrumbSchema([
						{ name: 'דף הבית', path: '/' },
						{ name: 'מה חדש במשפט', path: '/news' },
						{ name: post.title, path },
					]),
				]}
			/>

			<section className="bg-[#23494E] text-white">
				<div className="container mx-auto px-4 py-12 md:py-16 max-w-3xl">
					<nav aria-label="פירורי לחם" className="mb-4 text-gray-300">
						<Link to="/news" className="hover:text-white underline-offset-4 hover:underline">
							מה חדש במשפט
						</Link>
					</nav>
					{post.draft && (
						<p className="mb-4 inline-block rounded bg-red-100 px-3 py-1 text-red-800 font-bold">
							טיוטה: לא יעלה לאתר לפני אישור
						</p>
					)}
					<h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">{post.title}</h1>
					<p className="text-gray-300">פורסם ב-{formatDate(post.published)} · עו"ד תומר תמסות</p>
				</div>
			</section>

			<article className="container mx-auto px-4 py-12 md:py-16 max-w-3xl text-lg md:text-xl leading-relaxed text-gray-800">
				<p className="article-summary mb-12 text-xl md:text-2xl">{post.intro}</p>

				{post.items.map((it, i) => {
					const service = it.serviceSlug ? getService(it.serviceSlug) : undefined;
					return (
						<section key={it.title} className="mb-12" aria-labelledby={`item-${i + 1}`}>
							<h2 id={`item-${i + 1}`} className="text-2xl md:text-3xl font-bold text-[#23494E] mb-4 leading-snug">
								{it.title}
							</h2>
							<div className="space-y-4">
								{it.paragraphs.map((p) => (
									<p key={p}>{p}</p>
								))}
							</div>
							{it.sections?.map((s) => (
								<div key={s.h3} className="mt-8">
									<h3 className="text-xl md:text-2xl font-bold text-[#23494E] mb-3">{s.h3}</h3>
									<div className="space-y-4">
										{s.paragraphs?.map((p) => (
											<p key={p}>{p}</p>
										))}
									</div>
									{s.bullets && (
										<ul className="mt-4 list-disc pr-6 space-y-2 marker:text-[#C68A3B]">
											{s.bullets.map((b) => (
												<li key={b}>{b}</li>
											))}
										</ul>
									)}
								</div>
							))}
							<p className="mt-4 text-base text-gray-600">
								מקור:{' '}
								{it.sources.map((s, j) => (
									<span key={s.name}>
										{j > 0 && ', '}
										{s.url ? (
											<a href={s.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#C68A3B]">
												{s.name}
											</a>
										) : (
											s.name
										)}
									</span>
								))}
							</p>
							{service && (
								<Link to={`/${service.slug}`} className="mt-2 inline-block text-[#C68A3B] font-bold hover:underline underline-offset-4">
									למידע נוסף: {service.navTitle}
								</Link>
							)}
						</section>
					);
				})}

				{post.question && (
					<section className="mb-12 rounded-xl bg-[#23494E]/5 p-6 md:p-8" aria-labelledby="question">
						<h2 id="question" className="text-2xl md:text-3xl font-bold text-[#23494E] mb-4 leading-snug">
							{post.question.q}
						</h2>
						<div className="space-y-4">
							{post.question.a.map((p) => (
								<p key={p}>{p}</p>
							))}
						</div>
					</section>
				)}

				<p className="mb-10 text-base text-gray-600">
					הסיכום נועד למידע כללי ואינו ייעוץ משפטי. כל מקרה שונה, ולפני שמחליטים כדאי להתייעץ.
				</p>

				<AuthorCard />
				<div className="mt-10">
					<CallButtons />
				</div>
			</article>
		</>
	);
}
