import SEO from '../components/SEO';
import Hero from '../components/Hero';
import VisionSection from '../components/VisionSection';
import ServicesSection from '../components/ServicesSection';
import AdvantagesSection from '../components/AdvantagesSection';
import TestimonialsSection from '../components/TestimonialsSection';
import AboutMeSection from '../components/AboutMeSection';
import OtherAreasSection from '../components/OtherAreasSection';
import { officeSchema, personSchema } from '../content/schema';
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
			<SEO path="/" jsonLd={[officeSchema, personSchema, websiteSchema]} />
			<Hero />
			<VisionSection />
			<ServicesSection />
			<AdvantagesSection />
			<TestimonialsSection />
			<AboutMeSection />
			<OtherAreasSection />
		</>
	);
}
