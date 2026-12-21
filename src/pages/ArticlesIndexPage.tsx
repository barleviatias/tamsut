import PageFaq from '../components/PageFaq';
import { pageFaqs } from '../content/page-faqs';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { serviceIcons } from '../components/serviceIcons';
import { services } from '../content/services';
import { articlePath, articles, articlesForService } from '../content/articles';
import { breadcrumbSchema, officeSchema, faqSchema } from '../content/schema';
import { SITE_URL } from '../config/business';

export default function ArticlesIndexPage() {
	const listSchema = {
		'@context': 'https://schema.org',
		'@type': 'ItemList',
		name: 'מאמרים ומדריכים משפטיים',
		itemListElement: articles.map((a, i) => ({
			'@type': 'ListItem',
			position: i + 1,
			url: `${SITE_URL}${articlePath(a)}`,
			name: a.title,
		})),
	};

	return (
		<>
			<SEO
				title="מאמרים ומדריכים משפטיים בשפה פשוטה | עו״ד תומר תמסות"
				description="מדריכים פשוטים על נהיגה בשכרות, נהיגה בזמן פסילה, פסילות של משרד הרישוי, ועדות רפואיות בביטוח לאומי ובמשרד הביטחון, תאונות, הוצאה לפועל, תביעות קטנות וחוזים."
				keywords="מאמרים משפטיים, מדריך משפטי, עורך דין תעבורה, ועדה רפואית ביטוח לאומי, תביעות קטנות, הוצאה לפועל"
				path="/articles"
				jsonLd={[
					officeSchema,
					listSchema,
					faqSchema(pageFaqs.articles),
					breadcrumbSchema([
						{ name: 'דף הבית', path: '/' },
						{ name: 'מאמרים', path: '/articles' },
					]),
				]}
			/>

			<section className="bg-[#23494E] text-white">
				<div className="container mx-auto px-4 py-12 md:py-16 max-w-4xl">
					<h1 className="text-4xl md:text-5xl font-bold mb-4">מאמרים ומדריכים</h1>
					<p className="text-xl text-gray-200 leading-relaxed">
						תשובות ברורות לשאלות שאנשים שואלים אותי כל יום. בלי מילים מסובכות, בלי
						אותיות קטנות.
					</p>
				</div>
			</section>

			<div className="container mx-auto px-4 py-12 md:py-16 max-w-5xl space-y-14">
				{services.map((s) => {
					const list = articlesForService(s.slug);
					if (list.length === 0) return null;
					const Icon = serviceIcons[s.icon];
					return (
						<section key={s.slug} aria-labelledby={`cat-${s.slug}`}>
							<div className="flex items-center justify-between gap-4 mb-5 flex-wrap">
								<h2
									id={`cat-${s.slug}`}
									className="text-2xl md:text-3xl font-bold text-[#23494E] flex items-center gap-3">
									{Icon && <Icon className="w-8 h-8 text-[#C68A3B]" aria-hidden="true" />}
									{s.navTitle}
								</h2>
								<Link
									to={`/${s.slug}`}
									className="text-[#C68A3B] font-bold hover:underline underline-offset-4">
									לעמוד התחום
								</Link>
							</div>
							<div className="grid md:grid-cols-3 gap-5">
								{list.map((a) => (
									<Link
										key={a.slug}
										to={articlePath(a)}
										className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
										<h3 className="text-xl font-bold text-[#23494E] group-hover:text-[#C68A3B] mb-2 leading-snug">
											{a.title}
										</h3>
										<p className="text-gray-700 leading-relaxed line-clamp-3">{a.summary}</p>
										<span className="mt-auto pt-4 text-[#C68A3B] font-bold">לקריאה</span>
									</Link>
								))}
							</div>
						</section>
					);
				})}
			</div>
			<PageFaq faq={pageFaqs.articles} />
		</>
	);
}
