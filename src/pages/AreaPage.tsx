import { Link } from 'react-router-dom';
import { Phone, MapPin, Gavel, FileText, ShieldCheck, HelpCircle, Car } from 'lucide-react';
import SEO from '../components/SEO';
import AuthorCard from '../components/AuthorCard';
import GoogleReviewsStrip from '../components/GoogleReviewsStrip';
import { HeadingIcon } from '../components/HeadingIcon';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { business, SITE_URL } from '../config/business';
import { getArea, trafficTopics } from '../content/areas';
import { servicesByCategory } from '../content/services';
import { breadcrumbSchema, faqSchema, officeSchema } from '../content/schema';
import NotFoundPage from './NotFoundPage';

function Buttons() {
	return (
		<div className="flex flex-wrap gap-3">
			<a
				href={business.phoneHref}
				aria-label={`התקשרו ${business.phoneDisplay}`}
				className="inline-flex items-center gap-2 rounded-full bg-[#C68A3B] text-white px-7 py-3 font-bold hover:bg-[#B57A2B]">
				<Phone className="w-5 h-5" aria-hidden="true" />
				התקשרו
			</a>
			<a
				href={business.whatsappLink}
				target="_blank"
				rel="noopener noreferrer"
				className="inline-flex items-center gap-2 rounded-full bg-white text-[#23494E] px-7 py-3 font-bold hover:bg-gray-100">
				<WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
				וואטסאפ
			</a>
		</div>
	);
}

function Block({ icon, title, children }: { icon: Parameters<typeof HeadingIcon>[0]['icon']; title: string; children: React.ReactNode }) {
	return (
		<section className="mb-12">
			<h2 className="flex items-center gap-3 text-2xl md:text-3xl font-bold text-[#23494E] mb-5">
				<HeadingIcon icon={icon} />
				{title}
			</h2>
			<div className="space-y-4 text-lg text-gray-800 leading-relaxed">{children}</div>
		</section>
	);
}

export default function AreaPage({ slug }: { slug: string }) {
	const area = getArea(slug);
	if (!area) return <NotFoundPage />;
	const path = `/${area.slug}`;
	const localOffice = {
		...officeSchema,
		'@id': `${SITE_URL}${path}#office`,
		url: `${SITE_URL}${path}`,
		areaServed: area.places.map((name) => ({ '@type': 'City', name })),
	};
	return (
		<>
			<SEO
				title={area.metaTitle}
				description={area.metaDescription}
				keywords={area.keywords.join(', ')}
				path={path}
				jsonLd={[
					localOffice,
					breadcrumbSchema([
						{ name: 'דף הבית', path: '/' },
						{ name: area.navTitle, path },
					]),
					faqSchema(area.faq),
				]}
			/>
			<section className="bg-[#23494E] text-white">
				<div className="container mx-auto px-4 py-14 max-w-4xl">
					<nav aria-label="פירורי לחם" className="text-sm text-gray-300 mb-4">
						<Link to="/" className="hover:text-[#C68A3B]">
							דף הבית
						</Link>{' '}
						/ <span>{area.navTitle}</span>
					</nav>
					<h1 className="text-4xl md:text-5xl font-bold mb-6">{area.h1}</h1>
					{area.intro.map((p) => (
						<p key={p} className="text-xl text-gray-200 leading-relaxed mb-4">
							{p}
						</p>
					))}
					<p className="flex items-start gap-2 text-gray-300 mb-8">
						<MapPin className="w-5 h-5 shrink-0 mt-1 text-[#C68A3B]" aria-hidden="true" />
						{area.places.join(' · ')}
					</p>
					<Buttons />
				</div>
			</section>

			<div className="container mx-auto px-4 py-14 max-w-4xl">
				<Block icon={Car} title="במה אני מטפל">
					<p>{trafficTopics}.</p>
					<ul className="grid sm:grid-cols-2 gap-3 not-prose">
						{servicesByCategory('traffic').map((s) => (
							<li key={s.slug}>
								<Link
									to={`/${s.slug}`}
									className="block rounded-xl bg-white p-4 shadow-sm font-bold text-[#23494E] hover:text-[#C68A3B] hover:shadow-md transition">
									{s.navTitle}
								</Link>
							</li>
						))}
					</ul>
				</Block>

				<Block icon={Gavel} title="בתי המשפט לתעבורה באזור">
					{area.courts.map((p) => (
						<p key={p}>{p}</p>
					))}
				</Block>

				<Block icon={FileText} title="משרד הרישוי והמרב״ד">
					{area.licensing.map((p) => (
						<p key={p}>{p}</p>
					))}
				</Block>

				<Block icon={ShieldCheck} title="למה לפנות אליי">
					<ul className="list-disc pr-6 space-y-2 marker:text-[#C68A3B]">
						{area.why.map((w) => (
							<li key={w}>{w}</li>
						))}
					</ul>
				</Block>

				<Block icon={HelpCircle} title="שאלות נפוצות">
					{area.faq.map((f) => (
						<details key={f.q} className="bg-white rounded-xl p-5 shadow-sm">
							<summary className="font-bold text-[#23494E] cursor-pointer">{f.q}</summary>
							<p className="mt-3">{f.a}</p>
						</details>
					))}
				</Block>

				<section className="rounded-2xl bg-[#23494E] text-white p-8 mb-12">
					<h2 className="text-2xl font-bold mb-3">הכי טוב לפנות כבר בהתחלה</h2>
					<p className="text-gray-200 mb-6">שיחת ייעוץ ראשונית ללא עלות וללא התחייבות. זמינות מלאה 24/7.</p>
					<Buttons />
				</section>

				<AuthorCard />
				<GoogleReviewsStrip />
			</div>
		</>
	);
}
