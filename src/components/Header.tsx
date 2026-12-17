import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { siteText } from '../config';
import { business } from '../config/business';
import { servicesByCategory } from '../content/services';

const trafficLinks = servicesByCategory('traffic');
const otherLinks = [...servicesByCategory('rights'), ...servicesByCategory('civil')];

function Dropdown({
	label,
	items,
	extra,
}: {
	label: string;
	items: { slug: string; navTitle: string }[];
	extra?: { to: string; label: string };
}) {
	return (
		<div className="relative group">
			<button
				type="button"
				className="flex items-center gap-1 py-2 whitespace-nowrap hover:text-[#C68A3B] transition-colors"
				aria-haspopup="true">
				{label}
				<ChevronDown className="w-4 h-4" aria-hidden="true" />
			</button>
			<div className="absolute right-0 top-full pt-2 hidden group-hover:block group-focus-within:block z-50">
				<ul className="bg-white text-[#23494E] rounded-lg shadow-xl py-2 min-w-[260px] border-t-4 border-[#C68A3B]">
					{items.map((item) => (
						<li key={item.slug}>
							<Link
								to={`/${item.slug}`}
								className="block px-5 py-2.5 hover:bg-[#F8EFE5] hover:text-[#C68A3B] transition-colors">
								{item.navTitle}
							</Link>
						</li>
					))}
					{extra && (
						<li className="border-t border-gray-100 mt-1 pt-1">
							<Link
								to={extra.to}
								className="block px-5 py-2.5 text-sm text-gray-600 hover:text-[#C68A3B]">
								{extra.label}
							</Link>
						</li>
					)}
				</ul>
			</div>
		</div>
	);
}

function Header() {
	const [open, setOpen] = useState(false);
	const location = useLocation();

	useEffect(() => setOpen(false), [location.pathname, location.hash]);

	useEffect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
	}, [open]);

	return (
		<header className="bg-[#23494E] text-white relative z-40">
			<div className="container mx-auto px-4 py-4">
				<div className="flex justify-between items-center gap-2 sm:gap-4">
					<Link to="/" className="flex items-center" aria-label="תומר תמסות, לדף הבית">
						<div className="w-11 h-11 sm:w-16 sm:h-16 shrink-0">
							<img
								src="/assets/images/logo.png"
								alt={siteText.company.logo.alt}
								className="w-full h-full object-contain"
								width="64"
								height="64"
							/>
						</div>
						<div className="mr-2 sm:mr-6">
							<span className="block text-xl sm:text-2xl font-bold font-[DanidinCondensed] whitespace-nowrap">
								{siteText.company.name}
							</span>
							<span className="block text-xs sm:text-sm text-[#8CAE9D] whitespace-nowrap">
								{siteText.company.tagline}
							</span>
						</div>
					</Link>

					<nav
						className="hidden lg:flex items-center gap-5 xl:gap-8 text-base xl:text-[17px] whitespace-nowrap"
						aria-label="ניווט ראשי">
						<Link to="/" className="py-2 hover:text-[#C68A3B] transition-colors">
							דף הבית
						</Link>
						<Link to="/#about" className="py-2 hover:text-[#C68A3B] transition-colors">
							{siteText.navigation.vision}
						</Link>
						<Dropdown
							label="דיני תעבורה"
							items={trafficLinks}
							extra={{ to: '/#services', label: 'כל שירותי התעבורה' }}
						/>
						<Dropdown label="תחומים נוספים" items={otherLinks} />
						<Link to="/about" className="py-2 hover:text-[#C68A3B] transition-colors">
							{siteText.navigation.about}
						</Link>
						<Link to="/articles" className="py-2 hover:text-[#C68A3B] transition-colors">
							מאמרים
						</Link>
						<Link
							to="/#testimonials"
							className="py-2 hover:text-[#C68A3B] transition-colors">
							המלצות
						</Link>
						<a href="#contact" className="py-2 hover:text-[#C68A3B] transition-colors">
							צור קשר
						</a>
					</nav>

					<div className="flex items-center gap-2 sm:gap-3">
						<a
							href={business.phoneHref}
							className="hidden xl:inline-flex items-center gap-2 whitespace-nowrap border border-white/40 text-white px-4 py-2.5 rounded-lg hover:border-[#C68A3B] hover:text-[#C68A3B] transition-colors"
							aria-label={`התקשרו עכשיו ${business.phoneDisplay}`}>
							<Phone className="w-5 h-5" aria-hidden="true" />
							<span dir="ltr">{business.phoneDisplay}</span>
						</a>
						<a
							href="#contact"
							className="inline-block whitespace-nowrap bg-[#C68A3B] text-white text-sm sm:text-base px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg hover:bg-[#B07A2A] transition-colors shadow-lg hover:shadow-xl">
							{siteText.navigation.initialConsult}
						</a>
						<button
							type="button"
							className="lg:hidden p-2 rounded-lg border border-white/30 hover:border-[#C68A3B]"
							onClick={() => setOpen(true)}
							aria-label="פתיחת תפריט"
							aria-expanded={open}
							aria-controls="mobile-menu">
							<Menu className="w-7 h-7" aria-hidden="true" />
						</button>
					</div>
				</div>
			</div>

			{open && (
				<div
					id="mobile-menu"
					className="fixed inset-0 bg-[#23494E] z-50 overflow-y-auto lg:hidden"
					role="dialog"
					aria-modal="true"
					aria-label="תפריט">
					<div className="flex justify-between items-center p-4 border-b border-white/10">
						<span className="text-xl font-bold">תפריט</span>
						<button
							type="button"
							onClick={() => setOpen(false)}
							className="p-2"
							aria-label="סגירת תפריט">
							<X className="w-8 h-8" aria-hidden="true" />
						</button>
					</div>
					<nav className="p-6 pb-28 text-xl" aria-label="ניווט במובייל">
						<Link to="/" className="block py-3 border-b border-white/10">
							דף הבית
						</Link>
						<Link to="/#about" className="block py-3 border-b border-white/10">
							{siteText.navigation.vision}
						</Link>
						<p className="mt-6 mb-2 text-[#C68A3B] font-bold text-lg">דיני תעבורה</p>
						{trafficLinks.map((s) => (
							<Link
								key={s.slug}
								to={`/${s.slug}`}
								className="block py-3 border-b border-white/10">
								{s.navTitle}
							</Link>
						))}
						<p className="mt-6 mb-2 text-[#C68A3B] font-bold text-lg">תחומים נוספים</p>
						{otherLinks.map((s) => (
							<Link
								key={s.slug}
								to={`/${s.slug}`}
								className="block py-3 border-b border-white/10">
								{s.navTitle}
							</Link>
						))}
						<Link to="/about" className="block py-3 border-b border-white/10 mt-6">
							{siteText.navigation.about}
						</Link>
						<Link to="/articles" className="block py-3 border-b border-white/10">
							מאמרים ומדריכים
						</Link>
						<Link to="/#testimonials" className="block py-3 border-b border-white/10">
							המלצות
						</Link>
						<a
							href={business.phoneHref}
							className="mt-8 flex items-center justify-center gap-3 bg-[#C68A3B] rounded-lg py-4 font-bold">
							<Phone className="w-6 h-6" aria-hidden="true" />
							התקשרו עכשיו <span dir="ltr">{business.phoneDisplay}</span>
						</a>
					</nav>
				</div>
			)}
		</header>
	);
}

export default Header;
