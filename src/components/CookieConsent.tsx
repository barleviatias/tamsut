import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';

const KEY = 'cookie-consent';

type Choice = 'granted' | 'denied';

function applyConsent(choice: Choice) {
	const w = window as unknown as { gtag?: (...args: unknown[]) => void };
	w.gtag?.('consent', 'update', {
		ad_storage: choice,
		ad_user_data: choice,
		ad_personalization: choice,
		analytics_storage: choice,
	});
}

// Cookie banner: asks once, remembers the answer, and updates Google Consent Mode.
// The footer link "הגדרות עוגיות" reopens it.
export default function CookieConsent() {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		let saved: string | null = null;
		try {
			saved = localStorage.getItem(KEY);
		} catch {
			/* storage blocked: ask every visit */
		}
		if (!saved) setOpen(true);
		const reopen = () => setOpen(true);
		window.addEventListener('open-cookie-settings', reopen);
		return () => window.removeEventListener('open-cookie-settings', reopen);
	}, []);

	const choose = (choice: Choice) => {
		try {
			localStorage.setItem(KEY, choice);
		} catch {
			/* ignore */
		}
		applyConsent(choice);
		setOpen(false);
	};

	if (!open) return null;
	return (
		<div
			role="dialog"
			aria-live="polite"
			aria-label="הודעה על שימוש בעוגיות"
			className="fixed inset-x-3 bottom-20 md:bottom-6 md:right-6 md:left-auto md:max-w-md z-[70] rounded-2xl bg-[#23494E] text-white shadow-2xl border border-[#C68A3B]/40 p-5">
			<div className="flex items-start gap-3">
				<Cookie className="w-6 h-6 shrink-0 text-[#C68A3B] mt-0.5" aria-hidden="true" />
				<p className="text-base leading-relaxed text-gray-100">
					האתר משתמש בעוגיות כדי לפעול כראוי, למדוד את השימוש בו ולשפר את הפרסום. אפשר לאשר או לסרב
					לעוגיות שאינן הכרחיות. פרטים ב
					<Link to="/privacy" className="underline text-[#E0B064] hover:text-white">
						מדיניות הפרטיות
					</Link>
					.
				</p>
			</div>
			<div className="flex gap-3 mt-4">
				<button
					type="button"
					onClick={() => choose('granted')}
					className="flex-1 rounded-full bg-[#C68A3B] hover:bg-[#B57A2B] text-white font-bold py-2.5">
					מאשר
				</button>
				<button
					type="button"
					onClick={() => choose('denied')}
					className="flex-1 rounded-full border border-white/40 hover:bg-white/10 text-white font-bold py-2.5">
					רק הכרחיות
				</button>
			</div>
		</div>
	);
}
