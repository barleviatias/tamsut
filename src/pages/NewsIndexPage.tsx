import PageFaq from '../components/PageFaq';
import { pageFaqs } from '../content/page-faqs';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { newsPath, newsPosts } from '../content/news';
import { breadcrumbSchema, officeSchema, faqSchema } from '../content/schema';
import { SITE_URL } from '../config/business';

const formatDate = (iso: string) =>
	new Date(iso).toLocaleDateString('he-IL', { day: 'numeric', month: 'long', year: 'numeric' });

export default function NewsIndexPage() {
	const listSchema = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'מה חדש במשפט: סיכומי שבוע',
		itemListElement: newsPosts.map((p, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			url: `${SITE_URL}${newsPath(p)}`,
			name: p.title,
		})),
	};

	return (
		<>
			<SEO
				title="מה חדש במשפט: סיכום שבועי של פסקי דין ועדכונים | עו״ד תומר תמסות"
				description="סיכום שבועי בשפה פשוטה של פסקי דין, החלטות ושינויי חקיקה בתעבורה, ביטוח לאומי, הוצאה לפועל, תביעות קטנות, חוזים, הגנת הפרטיות ופלילי. מה קרה ומה זה אומר עליכם."
				keywords="מה חדש במשפט, פסקי דין חדשים, עדכונים משפטיים, חדשות משפט, פסיקה תעבורה, פסיקה ביטוח לאומי"
				path="/news"
				jsonLd={[
					officeSchema,
					listSchema,
					faqSchema(pageFaqs.news),
					breadcrumbSchema([
						{ name: 'דף הבית', path: '/' },
						{ name: 'מה חדש במשפט', path: '/news' },
					]),
				]}
			/>

			<section className="bg-[#23494E] text-white">
				<div className="container mx-auto px-4 py-12 md:py-16 max-w-4xl">
					<h1 className="text-4xl md:text-5xl font-bold mb-4">מה חדש במשפט</h1>
					<p className="text-xl text-gray-200 leading-relaxed">
						פעם בשבוע: פסקי דין, החלטות ושינויים בחוק שכדאי להכיר, מוסברים בשפה פשוטה. מה קרה, ומה זה
						אומר עליכם.
					</p>
				</div>
			</section>

			<div className="container mx-auto px-4 py-12 md:py-16 max-w-4xl">
				{newsPosts.length === 0 ? (
					<p className="text-xl text-gray-700">הסיכום הראשון יעלה בקרוב.</p>
				) : (
					<ul className="space-y-6">
						{newsPosts.map((p) => (
							<li key={p.slug}>
								<Link
									to={newsPath(p)}
									className="group block bg-white rounded-xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-shadow">
									<p className="text-[#C68A3B] font-bold mb-2">
										{p.period}
										{p.draft && (
											<span className="mr-3 inline-block rounded bg-red-100 px-2 py-0.5 text-sm text-red-800">
												טיוטה, לא מפורסם
											</span>
										)}
									</p>
									<h2 className="text-2xl md:text-3xl font-bold text-[#23494E] group-hover:text-[#C68A3B] mb-3 leading-snug">
										{p.title}
									</h2>
									<ul className="list-disc pr-5 space-y-1 text-lg text-gray-700 marker:text-[#C68A3B]">
										{p.items.map((it) => (
											<li key={it.title}>{it.title}</li>
										))}
									</ul>
									<span className="mt-4 inline-block text-[#C68A3B] font-bold">
										לסיכום המלא · {formatDate(p.published)}
									</span>
								</Link>
							</li>
						))}
					</ul>
				)}
			</div>
			<PageFaq faq={pageFaqs.news} />
		</>
	);
}
