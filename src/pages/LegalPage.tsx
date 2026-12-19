import PageFaq from '../components/PageFaq';
import { pageFaqs } from '../content/page-faqs';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { business } from '../config/business';
import { legalPage } from '../content/legal';
import { breadcrumbSchema, faqSchema } from '../content/schema';

const UPDATED = '17 בדצמבר 2026';

export default function LegalPage({ slug }: { slug: string }) {
	const page = legalPage(slug)!;
	return (
		<>
			<SEO
				title={page.metaTitle}
				description={page.metaDescription}
				path={`/${page.slug}`}
				jsonLd={[faqSchema(pageFaqs[page.slug] ?? []), breadcrumbSchema([{ name: 'דף הבית', path: '/' }, { name: page.title, path: `/${page.slug}` }])]}
			/>
			<div className="container mx-auto px-4 py-14 max-w-3xl">
				<h1 className="text-4xl md:text-5xl font-bold text-[#23494E] mb-3">{page.title}</h1>
				<p className="text-gray-500 mb-8">עודכן לאחרונה: {UPDATED}</p>
				<div className="bg-white rounded-2xl shadow-sm p-8 md:p-10 space-y-8 text-lg text-gray-800 leading-relaxed">
					{page.intro.map((p) => (
						<p key={p}>{p}</p>
					))}
					{page.sections.map((s) => (
						<section key={s.h2}>
							<h2 className="text-2xl font-bold text-[#23494E] mb-3">{s.h2}</h2>
							{s.paragraphs?.map((p) => (
								<p key={p} className="mb-3">
									{p}
								</p>
							))}
							{s.bullets && (
								<ul className="list-disc pr-6 space-y-2 marker:text-[#C68A3B]">
									{s.bullets.map((b) => (
										<li key={b}>{b}</li>
									))}
								</ul>
							)}
						</section>
					))}
					<section>
						<h2 className="text-2xl font-bold text-[#23494E] mb-3">יצירת קשר</h2>
						<ul className="space-y-2">
							<li>{business.legalName}</li>
							<li>
								טלפון:{' '}
								<a className="text-[#C68A3B] hover:underline" href={business.phoneHref}>
									{business.phoneDisplay}
								</a>
							</li>
							<li>
								דוא"ל:{' '}
								<a className="text-[#C68A3B] hover:underline" href={`mailto:${business.email}`}>
									{business.email}
								</a>
							</li>
						</ul>
					</section>
					<p className="text-base text-gray-500">
						ראו גם: <Link className="hover:text-[#C68A3B] underline" to="/privacy">מדיניות פרטיות</Link>
						{' · '}
						<Link className="hover:text-[#C68A3B] underline" to="/terms">תנאי שימוש</Link>
						{' · '}
						<Link className="hover:text-[#C68A3B] underline" to="/editorial-policy">מדיניות תוכן</Link>
						{' · '}
						<Link className="hover:text-[#C68A3B] underline" to="/accessibility">הצהרת נגישות</Link>
					</p>
				</div>
			</div>
			<PageFaq faq={pageFaqs[page.slug] ?? []} />
		</>
	);
}
