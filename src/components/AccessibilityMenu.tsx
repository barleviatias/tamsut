import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, X } from 'lucide-react';

interface A11ySettings {
	fontStep: number; // 0..3
	contrast: boolean;
	links: boolean;
	noMotion: boolean;
}

const DEFAULTS: A11ySettings = { fontStep: 0, contrast: false, links: false, noMotion: false };
const STORAGE_KEY = 'a11y-settings';
const FONT_SIZES = ['100%', '112.5%', '125%', '140%'];

function apply(s: A11ySettings) {
	const root = document.documentElement;
	root.style.fontSize = FONT_SIZES[s.fontStep];
	root.classList.toggle('a11y-contrast', s.contrast);
	root.classList.toggle('a11y-links', s.links);
	root.classList.toggle('a11y-no-motion', s.noMotion);
}

export default function AccessibilityMenu() {
	const [open, setOpen] = useState(false);
	const [s, setS] = useState<A11ySettings>(DEFAULTS);

	useEffect(() => {
		try {
			const saved = localStorage.getItem(STORAGE_KEY);
			if (saved) setS({ ...DEFAULTS, ...JSON.parse(saved) });
		} catch {
			/* ignore */
		}
	}, []);

	useEffect(() => {
		apply(s);
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
		} catch {
			/* ignore */
		}
	}, [s]);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open]);

	const btn =
		'w-full text-right px-4 py-3 rounded-lg border-2 transition-colors font-medium';
	const on = 'border-[#C68A3B] bg-[#C68A3B]/10 text-[#23494E]';
	const off = 'border-gray-200 hover:border-[#C68A3B] text-gray-800';

	return (
		<>
			<button
				type="button"
				onClick={() => setOpen((o) => !o)}
				className="fixed left-4 bottom-20 md:bottom-8 z-50 bg-[#23494E] text-white p-3 rounded-full shadow-lg border-2 border-white hover:bg-[#1a363a]"
				aria-label="תפריט נגישות"
				aria-expanded={open}
				aria-controls="a11y-panel">
				<Accessibility className="w-7 h-7" aria-hidden="true" />
			</button>

			{open && (
				<div
					id="a11y-panel"
					role="dialog"
					aria-label="הגדרות נגישות"
					className="fixed left-4 bottom-36 md:bottom-24 z-50 bg-white rounded-xl shadow-2xl p-5 w-[min(92vw,320px)] border-t-4 border-[#C68A3B]">
					<div className="flex justify-between items-center mb-4">
						<h2 className="text-xl font-bold text-[#23494E]">נגישות</h2>
						<button type="button" onClick={() => setOpen(false)} aria-label="סגירה">
							<X className="w-6 h-6 text-gray-600" aria-hidden="true" />
						</button>
					</div>

					<p className="text-gray-700 mb-2 font-medium">גודל טקסט</p>
					<div className="grid grid-cols-2 gap-2 mb-4">
						<button
							type="button"
							className={`${btn} ${off} text-center`}
							onClick={() => setS({ ...s, fontStep: Math.min(3, s.fontStep + 1) })}
							aria-label="הגדלת טקסט">
							A+ הגדלה
						</button>
						<button
							type="button"
							className={`${btn} ${off} text-center`}
							onClick={() => setS({ ...s, fontStep: Math.max(0, s.fontStep - 1) })}
							aria-label="הקטנת טקסט">
							A- הקטנה
						</button>
					</div>

					<div className="space-y-2">
						<button
							type="button"
							aria-pressed={s.contrast}
							className={`${btn} ${s.contrast ? on : off}`}
							onClick={() => setS({ ...s, contrast: !s.contrast })}>
							ניגודיות גבוהה
						</button>
						<button
							type="button"
							aria-pressed={s.links}
							className={`${btn} ${s.links ? on : off}`}
							onClick={() => setS({ ...s, links: !s.links })}>
							הדגשת קישורים
						</button>
						<button
							type="button"
							aria-pressed={s.noMotion}
							className={`${btn} ${s.noMotion ? on : off}`}
							onClick={() => setS({ ...s, noMotion: !s.noMotion })}>
							עצירת אנימציות
						</button>
						<button
							type="button"
							className={`${btn} ${off}`}
							onClick={() => setS(DEFAULTS)}>
							איפוס הגדרות
						</button>
					</div>

					<Link
						to="/accessibility"
						onClick={() => setOpen(false)}
						className="block mt-4 text-[#23494E] underline font-medium">
						להצהרת הנגישות
					</Link>
				</div>
			)}
		</>
	);
}
