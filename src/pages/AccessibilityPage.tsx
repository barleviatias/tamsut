import PageFaq from '../components/PageFaq';
import { pageFaqs } from '../content/page-faqs';
import SEO from '../components/SEO';
import { faqSchema } from '../content/schema';
import { business } from '../config/business';

export default function AccessibilityPage() {
	return (
		<>
			<SEO
				title="הצהרת נגישות | תומר תמסות - משרד עורכי דין"
				description="הצהרת הנגישות של אתר משרד עורכי הדין תומר תמסות: התאמות הנגישות באתר ודרכים לפנות אלינו בנושא נגישות."
				path="/accessibility"
				jsonLd={[faqSchema(pageFaqs.accessibility)]}
			/>
			<div className="container mx-auto px-4 py-14 max-w-3xl">
				<h1 className="text-4xl md:text-5xl font-bold text-[#23494E] mb-8">הצהרת נגישות</h1>
				<div className="bg-white rounded-2xl shadow-sm p-8 md:p-10 space-y-6 text-lg text-gray-800 leading-relaxed">
					<p>
						חשוב לנו שכל אדם יוכל להשתמש באתר בקלות, כולל אנשים עם מוגבלות ואנשים
						מבוגרים. אנחנו פועלים להתאים את האתר לתקנות שוויון זכויות לאנשים עם מוגבלות
						(התאמות נגישות לשירות) ולהנחיות התקן הישראלי 5568 ברמה AA, ככל שהדבר
						אפשרי.
					</p>

					<section>
						<h2 className="text-2xl font-bold text-[#23494E] mb-3">מה עשינו באתר</h2>
						<ul className="list-disc pr-6 space-y-2">
							<li>תפריט נגישות שמאפשר להגדיל טקסט, להגביר ניגודיות, להדגיש קישורים ולעצור אנימציות.</li>
							<li>האתר מותאם לניווט במקלדת, כולל קישור לדילוג ישיר לתוכן.</li>
							<li>מבנה כותרות ברור, ותיאור טקסטואלי לתמונות.</li>
							<li>האתר מותאם לטלפונים ולמסכים בכל גודל.</li>
							<li>כתבנו את התוכן בשפה פשוטה וברורה.</li>
							<li>האתר מכבד את הגדרת המערכת להפחתת תנועה.</li>
						</ul>
					</section>

					<section>
						<h2 className="text-2xl font-bold text-[#23494E] mb-3">אם משהו לא נגיש</h2>
						<p>
							למרות המאמצים, ייתכן שחלק מהתכנים עדיין לא נגישים במלואם. אם נתקלת בבעיה,
							נשמח שתספר לנו ונתקן אותה בהקדם.
						</p>
						<ul className="mt-4 space-y-2">
							<li>
								רכז הנגישות: עו"ד תומר תמסות
							</li>
							<li>
								טלפון:{' '}
								<a href={business.phoneHref} className="text-[#23494E] font-bold underline" dir="ltr">
									{business.phoneDisplay}
								</a>
							</li>
							<li>
								דוא"ל:{' '}
								<a href={`mailto:${business.email}`} className="text-[#23494E] font-bold underline">
									{business.email}
								</a>
							</li>
						</ul>
					</section>

					<p className="text-base text-gray-600">ההצהרה עודכנה בדצמבר 2026.</p>
				</div>
			</div>
			<PageFaq faq={pageFaqs.accessibility} />
		</>
	);
}
