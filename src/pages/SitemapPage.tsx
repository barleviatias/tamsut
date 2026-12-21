import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { services } from '../content/services';
import { articlePath, articlesForService } from '../content/articles';
import { breadcrumbSchema } from '../content/schema';
import { areas } from '../content/areas';

// Human-readable site map: every page on the site, grouped by practice area.
export default function SitemapPage() {
	const groups: [string, string][] = [
		['traffic', 'דיני תעבורה'],
		['rights', 'ביטוח לאומי, נכי צה"ל ופיצויים'],
		['criminal', 'משפט פלילי'],
		['civil', 'משפט אזרחי והגנת הפרטיות'],
	];
	return (
		<>
			<SEO
				title="מפת האתר | עו״ד תומר תמסות - משרד עורכי דין"
				description="כל הדפים והמאמרים באתר של עו״ד תומר תמסות, לפי תחומים: תעבורה, ביטוח לאומי, נכי צה״ל ופיצויים, פלילי, הוצאה לפועל, תביעות קטנות, חוזים והגנת הפרטיות."
				path="/sitemap"
				jsonLd={[breadcrumbSchema([{ name: 'דף הבית', path: '/' }, { name: 'מפת האתר', path: '/sitemap' }])]}
			/>
			<section className="container mx-auto px-4 py-16 max-w-5xl">
				<h1 className="text-4xl font-bold text-[#23494E] mb-10">מפת האתר</h1>
				<ul className="flex flex-wrap gap-x-8 gap-y-2 mb-12 text-lg">
					<li><Link className="hover:text-[#C68A3B]" to="/">דף הבית</Link></li>
					<li><Link className="hover:text-[#C68A3B]" to="/about">אודות</Link></li>
					<li><Link className="hover:text-[#C68A3B]" to="/articles">כל המאמרים</Link></li>
					<li><Link className="hover:text-[#C68A3B]" to="/news">מה חדש במשפט</Link></li>
					<li><Link className="hover:text-[#C68A3B]" to="/accessibility">הצהרת נגישות</Link></li>
					<li><Link className="hover:text-[#C68A3B]" to="/privacy">מדיניות פרטיות</Link></li>
					<li><Link className="hover:text-[#C68A3B]" to="/terms">תנאי שימוש</Link></li>
					<li><Link className="hover:text-[#C68A3B]" to="/editorial-policy">מדיניות תוכן</Link></li>
				</ul>
				<div className="mb-12">
					<h2 className="text-2xl font-bold text-[#C68A3B] mb-4">לפי אזור</h2>
					<ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg">
						{areas.map((a) => (
							<li key={a.slug}><Link className="hover:text-[#C68A3B]" to={`/${a.slug}`}>{a.navTitle}</Link></li>
						))}
					</ul>
				</div>
				{groups.map(([cat, label]) => (
					<div key={cat} className="mb-12">
						<h2 className="text-2xl font-bold text-[#C68A3B] mb-6">{label}</h2>
						<div className="grid md:grid-cols-2 gap-8">
							{services
								.filter((s) => s.category === cat)
								.map((s) => (
									<div key={s.slug}>
										<h3 className="text-xl font-bold text-[#23494E] mb-2">
											<Link className="hover:text-[#C68A3B]" to={`/${s.slug}`}>{s.h1}</Link>
										</h3>
										<ul className="space-y-1 pr-4 list-disc marker:text-[#C68A3B]">
											{articlesForService(s.slug).map((a) => (
												<li key={a.slug}>
													<Link className="hover:text-[#C68A3B]" to={articlePath(a)}>{a.title}</Link>
												</li>
											))}
										</ul>
									</div>
								))}
						</div>
					</div>
				))}
			</section>
		</>
	);
}
