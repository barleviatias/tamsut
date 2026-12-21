import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronLeft, Menu, Phone, X } from 'lucide-react';
import { siteText } from '../config';
import { business } from '../config/business';
import { servicesByCategory, type ServicePage } from '../content/services';
import { serviceIcons } from './serviceIcons';

const trafficLinks = servicesByCategory('traffic');
const rightsLinks = servicesByCategory('rights');
const otherLinks = [...servicesByCategory('criminal'), ...servicesByCategory('civil')];

// Gold underline that grows from the center on hover / when active.
const navLink =
	'relative py-2 transition-colors hover:text-[#E0B36F] after:absolute after:-bottom-0.5 after:right-0 after:left-0 after:h-px after:bg-gradient-to-l after:from-transparent after:via-[#C68A3B] after:to-transparent after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100';

// Small ornament: hairline, gold diamond, hairline.
function Ornament({ className = '' }: { className?: string }) {
	return (
		<span className={`flex items-center gap-2 ${className}`} aria-hidden="true">
			<span className="h-px flex-1 bg-gradient-to-l from-[#C68A3B]/70 to-transparent" />
			<span className="w-1.5 h-1.5 rotate-45 bg-[#C68A3B]" />
			<span className="h-px flex-1 bg-gradient-to-r from-[#C68A3B]/70 to-transparent" />
		</span>
	);
}

function Dropdown({
	label,
	heading,
	items,
	extra,
}: {
	label: string;
	heading: string;
	items: ServicePage[];
	extra?: { to: string; label: string };
}) {
	return (
		<div className="relative group">
			<button
				type="button"
				className={`${navLink} flex items-center gap-1 whitespace-nowrap group-hover:text-[#E0B36F] group-focus-within:text-[#E0B36F]`}
				aria-haspopup="true">
				{label}
				<ChevronDown
					className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
					aria-hidden="true"
				/>
			</button>
			<div className="absolute right-1/2 translate-x-1/2 top-full pt-4 z-50 invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-300">
				<div className="relative">
					<span
						className="absolute -top-1.5 right-1/2 translate-x-1/2 w-3 h-3 rotate-45 bg-[#FBF7F1] border-t border-r border-[#C68A3B]/30"
						aria-hidden="true"
					/>
					<div className="w-[380px] bg-[#FBF7F1] text-[#23494E] rounded-2xl shadow-[0_24px_60px_-12px_rgba(17,38,41,0.45)] ring-1 ring-[#C68A3B]/25 overflow-hidden">
						<div className="h-1 bg-gradient-to-l from-[#E0B36F] via-[#C68A3B] to-[#9C6A28]" />
						<div className="px-6 pt-5 pb-2">
							<p className="text-xs font-bold tracking-[0.25em] text-[#C68A3B] mb-2">{heading}</p>
							<Ornament className="w-24" />
						</div>
						<ul className="p-2">
							{items.map((item) => {
								const Icon = serviceIcons[item.icon];
								return (
									<li key={item.slug}>
										<Link
											to={`/${item.slug}`}
											className="group/item flex items-start gap-4 rounded-xl px-4 py-3 transition-colors hover:bg-white">
											<span className="mt-0.5 flex w-10 h-10 shrink-0 items-center justify-center rounded-full border border-[#C68A3B]/40 bg-white text-[#C68A3B] transition-colors group-hover/item:bg-[#C68A3B] group-hover/item:text-white">
												{Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
											</span>
											<span className="min-w-0 whitespace-normal">
												<span className="block font-bold text-[17px] leading-snug transition-colors group-hover/item:text-[#C68A3B]">
													{item.navTitle}
												</span>
												<span className="text-sm text-gray-500 leading-snug mt-0.5 line-clamp-1">
													{item.cardText}
												</span>
											</span>
										</Link>
									</li>
								);
							})}
						</ul>
						{extra && (
							<Link
								to={extra.to}
								className="flex items-center justify-between border-t border-[#C68A3B]/15 px-6 py-3.5 text-sm font-bold text-[#23494E] hover:text-[#C68A3B] transition-colors">
								{extra.label}
								<ChevronLeft className="w-4 h-4" aria-hidden="true" />
							</Link>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}

function MobileGroup({ title, items }: { title: string; items: ServicePage[] }) {
	return (
		<div className="mt-8">
			<p className="text-[#E0B36F] font-bold text-base tracking-[0.15em] mb-1">{title}</p>
			<Ornament className="w-28 mb-3" />
			<ul>
				{items.map((s) => {
					const Icon = serviceIcons[s.icon];
					return (
						<li key={s.slug}>
							<Link to={`/${s.slug}`} className="flex items-center gap-4 py-3 border-b border-white/10">
								<span className="flex w-10 h-10 shrink-0 items-center justify-center rounded-full border border-[#C68A3B]/50 text-[#E0B36F]">
									{Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
								</span>
								<span className="flex-1">{s.navTitle}</span>
								<ChevronLeft className="w-5 h-5 text-white/40" aria-hidden="true" />
							</Link>
						</li>
					);
				})}
			</ul>
		</div>
	);
}

function Header() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const location = useLocation();

	useEffect(() => setOpen(false), [location.pathname, location.hash]);

	useEffect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
	}, [open]);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<header
			className={`sticky top-0 text-white z-40 transition-all duration-500 ${
				scrolled
					? 'bg-[#1E3F43]/95 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]'
					: 'bg-gradient-to-b from-[#1E3F43] to-[#23494E]'
			}`}>
			<div className={`container mx-auto px-4 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
				<div className="flex justify-between items-center gap-2 sm:gap-4">
					<Link to="/" className="flex items-center group/logo" aria-label="תומר תמסות, לדף הבית">
						<div
							className={`shrink-0 transition-all duration-500 ${
								scrolled ? 'w-10 h-10 sm:w-12 sm:h-12' : 'w-11 h-11 sm:w-16 sm:h-16'
							}`}>
							<img
								src="/assets/images/logo.png"
								alt={siteText.company.logo.alt}
								className="w-full h-full object-contain"
								width="64"
								height="64"
							/>
						</div>
						<div className="mr-2 sm:mr-5 pr-2 sm:pr-5 border-r border-[#C68A3B]/40">
							<span className="block text-xl sm:text-2xl font-bold whitespace-nowrap tracking-wide">
								{siteText.company.name}
							</span>
							<span className="block text-xs sm:text-sm text-[#E0B36F]/90 whitespace-nowrap tracking-[0.2em]">
								{siteText.company.tagline}
							</span>
						</div>
					</Link>

					<nav
						className="hidden lg:flex items-center gap-4 xl:gap-7 text-base xl:text-[17px] whitespace-nowrap"
						aria-label="ניווט ראשי">
						<Link to="/#about" className={` hidden xl:block`}>
							{siteText.navigation.vision}
						</Link>
						<Dropdown
							label="דיני תעבורה"
							heading="דיני תעבורה"
							items={trafficLinks}
							extra={{ to: '/#services', label: 'כל שירותי התעבורה' }}
						/>
						<Dropdown label="ביטוח לאומי" heading='ביטוח לאומי, נכי צה"ל ופיצויים' items={rightsLinks} />
						<Dropdown label="תחומים נוספים" heading="פלילי ומשפט אזרחי" items={otherLinks} />
						<Link to="/about" className={navLink}>
							{siteText.navigation.about}
						</Link>
						<Link to="/articles" className={navLink}>
							מאמרים
						</Link>
						<Link to="/news" className={navLink}>
							מה חדש במשפט
						</Link>
						<Link to="/#testimonials" className={` hidden xl:block`}>
							המלצות
						</Link>
					</nav>

					<div className="flex items-center gap-2 sm:gap-3">
						<a
							href={business.phoneHref}
							className="hidden xl:inline-flex items-center gap-2 whitespace-nowrap border border-[#C68A3B]/60 text-white px-4 py-2.5 rounded-full hover:bg-[#C68A3B]/10 hover:border-[#C68A3B] transition-colors"
							aria-label={`התקשרו עכשיו ${business.phoneDisplay}`}>
							<Phone className="w-4 h-4 text-[#E0B36F]" aria-hidden="true" />
							<span dir="ltr">{business.phoneDisplay}</span>
						</a>
						<a
							href="#contact"
							className="relative overflow-hidden inline-block whitespace-nowrap bg-gradient-to-l from-[#D9A253] via-[#C68A3B] to-[#A8732C] text-white text-sm sm:text-base font-bold px-3 sm:px-6 py-2 sm:py-2.5 rounded-full shadow-[0_8px_20px_-8px_rgba(198,138,59,0.8)] hover:shadow-[0_10px_28px_-6px_rgba(198,138,59,0.9)] transition-shadow before:absolute before:inset-y-0 before:-right-full before:w-1/2 before:bg-gradient-to-l before:from-transparent before:via-white/35 before:to-transparent before:skew-x-[-20deg] hover:before:right-[150%] before:transition-all before:duration-700">
							{siteText.navigation.initialConsult}
						</a>
						<button
							type="button"
							className="lg:hidden p-2 rounded-full border border-[#C68A3B]/50 hover:border-[#C68A3B] text-[#E0B36F]"
							onClick={() => setOpen(true)}
							aria-label="פתיחת תפריט"
							aria-expanded={open}
							aria-controls="mobile-menu">
							<Menu className="w-7 h-7" aria-hidden="true" />
						</button>
					</div>
				</div>
			</div>
			{/* Gold hairline */}
			<div
				className="h-px bg-gradient-to-l from-transparent via-[#C68A3B]/70 to-transparent"
				aria-hidden="true"
			/>

			{open && (
				<div
					id="mobile-menu"
					className="fixed inset-0 bg-gradient-to-b from-[#1E3F43] to-[#173235] z-50 overflow-y-auto lg:hidden"
					role="dialog"
					aria-modal="true"
					aria-label="תפריט">
					<div className="flex justify-between items-center p-4 border-b border-[#C68A3B]/30">
						<span className="text-xl font-bold tracking-wide">{siteText.company.name}</span>
						<button
							type="button"
							onClick={() => setOpen(false)}
							className="p-2 rounded-full border border-[#C68A3B]/50 text-[#E0B36F]"
							aria-label="סגירת תפריט">
							<X className="w-7 h-7" aria-hidden="true" />
						</button>
					</div>
					<nav className="p-6 pb-28 text-xl" aria-label="ניווט במובייל">
						<Link to="/" className="block py-3 border-b border-white/10">
							דף הבית
						</Link>
						<Link to="/#about" className="block py-3 border-b border-white/10">
							{siteText.navigation.vision}
						</Link>
						<MobileGroup title="דיני תעבורה" items={trafficLinks} />
						<MobileGroup title='ביטוח לאומי, נכי צה"ל ופיצויים' items={rightsLinks} />
						<MobileGroup title="פלילי ומשפט אזרחי" items={otherLinks} />
						<div className="mt-8">
							<Link to="/about" className="block py-3 border-b border-white/10">
								{siteText.navigation.about}
							</Link>
							<Link to="/articles" className="block py-3 border-b border-white/10">
								מאמרים ומדריכים
							</Link>
							<Link to="/news" className="block py-3 border-b border-white/10">
								מה חדש במשפט
							</Link>
							<Link to="/#testimonials" className="block py-3 border-b border-white/10">
								המלצות
							</Link>
							<a href="#contact" className="block py-3 border-b border-white/10">
								צור קשר
							</a>
						</div>
						<a
							href={business.phoneHref}
							className="mt-8 flex items-center justify-center gap-3 bg-gradient-to-l from-[#D9A253] via-[#C68A3B] to-[#A8732C] rounded-full py-4 font-bold shadow-lg">
							<Phone className="w-6 h-6" aria-hidden="true" />
							התקשרו עכשיו
						</a>
					</nav>
				</div>
			)}
		</header>
	);
}

export default Header;
