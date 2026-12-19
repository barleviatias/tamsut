import { Link, useParams } from 'react-router-dom';
import NotFoundPage from './NotFoundPage';
import {
	CheckCircle,
	ChevronDown,
	Clock,
	Compass,
	Handshake,
	HelpCircle,
	Info,
	Lightbulb,
	ListChecks,
	MapPin,
	MessageCircle,
	Newspaper,
	Phone,
	Star,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { HeadingIcon } from '../components/HeadingIcon';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { CaseStories } from '../components/CaseStories';
import { serviceCases } from '../content/cases';
import SEO from '../components/SEO';
import GoogleReviewsStrip from '../components/GoogleReviewsStrip';
import AuthorCard from '../components/AuthorCard';
import { serviceIcons } from '../components/serviceIcons';
import { business } from '../config/business';
import { categoryNames, getService } from '../content/services';
import { articlePath, articlesForService } from '../content/articles';
import {
	breadcrumbSchema,
	faqSchema,
	officeSchema,
	serviceSchema,
} from '../content/schema';

export function CallButtons({ dark = false }: { dark?: boolean }) {
	return (
		<div className="flex flex-row gap-3 sm:gap-4">
			<a
				href={business.phoneHref}
				aria-label={`התקשרו לעו"ד תומר תמסות, ${business.phoneDisplay}`}
				className="flex-1 sm:flex-none sm:min-w-[11rem] inline-flex items-center justify-center gap-2.5 bg-[#C68A3B] text-white px-5 sm:px-7 py-3.5 rounded-full text-lg sm:text-xl font-bold hover:bg-[#B07A2A] hover:-translate-y-0.5 transition-all shadow-lg">
				<Phone className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
				התקשרו
			</a>
			<a
				href={business.whatsappLink}
				target="_blank"
				rel="noopener noreferrer"
				aria-label="שליחת הודעה בוואטסאפ"
				className={`flex-1 sm:flex-none sm:min-w-[11rem] inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3.5 rounded-full text-lg sm:text-xl font-bold hover:-translate-y-0.5 transition-all shadow-lg ${
					dark ? 'bg-white text-[#23494E] hover:bg-gray-100' : 'bg-[#23494E] text-white hover:bg-[#1a3739]'
				}`}>
				<WhatsAppIcon className={`w-5 h-5 sm:w-6 sm:h-6 ${dark ? 'text-[#25D366]' : 'text-[#25D366]'}`} />
				וואטסאפ
			</a>
		</div>
	);
}

const sectionIcons: Record<string, LucideIcon> = {
	intro: Lightbulb,
	facts: Info,
	when: Clock,
	help: Handshake,
	steps: ListChecks,
	faq: HelpCircle,
	articles: Newspaper,
	related: Compass,
};

function SectionTitle({ icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
	return (
		<h2 className="text-3xl md:text-4xl font-bold text-[#23494E] mb-6 flex items-center gap-3">
			<HeadingIcon icon={icon} />
			{children}
		</h2>
	);
}

export default function ServicePage() {
	const { slug = '' } = useParams();
	const service = getService(slug);
	if (!service) return <NotFoundPage />;

	const Icon = serviceIcons[service.icon];
	const path = `/${service.slug}`;
	const related = service.related.map(getService).filter(Boolean);
	const serviceArticles = articlesForService(service.slug);

	return (
		<>
			<SEO
				title={service.metaTitle}
				description={service.metaDescription}
				keywords={service.keywords.join(', ')}
				path={path}
				jsonLd={[
					officeSchema,
					serviceSchema(service),
					faqSchema(service.faq),
					breadcrumbSchema([
						{ name: 'דף הבית', path: '/' },
						{ name: service.navTitle, path },
					]),
				]}
			/>

			{/* Hero band */}
			<section className="relative bg-[#23494E] text-white overflow-hidden">
				<div
					className="absolute -top-24 -left-24 w-80 h-80 bg-[#C68A3B]/20 rounded-full blur-3xl"
					aria-hidden="true"
				/>
				<div
					className="absolute -bottom-24 right-1/4 w-80 h-80 bg-[#8CAE9D]/20 rounded-full blur-3xl"
					aria-hidden="true"
				/>
				<div className="container mx-auto px-4 py-12 md:py-20 relative">
					<nav aria-label="פירורי לחם" className="text-sm text-gray-300 mb-6">
						<ol className="flex flex-wrap gap-2">
							<li>
								<Link to="/" className="hover:text-[#C68A3B] underline-offset-4 hover:underline">
									דף הבית
								</Link>
							</li>
							<li aria-hidden="true">/</li>
							<li>{categoryNames[service.category]}</li>
							<li aria-hidden="true">/</li>
							<li aria-current="page" className="text-white">
								{service.navTitle}
							</li>
						</ol>
					</nav>
					<div className="max-w-3xl">
						{Icon && (
							<Icon className="w-14 h-14 text-[#C68A3B] mb-5" aria-hidden="true" />
						)}
						<h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
							{service.h1}
						</h1>
						<p className="text-xl md:text-2xl text-gray-200 leading-relaxed mb-8">
							{service.subtitle}
						</p>
						<CallButtons dark />
						<p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-300">
							<span>ייעוץ ראשוני ללא עלות · {business.hours}</span>
							<a
								href={business.googleProfile}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1 hover:text-white">
								<Star className="w-4 h-4 fill-[#C68A3B] text-[#C68A3B]" aria-hidden="true" />
								{business.googleRating} בגוגל ({business.googleReviewCount} ביקורות)
							</a>
						</p>
					</div>
				</div>
			</section>

			<div className="container mx-auto px-4 py-14 md:py-20 space-y-16 max-w-4xl">
				{/* In plain words */}
				<section aria-labelledby="intro">
					<SectionTitle icon={sectionIcons.intro}>
						<span id="intro">במילים פשוטות</span>
					</SectionTitle>
					<div className="space-y-5 text-xl leading-relaxed text-gray-800">
						{service.intro.map((p, i) => (
							<p key={i}>{p}</p>
						))}
					</div>
				</section>

				{/* Key facts: short, quotable statements */}
				{service.keyFacts && service.keyFacts.length > 0 && (
					<section aria-labelledby="facts" className="bg-[#23494E]/5 rounded-2xl p-8 md:p-10 border border-[#23494E]/10">
						<SectionTitle icon={sectionIcons.facts}>
							<span id="facts">חשוב לדעת</span>
						</SectionTitle>
						<ul className="space-y-4">
							{service.keyFacts.map((fact) => (
								<li key={fact} className="flex items-start gap-3 text-lg md:text-xl text-gray-800 leading-relaxed">
									<span className="mt-2.5 w-2.5 h-2.5 rounded-full bg-[#C68A3B] shrink-0" aria-hidden="true" />
									<span>{fact}</span>
								</li>
							))}
						</ul>
					</section>
				)}

				{/* Connected areas: how this area interacts with related ones */}
				{service.connected && (
					<section aria-labelledby="connected" className="bg-white rounded-2xl shadow-sm p-8 md:p-10">
						<SectionTitle icon={sectionIcons.facts}>
							<span id="connected">{service.connected.title}</span>
						</SectionTitle>
						<div className="space-y-5 text-xl leading-relaxed text-gray-800 mb-8">
							{service.connected.text.map((p, i) => (
								<p key={i}>{p}</p>
							))}
						</div>
						<div className="grid md:grid-cols-2 gap-4">
							{service.connected.links.map(getService).filter(Boolean).map((c) => {
								const CIcon = serviceIcons[c!.icon];
								return (
									<Link
										key={c!.slug}
										to={`/${c!.slug}`}
										className="flex items-start gap-4 bg-[#F8EFE5] rounded-xl p-6 hover:shadow-md transition-shadow">
										{CIcon && <CIcon className="w-8 h-8 text-[#C68A3B] shrink-0" aria-hidden="true" />}
										<span>
											<span className="block text-xl font-bold text-[#23494E] mb-1">{c!.navTitle}</span>
											<span className="block text-gray-700">{c!.cardText}</span>
										</span>
									</Link>
								);
							})}
						</div>
					</section>
				)}

				{/* When to call */}
				<section aria-labelledby="when" className="bg-white rounded-2xl shadow-sm p-8 md:p-10 border-r-4 border-[#C68A3B]">
					<SectionTitle icon={sectionIcons.when}>
						<span id="when">מתי כדאי לפנות אליי?</span>
					</SectionTitle>
					<p className="text-xl text-gray-800 leading-relaxed mb-6 font-bold">
						הכי טוב לפנות כבר בהתחלה. הצעדים הראשונים קובעים הרבה מהתוצאה, ועורך דין לצידך
						מהרגע הראשון חוסך טעויות שקשה לתקן אחר כך.
					</p>
					<ul className="space-y-4">
						{service.whenToCall.map((item) => (
							<li key={item} className="flex items-start gap-3 text-xl text-gray-800">
								<CheckCircle className="w-7 h-7 text-[#C68A3B] shrink-0 mt-0.5" aria-hidden="true" />
								<span>{item}</span>
							</li>
						))}
					</ul>
				</section>

				{/* How I help */}
				<section aria-labelledby="help">
					<SectionTitle icon={sectionIcons.help}>
						<span id="help">איך אני עוזר לך</span>
					</SectionTitle>
					<ul className="grid md:grid-cols-2 gap-4">
						{service.howIHelp.map((item) => (
							<li key={item} className="bg-white rounded-xl p-6 shadow-sm text-lg text-gray-800 leading-relaxed">
								{item}
							</li>
						))}
					</ul>
				</section>

				{/* Steps */}
				<section aria-labelledby="steps">
					<SectionTitle icon={sectionIcons.steps}>
						<span id="steps">מה עושים עכשיו? {service.steps.length} צעדים פשוטים</span>
					</SectionTitle>
					<ol className="space-y-5">
						{service.steps.map((step, i) => (
							<li key={step.title} className="flex gap-5 items-start bg-white rounded-xl p-6 shadow-sm">
								<span
									className="shrink-0 w-12 h-12 rounded-full bg-[#23494E] text-white text-2xl font-bold flex items-center justify-center"
									aria-hidden="true">
									{i + 1}
								</span>
								<div>
									<h3 className="text-2xl font-bold text-[#23494E] mb-1">
										<span className="sr-only">צעד {i + 1}: </span>
										{step.title}
									</h3>
									<p className="text-lg text-gray-700 leading-relaxed">{step.text}</p>
								</div>
							</li>
						))}
					</ol>
				</section>

				{/* Mid CTA */}
				<section className="bg-[#23494E] text-white rounded-2xl p-8 md:p-12 text-center">
					<p className="text-2xl md:text-3xl font-bold mb-2">רוצה לדבר עכשיו?</p>
					<p className="text-lg text-gray-200 mb-8">
						שיחת ייעוץ ראשונית ללא עלות וללא התחייבות. זמינות מלאה 24/7.
					</p>
					<div className="flex justify-center">
						<CallButtons dark />
					</div>
				</section>

				{/* Local service area (GEO) */}
				<section aria-labelledby="area" className="bg-white rounded-2xl shadow-sm p-8 md:p-10 flex gap-5 items-start">
					<MapPin className="w-10 h-10 text-[#C68A3B] shrink-0" aria-hidden="true" />
					<div>
						<h2 id="area" className="text-2xl md:text-3xl font-bold text-[#23494E] mb-3">
							שירות בפריסה ארצית
						</h2>
						<p className="text-lg text-gray-800 leading-relaxed">
							עורך דין {service.localPhrase ?? service.navTitle} בפריסה ארצית, בכל בתי המשפט
							והוועדות. זמין 24/7 בטלפון ובוואטסאפ, כל ימות השבוע.
						</p>
					</div>
				</section>

				<CaseStories cases={serviceCases[service.slug]} />

				<AuthorCard />

				<GoogleReviewsStrip />

				{/* FAQ */}
				<section aria-labelledby="faq">
					<SectionTitle icon={sectionIcons.faq}>
						<span id="faq">שאלות נפוצות</span>
					</SectionTitle>
					<div className="space-y-4">
						{service.faq.map((f) => (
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

				{/* Articles on this topic */}
				{serviceArticles.length > 0 && (
					<section aria-labelledby="articles">
						<SectionTitle icon={sectionIcons.articles}>
							<span id="articles">מאמרים בנושא</span>
						</SectionTitle>
						<div className="grid md:grid-cols-3 gap-5">
							{serviceArticles.map((a) => (
								<Link
									key={a.slug}
									to={articlePath(a)}
									className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow flex flex-col">
									<h3 className="text-xl font-bold text-[#23494E] group-hover:text-[#C68A3B] mb-2 leading-snug">
										{a.title}
									</h3>
									<span className="mt-auto pt-3 text-[#C68A3B] font-bold">לקריאה</span>
								</Link>
							))}
						</div>
					</section>
				)}

				{/* Related */}
				{related.length > 0 && (
					<section aria-labelledby="related">
						<SectionTitle icon={sectionIcons.related}>
							<span id="related">אולי יעניין אותך גם</span>
						</SectionTitle>
						<div className="grid md:grid-cols-2 gap-5">
							{related.map((r) => {
								const RIcon = serviceIcons[r!.icon];
								return (
									<Link
										key={r!.slug}
										to={`/${r!.slug}`}
										className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow flex gap-4 items-start">
										{RIcon && <RIcon className="w-10 h-10 text-[#C68A3B] shrink-0" aria-hidden="true" />}
										<div>
											<h3 className="text-xl font-bold text-[#23494E] group-hover:text-[#C68A3B] mb-1">
												{r!.navTitle}
											</h3>
											<p className="text-gray-700">{r!.cardText}</p>
										</div>
									</Link>
								);
							})}
						</div>
					</section>
				)}

				<p className="text-sm text-gray-500">
					המידע בעמוד זה הוא כללי, ואינו מחליף ייעוץ משפטי אישי. כל מקרה נבדק לפי
					הנסיבות שלו.
				</p>
			</div>
		</>
	);
}
