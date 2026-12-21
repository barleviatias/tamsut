import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

// Gold "back to top" button with a ring that fills as the page is read.
// Desktop only: on phones the bottom call bar already takes that space.
export default function BackToTop() {
	const [progress, setProgress] = useState(0);

	useEffect(() => {
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			setProgress(max > 0 ? window.scrollY / max : 0);
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	}, []);

	const visible = progress > 0.12;
	const r = 22;
	const c = 2 * Math.PI * r;

	return (
		<button
			type="button"
			onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
			aria-label="חזרה לראש העמוד"
			tabIndex={visible ? 0 : -1}
			className={`hidden md:flex fixed left-4 bottom-24 z-40 w-14 h-14 items-center justify-center rounded-full bg-white text-[#23494E] shadow-xl hover:text-[#C68A3B] transition-all duration-500 ${
				visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
			}`}>
			<svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
				<circle cx="28" cy="28" r={r} fill="none" stroke="#C68A3B" strokeOpacity="0.15" strokeWidth="3" />
				<circle
					cx="28"
					cy="28"
					r={r}
					fill="none"
					stroke="#C68A3B"
					strokeWidth="3"
					strokeLinecap="round"
					strokeDasharray={c}
					strokeDashoffset={c * (1 - progress)}
				/>
			</svg>
			<ArrowUp className="w-5 h-5 relative" aria-hidden="true" />
		</button>
	);
}
