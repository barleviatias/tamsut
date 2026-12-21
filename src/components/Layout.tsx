import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import ContactForm from './ContactForm';
import FloatingWhatsAppButton from './FloatingWhatsAppButton';
import MobileCallBar from './MobileCallBar';
import AccessibilityMenu from './AccessibilityMenu';
import ScrollEffects from './ScrollEffects';
import CookieConsent from './CookieConsent';
import BackToTop from './BackToTop';
import { installContactClickTracking, trackPageView } from '../services/googleAnalytics';

function ScrollManager() {
	const { pathname, hash } = useLocation();

	useEffect(() => {
		if (hash) {
			const id = decodeURIComponent(hash.slice(1));
			// Wait a tick so the target page has rendered.
			const t = setTimeout(() => {
				document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
			}, 50);
			return () => clearTimeout(t);
		}
		window.scrollTo(0, 0);
	}, [pathname, hash]);

	// GTM records the first page view itself; record in-app navigations only.
	const first = useRef(true);
	useEffect(() => {
		if (first.current) {
			first.current = false;
			return;
		}
		trackPageView(pathname);
	}, [pathname]);

	// Count every call / WhatsApp / email click on the site as a lead.
	useEffect(() => installContactClickTracking(), []);

	return null;
}

export default function Layout() {
	return (
		<MotionConfig reducedMotion="user">
			<ScrollManager />
			<ScrollEffects />
			<a href="#main" className="skip-link">
				דילוג לתוכן הראשי
			</a>
			<noscript>
				<iframe
					src="https://www.googletagmanager.com/ns.html?id=GTM-PDJP4NWF"
					height="0"
					width="0"
					style={{ display: 'none', visibility: 'hidden' }}></iframe>
			</noscript>
			<div className="min-h-screen bg-[#F8EFE5]">
				<Header />
				<main id="main" tabIndex={-1}>
					<Outlet />
				</main>
				<ContactForm />
				<Footer />
				<FloatingWhatsAppButton />
				<MobileCallBar />
				<BackToTop />
				<AccessibilityMenu />
				<CookieConsent />
			</div>
		</MotionConfig>
	);
}
