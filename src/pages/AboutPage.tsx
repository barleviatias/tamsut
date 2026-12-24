import PageFaq from '../components/PageFaq';
import { pageFaqs } from '../content/page-faqs';
import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap, Heart, Search, Shield, Scale } from 'lucide-react';
import SEO from '../components/SEO';
import { CallButtons } from './ServicePage';
import { business } from '../config/business';
import { services } from '../content/services';
import { breadcrumbSchema, officeSchema, personSchema, faqSchema } from '../content/schema';

const journey = [
	{
		icon: Shield,
		title: 'המשטרה הצבאית',
		text: 'שירתתי כחוקר-בוחן תאונות דרכים וכרכז מודיעין. שם למדתי לקרוא זירת תאונה, לבדוק ראיות ולשים לב לפרטים הקטנים.',
	},
	{
		icon: GraduationCap,
		title: 'לימודי משפטים',
		text: 'סיימתי תואר במשפטים, והוסמכתי כעורך דין בלשכת עורכי הדין.',
	},
	{
		icon: Scale,
		title: 'תובע משטרתי לתעבורה',
		text: 'ישבתי בצד של התביעה ועבדתי מול בתי המשפט לתעבורה. אני מכיר את הנהלים, את השיקולים של התביעה ואת המקומות שבהם נופלות טעויות.',
	},
	{
		icon: Briefcase,
		title: 'המשרד שלי',
		text: 'היום אני מייצג את הצד השני: נהגים, נפגעים ואנשים שזקוקים למישהו שיעמוד לצידם, בצפון ובכל הארץ.',
	},
];

export default function AboutPage() {
	return (
		<>
			<SEO
				title='אודות עו"ד תומר תמסות | קודם כל בן אדם, אחר כך עורך דין'
				description='עו"ד תומר תמסות: יוצא המשטרה הצבאית, חוקר-בוחן תאונות דרכים ותובע משטרתי לתעבורה לשעבר. מכיר את שני הצדדים, ומלווה כל לקוח באופן אישי. 050-7282-180.'
				keywords='תומר תמסות, עורך דין תומר תמסות, עורך דין תעבורה יקנעם, תובע משטרתי לשעבר, עורך דין בצפון'
				path="/about"
				type="profile"
				jsonLd={[
					personSchema,
					officeSchema,
					faqSchema(pageFaqs.about),
					breadcrumbSchema([
						{ name: 'דף הבית', path: '/' },
						{ name: 'אודות', path: '/about' },
					]),
				]}
			/>

			<section className="bg-[#23494E] text-white">
				<div className="container mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
					<div>
						<p className="text-[#C68A3B] font-bold text-lg mb-3">אודות</p>
						<h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
							עו"ד תומר תמסות
						</h1>
						<p className="text-2xl md:text-3xl text-[#C68A3B] font-bold mb-6">
							"{business.motto}"
						</p>
						<p className="text-xl text-gray-200 leading-relaxed">
							אני מיקנעם, ועובד בחיפה, בצפון ובפריסה ארצית. לפני שאני עורך דין, אני בן אדם. כל מי שמגיע אליי מקבל
							ממני כבוד, הקשבה והסבר ברור, בלי קשר למה שהביא אותו אליי.
						</p>
					</div>
					<img
						src="/assets/images/tomer-800.webp"
						srcSet="/assets/images/tomer-400.webp 400w, /assets/images/tomer-800.webp 800w"
						sizes="(min-width: 768px) 448px, 100vw"
						fetchPriority="high"
						decoding="async"
						alt='עו"ד תומר תמסות'
						className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
						width="600"
						height="800"
					/>
				</div>
			</section>

			<div className="container mx-auto px-4 py-16 max-w-4xl space-y-16">
				<section aria-labelledby="journey">
					<h2 id="journey" className="text-3xl md:text-4xl font-bold text-[#23494E] mb-8">
						הדרך שלי
					</h2>
					<ol className="relative border-r-2 border-[#C68A3B]/40 space-y-10 pr-8">
						{journey.map((step) => (
							<li key={step.title} className="relative">
								<span className="absolute -right-[3.1rem] top-0 w-11 h-11 rounded-full bg-[#23494E] flex items-center justify-center">
									<step.icon className="w-6 h-6 text-[#C68A3B]" aria-hidden="true" />
								</span>
								<h3 className="text-2xl font-bold text-[#23494E] mb-2">{step.title}</h3>
								<p className="text-lg text-gray-700 leading-relaxed">{step.text}</p>
							</li>
						))}
					</ol>
				</section>

				<section aria-labelledby="sides" className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border-r-4 border-[#C68A3B]">
					<h2 id="sides" className="text-3xl font-bold text-[#23494E] mb-4 flex items-center gap-3">
						<Search className="w-8 h-8 text-[#C68A3B]" aria-hidden="true" />
						למה זה חשוב לך?
					</h2>
					<p className="text-xl text-gray-800 leading-relaxed">
						מי שהיה תובע יודע איך התביעה חושבת. אני יודע מה בודקים, איפה נופלות טעויות
						ומתי יש מקום למשא ומתן. את הידע הזה אני מביא היום לטובת הלקוחות שלי.
					</p>
				</section>

				<section aria-labelledby="values">
					<h2 id="values" className="text-3xl font-bold text-[#23494E] mb-6 flex items-center gap-3">
						<Heart className="w-8 h-8 text-[#C68A3B]" aria-hidden="true" />
						איך אני עובד
					</h2>
					<ul className="grid sm:grid-cols-2 gap-4 text-lg">
						{[
							['זמינות', 'אני זמין 24/7. גם בערב, גם בסוף שבוע.'],
							['שקיפות', 'אני אומר לך את האמת על הסיכויים, גם כשהיא לא נעימה.'],
							['שפה פשוטה', 'בלי מילים משפטיות מסובכות. תבין כל שלב.'],
							['יחס אישי', 'אתה מדבר איתי, לא עם מזכירה ולא עם מתמחה.'],
						].map(([t, d]) => (
							<li key={t} className="bg-white rounded-xl p-6 shadow-sm">
								<p className="font-bold text-[#23494E] text-xl mb-1">{t}</p>
								<p className="text-gray-700">{d}</p>
							</li>
						))}
					</ul>
				</section>

				<section aria-labelledby="areas">
					<h2 id="areas" className="text-3xl font-bold text-[#23494E] mb-6">
						התחומים שאני מטפל בהם
					</h2>
					<ul className="flex flex-wrap gap-3">
						{services.map((s) => (
							<li key={s.slug}>
								<Link
									to={`/${s.slug}`}
									className="inline-block bg-white border-2 border-[#23494E]/15 hover:border-[#C68A3B] rounded-full px-5 py-2.5 text-lg text-[#23494E] transition-colors">
									{s.navTitle}
								</Link>
							</li>
						))}
					</ul>
					<p className="mt-6 text-lg text-gray-700">
						הבית שלי ביקנעם, חיפה והצפון: הקריות, העמקים, הגליל ועד חדרה.
						ואני נותן שירות בפריסה ארצית, בכל בית משפט ובכל ועדה.
					</p>
				</section>

				<section className="bg-[#23494E] text-white rounded-2xl p-8 md:p-12 text-center">
					<p className="text-2xl md:text-3xl font-bold mb-8">בוא נדבר. השיחה הראשונה עליי.</p>
					<div className="flex justify-center">
						<CallButtons dark />
					</div>
				</section>
			</div>
			<PageFaq faq={pageFaqs.about} />
		</>
	);
}
