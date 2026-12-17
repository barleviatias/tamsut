import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';

// Content blocks on inner pages that glide in as they enter the screen.
// The homepage has its own framer-motion entrances, so it is skipped.
const REVEAL = 'main h2, main section p, main section ul, main section ol, main details, main blockquote, main aside';

function noMotion() {
	return (
		window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
		document.documentElement.classList.contains('a11y-no-motion')
	);
}

function useReveal() {
	const { pathname } = useLocation();
	useEffect(() => {
		if (pathname === '/' || noMotion() || !('IntersectionObserver' in window)) return;
		let els: HTMLElement[] = [];
		let io: IntersectionObserver | undefined;
		// Wait a beat for the page to render. Only hide what is still below the fold, so nothing on screen flickers.
		const t = setTimeout(() => {
		els = [...document.querySelectorAll<HTMLElement>(REVEAL)].filter(
			(el) => el.getBoundingClientRect().top > window.innerHeight && !el.closest('.reveal'),
		);
		els.forEach((el) => el.classList.add('reveal'));
		io = new IntersectionObserver(
			(entries) => {
				entries.forEach((e) => {
					if (!e.isIntersecting) return;
					e.target.classList.add('reveal-in');
					io?.unobserve(e.target);
				});
			},
			{ rootMargin: '0px 0px -8% 0px' },
		);
		els.forEach((el) => io?.observe(el));
		}, 120);
		return () => {
			clearTimeout(t);
			io?.disconnect();
			els.forEach((el) => el.classList.remove('reveal', 'reveal-in'));
		};
	}, [pathname]);
}

export default function ScrollEffects() {
	useReveal();
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
	return (
		<motion.div
			aria-hidden="true"
			className="fixed top-0 inset-x-0 h-[3px] z-[60] origin-right bg-gradient-to-l from-[#C68A3B] via-[#E0B064] to-[#C68A3B] pointer-events-none"
			style={{ scaleX }}
		/>
	);
}
