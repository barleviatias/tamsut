import { Link } from 'react-router-dom';
import { areas } from '../content/areas';
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { business } from '../config/business';
import { servicesByCategory } from '../content/services';

export default function Footer() {
	const traffic = servicesByCategory('traffic');
	const other = [...servicesByCategory('rights'), ...servicesByCategory('criminal'), ...servicesByCategory('civil')];

	return (
		<footer className="bg-[#23494E] text-white pt-12 pb-28 md:pb-10">
			<div className="container mx-auto px-4">
				<div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
					<div>
						<img
							src="/assets/images/logo.png"
							alt="תומר תמסות - משרד עורכי דין"
							className="w-28 mb-4"
							width="112"
							height="77"
							loading="lazy"
						/>
						<p className="text-lg font-bold text-[#C68A3B] mb-2">"{business.motto}"</p>
						<p className="text-gray-200 leading-relaxed">
							עו"ד תומר תמסות, תובע משטרתי לשעבר. ייצוג אישי, שקוף ומקצועי בצפון ובכל
							הארץ.
						</p>
					</div>

					<nav aria-label="דיני תעבורה">
						<h2 className="text-lg font-bold text-[#C68A3B] mb-4">דיני תעבורה</h2>
						<ul className="space-y-2">
							{traffic.map((s) => (
								<li key={s.slug}>
									<Link to={`/${s.slug}`} className="hover:text-[#C68A3B] transition-colors">
										{s.navTitle}
									</Link>
								</li>
							))}
							{areas.map((a) => (
								<li key={a.slug}>
									<Link to={`/${a.slug}`} className="hover:text-[#C68A3B] transition-colors">
										{a.navTitle}
									</Link>
								</li>
							))}
							<li>
								<Link to="/#services" className="hover:text-[#C68A3B] transition-colors">
									כל שירותי התעבורה
								</Link>
							</li>
						</ul>
					</nav>

					<nav aria-label="תחומים נוספים">
						<h2 className="text-lg font-bold text-[#C68A3B] mb-4">תחומים נוספים</h2>
						<ul className="space-y-2">
							{other.map((s) => (
								<li key={s.slug}>
									<Link to={`/${s.slug}`} className="hover:text-[#C68A3B] transition-colors">
										{s.navTitle}
									</Link>
								</li>
							))}
							<li>
								<Link to="/articles" className="hover:text-[#C68A3B] transition-colors font-bold">
									מאמרים ומדריכים
								</Link>
							</li>
							<li>
								<Link to="/news" className="hover:text-[#C68A3B] transition-colors font-bold">
									מה חדש במשפט
								</Link>
							</li>
						</ul>
					</nav>

					<div>
						<h2 className="text-lg font-bold text-[#C68A3B] mb-4">יצירת קשר</h2>
						<ul className="space-y-3">
							<li>
								<a href={business.phoneHref} className="flex items-center gap-3 hover:text-[#C68A3B]">
									<Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
									<span dir="ltr">{business.phoneDisplay}</span>
								</a>
							</li>
							<li>
								<a
									href={business.whatsappLink}
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-3 hover:text-[#C68A3B]">
									<MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
									וואטסאפ
								</a>
							</li>
							<li>
								<a href={`mailto:${business.email}`} className="flex items-center gap-3 hover:text-[#C68A3B]">
									<Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
									{business.email}
								</a>
							</li>
							<li className="flex items-center gap-3">
								<Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
								{business.hours}
							</li>
							<li className="flex items-start gap-3">
								<MapPin className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
								<span>
									יקנעם, חיפה והצפון.
									<br />
									שירות בפריסה ארצית.
								</span>
							</li>
							<li>
								<a
									href={business.instagram}
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-3 hover:text-[#C68A3B]">
									<Instagram className="w-5 h-5 shrink-0" aria-hidden="true" />
									אינסטגרם
								</a>
							</li>
							<li>
								<a
									href={business.googleProfile}
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-3 hover:text-[#C68A3B]">
									<Star className="w-5 h-5 shrink-0 text-[#C68A3B] fill-[#C68A3B]" aria-hidden="true" />
									{business.googleRating} מתוך 5 · {business.googleReviewCount} ביקורות בגוגל
								</a>
							</li>
						</ul>
					</div>
				</div>

				<p className="mt-10 max-w-2xl mx-auto text-center text-gray-200">
					אנו מתחייבים לשמירה על פרטיותך ולשקיפות מלאה לאורך כל התהליך. המשרד שלנו
					דוגל במקצועיות, אמינות ושירות אישי לכל לקוח.
				</p>
				<div className="border-t border-white/15 mt-6 pt-6 flex flex-col md:flex-row gap-4 justify-between items-center text-sm text-gray-300">
					<p>© {new Date().getFullYear()} כל הזכויות שמורות למשרד עו"ד תומר תמסות</p>
					<div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
						<Link to="/about" className="hover:text-[#C68A3B]">
							אודות
						</Link>
						<Link to="/accessibility" className="hover:text-[#C68A3B]">
							הצהרת נגישות
						</Link>
						<Link to="/sitemap" className="hover:text-[#C68A3B]">
							מפת האתר
						</Link>
						<Link to="/privacy" className="hover:text-[#C68A3B]">
							מדיניות פרטיות
						</Link>
						<Link to="/terms" className="hover:text-[#C68A3B]">
							תנאי שימוש
						</Link>
						<Link to="/editorial-policy" className="hover:text-[#C68A3B]">
							מדיניות תוכן
						</Link>
						<button
							type="button"
							onClick={() => window.dispatchEvent(new Event('open-cookie-settings'))}
							className="hover:text-[#C68A3B]">
							הגדרות עוגיות
						</button>
					</div>
				</div>
				<p className="text-xs text-gray-400 mt-4 text-center md:text-right">
					המידע באתר הוא כללי ואינו מהווה ייעוץ משפטי או תחליף לו. כל מקרה נבחן לפי
					נסיבותיו.
				</p>
			</div>
		</footer>
	);
}
