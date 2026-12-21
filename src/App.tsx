import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ServicePage from './pages/ServicePage';
import AboutPage from './pages/AboutPage';
import AccessibilityPage from './pages/AccessibilityPage';
import NotFoundPage from './pages/NotFoundPage';
import ArticlePage from './pages/ArticlePage';
import ArticlesIndexPage from './pages/ArticlesIndexPage';
import SitemapPage from './pages/SitemapPage';
import LegalPage from './pages/LegalPage';
import AreaPage from './pages/AreaPage';
import NewsIndexPage from './pages/NewsIndexPage';
import NewsPostPage from './pages/NewsPostPage';
import { areas } from './content/areas';
import { initializeGA } from './services/googleAnalytics';
import { services } from './content/services';
import { articles } from './content/articles';
import { newsPosts } from './content/news';

// Every URL that is pre-rendered to static HTML at build time.
export const staticRoutes = [
	'/',
	'/about',
	'/accessibility',
	'/sitemap',
	'/privacy',
	'/terms',
	'/editorial-policy',
	...areas.map((a) => `/${a.slug}`),
	...services.map((s) => `/${s.slug}`),
	'/articles',
	...articles.map((a) => `/articles/${a.slug}`),
	'/news',
	...newsPosts.map((p) => `/news/${p.slug}`),
];

function App() {
	useEffect(() => {
		const timer = setTimeout(() => initializeGA(), 100);
		return () => clearTimeout(timer);
	}, []);

	return (
		<GoogleReCaptchaProvider
			reCaptchaKey={import.meta.env.VITE_RECAPTCHA_SITE_KEY || '6LdT6torAAAAAPSqvAURI_wBj1bWMU-5I2gEAlzF'}
			language="he"
			useRecaptchaNet={false}
			useEnterprise={false}
			scriptProps={{
				async: false,
				defer: false,
				appendTo: 'head',
			}}>
			<Routes>
				<Route element={<Layout />}>
					<Route index element={<HomePage />} />
					<Route path="about" element={<AboutPage />} />
					<Route path="accessibility" element={<AccessibilityPage />} />
					<Route path="articles" element={<ArticlesIndexPage />} />
					<Route path="sitemap" element={<SitemapPage />} />
					<Route path="privacy" element={<LegalPage slug="privacy" />} />
					<Route path="terms" element={<LegalPage slug="terms" />} />
					{areas.map((a) => (
						<Route key={a.slug} path={a.slug} element={<AreaPage slug={a.slug} />} />
					))}
					<Route path="editorial-policy" element={<LegalPage slug="editorial-policy" />} />
					<Route path="articles/:slug" element={<ArticlePage />} />
					<Route path="news" element={<NewsIndexPage />} />
					<Route path="news/:slug" element={<NewsPostPage />} />
					<Route path=":slug" element={<ServicePage />} />
					<Route path="*" element={<NotFoundPage />} />
				</Route>
			</Routes>
		</GoogleReCaptchaProvider>
	);
}

export default App;
