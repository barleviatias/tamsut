import PageFaq from '../components/PageFaq';
import { pageFaqs } from '../content/page-faqs';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import VisionSection from '../components/VisionSection';
import ServicesSection from '../components/ServicesSection';
import AdvantagesSection from '../components/AdvantagesSection';
import JourneySection from '../components/JourneySection';
import TestimonialsSection from '../components/TestimonialsSection';
import AboutMeSection from '../components/AboutMeSection';
import OtherAreasSection from '../components/OtherAreasSection';
import { officeSchema, personSchema, faqSchema } from '../content/schema';
import { SITE_URL } from '../config/business';

const websiteSchema = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	name: 'תומר תמסות - משרד עורכי דין',
	url: SITE_URL,
	inLanguage: 'he-IL',
};

export default function HomePage() {
	return (
		<>
			<SEO
				path="/"
				shareTitle='עו"ד תומר תמסות | משרד עורכי דין'
				shareDescription="קודם כל בן אדם, אחר כך עורך דין. תובע משטרתי לשעבר, מלווה בתעבורה, ביטוח לאומי, משרד הביטחון, נזיקין ותיקים אזרחיים. יקנעם, חיפה והצפון, בפריסה ארצית. זמין 24/7."
				jsonLd={[officeSchema, personSchema, websiteSchema, faqSchema(pageFaqs.home)]} />
			<Hero />
			<VisionSection />
			<ServicesSection />
			<AdvantagesSection />
			<JourneySection />
			<TestimonialsSection />
			<AboutMeSection />
			<OtherAreasSection />
			<PageFaq faq={pageFaqs.home} />
		</>
	);
}
