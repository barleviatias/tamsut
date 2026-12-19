import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, CheckCircle, ChevronDown, Star } from 'lucide-react';
import NotFoundPage from './NotFoundPage';
import SEO from '../components/SEO';
import { HeadingIcon, iconForHeading } from '../components/HeadingIcon';
import { CaseStories } from '../components/CaseStories';
import { articleCases } from '../content/cases';
import { serviceIcons } from '../components/serviceIcons';
import GoogleReviewsStrip from '../components/GoogleReviewsStrip';
import AuthorCard from '../components/AuthorCard';
import { CallButtons } from './ServicePage';
import { business } from '../config/business';
import { getService } from '../content/services';
import { articlePath, articlesForService, getArticle } from '../content/articles';
import {
	articleSchema,
	breadcrumbSchema,
	faqSchema,
	officeSchema,
	personSchema,
} from '../content/schema';

// Floating pill that shows which part of the article the reader is in, and jumps back to the contents.
function SectionPill({ titles }: { titles: string[] }) {
	const [current, setCurrent] = useState(-1);
	useEffect(() => {
		const onScroll = () => {
			let idx = -1;
			titles.forEach((_, i) => {
				const el = document.getElementById(`part-${i + 1}`);
				if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) idx = i;
			});
			const faq = document.getElementById('faq');
			if (faq && faq.getBoundingClientRect().top < window.innerHeight * 0.35) idx = -1;
			setCurrent(idx);
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, [titles]);
	const visible = current >= 0;
	return (
		<a
			href="#toc"
			aria-hidden={!visible}
			tabIndex={visible ? 0 : -1}
			className={`hidden lg:flex fixed bottom-8 left-1/2 -translate-x-1/2 z-30 items-center gap-3 max-w-xl bg-[#23494E]/95 backdrop-blur text-white rounded-full pl-6 pr-2 py-2 shadow-2xl ring-1 ring-[#C68A3B]/40 transition-all duration-500 ${
				visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
			}`}>
			<span className="flex w-8 h-8 shrink-0 items-center justify-center rounded-full bg-[#C68A3B] text-sm font-bold">
				{current + 1}
			</span>
			<span className="text-sm text-white/60 whitespace-nowrap">מתוך {titles.length}</span>
			<span className="truncate font-bold">{visible ? titles[current] : ''}</span>
		</a>
	);
}

const formatDate = (iso: string) =>
	new Date(iso).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' });

export default function ArticlePage() {
	const { slug = '' } = useParams();
	const article = getArticle(slug);
	if (!article) return <NotFoundPage />;

	const service = getService(article.serviceSlug);
	const path = articlePath(article);
	const siblings = articlesForService(article.serviceSlug).filter((a) => a.slug !== article.slug);
	const updated = article.updated ?? article.published;
	const sectionId = (i: number) => `part-${i + 1}`;
	const words = [article.summary, ...article.sections.flatMap((s) => [...(s.paragraphs ?? []), ...(s.bullets ?? [])]), ...article.faq.flatMap((f) => [f.q, f.a])]
		.join(' ')
		.split(/\s+/).length;
	const readMinutes = Math.max(2, Math.round(words / 180));

	return (
		<>
			<SEO
				title={article.metaTitle}
				description={article.metaDescription}
				keywords={article.keywords.join(', ')}
				path={path}
				type="article"
				article={{ published: article.published, modified: updated, section: service?.navTitle }}
				jsonLd={[
					articleSchema(article, service?.navTitle),
					personSchema,
					officeSchema,
					faqSchema(article.faq),
					breadcrumbSchema([
						{ name: 'דף הבית', path: '/' },
						{ name: 'מאמרים', path: '/articles' },
						{ name: article.title, path },
					]),
				]}
			/>

			<section className="relative bg-[#23494E] text-white overflow-hidden">
				<div
					className="absolute -top-24 -left-24 w-80 h-80 bg-[#C68A3B]/20 rounded-full blur-3xl"
					aria-hidden="true"
				/>
				<div className="container mx-auto px-4 py-12 md:py-16 relative max-w-4xl">
					<nav aria-label="פירורי לחם" className="text-sm text-gray-300 mb-6">
						<ol className="flex flex-wrap gap-2">
							<li>
								<Link to="/" className="hover:text-[#C68A3B] hover:underline underline-offset-4">
									דף הבית
								</Link>
							</li>
							<li aria-hidden="true">/</li>
							<li>
								<Link to="/articles" className="hover:text-[#C68A3B] hover:underline underline-offset-4">
									מאמרים
								</Link>
							</li>
							{service && (
								<>
									<li aria-hidden="true">/</li>
									<li>
										<Link
											to={`/${service.slug}`}
											className="hover:text-[#C68A3B] hover:underline underline-offset-4">
											{service.navTitle}
										</Link>
									</li>
								</>
							)}
						</ol>
					</nav>
					<h1 className="text-3xl md:text-5xl font-bold leading-tight mb-5">{article.title}</h1>
					<p className="text-gray-300 flex flex-wrap gap-x-4 gap-y-1">
						<span>
							מאת{' '}
							<Link to="/about" rel="author" className="underline underline-offset-4 hover:text-[#C68A3B]">
								עו"ד תומר תמסות
							</Link>
						</span>
						<span aria-hidden="true">·</span>
						<span>
							עודכן: <time dateTime={updated}>{formatDate(updated)}</time>
						</span>
						<span aria-hidden="true">·</span>
						<span>{readMinutes} דקות קריאה</span>
					</p>
				</div>
			</section>

			<SectionPill titles={article.sections.map((s) => s.h2)} />
			<article className="container mx-auto px-4 py-12 md:py-16 max-w-3xl">
				{/* Short answer first: easy to read, easy for Google and AI to quote */}
				<div className="bg-white rounded-2xl shadow-sm p-7 md:p-9 border-r-4 border-[#C68A3B] mb-12">
					<p className="text-lg font-bold text-[#C68A3B] mb-2">התשובה הקצרה</p>
					<p className="text-xl leading-relaxed text-gray-800 article-summary">{article.summary}</p>
					{service && (
						<p className="mt-4 text-lg">
							<Link to={`/${service.slug}`} className="font-bold text-[#23494E] underline underline-offset-4 hover:text-[#C68A3B]">
								עורך דין {service.localPhrase ?? service.navTitle}: כל המידע והליווי האישי
							</Link>
						</p>
					)}
				</div>

				{/* Table of contents: jump links (Google can show them as sitelinks) */}
				<nav aria-labelledby="toc" className="mb-12 bg-[#23494E]/5 rounded-2xl p-6 md:p-8">
					<p id="toc" className="scroll-mt-32 text-lg font-bold text-[#23494E] mb-3">
						במאמר הזה
					</p>
					<ol className="space-y-2 list-decimal pr-6 text-lg">
						{article.sections.map((s, i) => (
							<li key={s.h2}>
								<a href={`#${sectionId(i)}`} className="text-[#23494E] underline-offset-4 hover:underline hover:text-[#C68A3B]">
									{s.h2}
								</a>
							</li>
						))}
						{article.faq.length > 0 && (
							<li>
								<a href="#faq" className="text-[#23494E] underline-offset-4 hover:underline hover:text-[#C68A3B]">
									שאלות נפוצות
								</a>
							</li>
						)}
					</ol>
				</nav>

				{article.voice && (
					<aside
						aria-label="מהניסיון שלי"
						className="mb-12 flex flex-col sm:flex-row gap-5 items-start bg-white border-r-4 border-[#C68A3B] rounded-2xl shadow-md p-6 md:p-8">
						<img
							src="/assets/images/tomer-400.webp"
							alt='עו"ד תומר תמסות'
							width="80"
							height="80"
							loading="lazy"
							decoding="async"
							className="w-20 h-20 rounded-full object-cover object-top shrink-0 border-2 border-[#C68A3B]/40"
						/>
						<div>
							<p className="text-lg font-bold text-[#C68A3B] mb-2">מהניסיון שלי</p>
							<div className="space-y-3 text-xl leading-relaxed text-gray-800 article-voice">
								{article.voice.map((p) => (
									<p key={p}>{p}</p>
								))}
							</div>
							<p className="mt-3 text-base font-bold text-[#23494E]">עו"ד תומר תמסות</p>
						</div>
					</aside>
				)}

				<div className="space-y-12">
					{article.sections.map((s, i) => (
						<section key={s.h2} aria-labelledby={sectionId(i)}>
							<h2 id={sectionId(i)} className="scroll-mt-28 text-2xl md:text-3xl font-bold text-[#23494E] mb-4 flex items-center gap-3">
								<HeadingIcon icon={iconForHeading(s.h2, (service && serviceIcons[service.icon]) || undefined)} />
								{s.h2}
							</h2>
							{s.paragraphs?.map((p) => (
								<p key={p} className="text-xl leading-relaxed text-gray-800 mb-4">
									{p}
								</p>
							))}
							{s.bullets && (
								<ul className="space-y-3">
									{s.bullets.map((b) => (
										<li key={b} className="flex items-start gap-3 text-xl text-gray-800 leading-relaxed">
											<CheckCircle className="w-6 h-6 text-[#C68A3B] shrink-0 mt-1" aria-hidden="true" />
											<span>{b}</span>
										</li>
									))}
								</ul>
							)}
						</section>
					))}
				</div>

				<div className="mt-14">
					<CaseStories cases={articleCases[article.slug]} />
				</div>

				<section className="bg-[#23494E] text-white rounded-2xl p-8 md:p-10 text-center my-14">
					<p className="text-2xl md:text-3xl font-bold mb-2">רוצים שאבדוק את המקרה שלכם?</p>
					<p className="text-lg text-gray-200 mb-6">
						שיחת ייעוץ ראשונית ללא עלות וללא התחייבות. זמינות מלאה 24/7.
					</p>
					<div className="flex justify-center">
						<CallButtons dark />
					</div>
					<a
						href={business.googleProfile}
						target="_blank"
						rel="noopener noreferrer"
						className="mt-6 inline-flex items-center gap-1 text-gray-300 hover:text-white">
						<Star className="w-4 h-4 fill-[#C68A3B] text-[#C68A3B]" aria-hidden="true" />
						{business.googleRating} בגוגל ({business.googleReviewCount} ביקורות)
					</a>
				</section>

				<div className="mb-14 space-y-14">
					<AuthorCard />
					<GoogleReviewsStrip />
				</div>

				{article.faq.length > 0 && (
					<section aria-labelledby="faq" className="mb-14">
						<h2 id="faq" className="text-2xl md:text-3xl font-bold text-[#23494E] mb-5">
							שאלות נפוצות
						</h2>
						<div className="space-y-4">
							{article.faq.map((f) => (
								<details key={f.q} className="group bg-white rounded-xl shadow-sm">
									<summary className="cursor-pointer p-6 text-xl font-bold text-[#23494E] flex justify-between items-center gap-4">
										<h3>{f.q}</h3>
										<ChevronDown
											className="w-6 h-6 shrink-0 text-[#C68A3B] transition-transform group-open:rotate-180"
											aria-hidden="true"
										/>
									</summary>
									<p className="px-6 pb-6 text-lg text-gray-700 leading-relaxed">{f.a}</p>
								</details>
							))}
						</div>
					</section>
				)}

				{(service || siblings.length > 0) && (
					<section aria-labelledby="more" className="mb-10">
						<h2 id="more" className="text-2xl md:text-3xl font-bold text-[#23494E] mb-5">
							עוד בנושא
						</h2>
						<div className="grid gap-4">
							{service && (
								<Link
									to={`/${service.slug}`}
									className="group bg-[#C68A3B]/10 rounded-xl p-6 flex gap-4 items-center hover:bg-[#C68A3B]/20 transition-colors">
									<BookOpen className="w-8 h-8 text-[#C68A3B] shrink-0" aria-hidden="true" />
									<span className="text-xl font-bold text-[#23494E]">
										כל המידע על {service.navTitle}
									</span>
								</Link>
							)}
							{siblings.map((a) => (
								<Link
									key={a.slug}
									to={articlePath(a)}
									className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
									<span className="text-xl font-bold text-[#23494E] group-hover:text-[#C68A3B]">
										{a.title}
									</span>
								</Link>
							))}
						</div>
					</section>
				)}

				<p className="text-sm text-gray-500">
					המידע במאמר הוא כללי ואינו מחליף ייעוץ משפטי אישי. החוקים והסכומים משתנים מעת לעת,
					וכל מקרה נבדק לפי הנסיבות שלו.
				</p>
			</article>
		</>
	);
}
