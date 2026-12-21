import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { servicesByCategory } from '../content/services';
import { serviceIcons } from './serviceIcons';

const areas = [...servicesByCategory('rights'), ...servicesByCategory('criminal'), ...servicesByCategory('civil')];

export default function OtherAreasSection() {
	return (
		<section id="more-services" className="py-16 bg-[#F8EFE5]">
			<div className="container mx-auto px-4">
				<h2 className="text-3xl md:text-4xl font-bold text-center text-[#23494E] mb-4">
					תחומים נוספים במשרד
				</h2>
				<p className="text-center text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
					מעבר לתעבורה, אני מלווה גם בזכויות מול ביטוח לאומי ומשרד הביטחון, בתביעות
					נזיקין ובעניינים אזרחיים. אותו יחס אישי, בכל תחום.
				</p>
				<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
					{areas.map((s, index) => {
						const Icon = serviceIcons[s.icon];
						return (
							<motion.div
								key={s.slug}
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: (index % 3) * 0.12, duration: 0.5 }}>
								<Link
									to={`/${s.slug}`}
									className="group flex flex-col h-full bg-white p-7 rounded-xl shadow-sm hover:shadow-xl transition-all border-t-4 border-transparent hover:border-[#C68A3B]">
									{Icon && <Icon className="w-12 h-12 text-[#C68A3B] mb-4" aria-hidden="true" />}
									<h3 className="text-xl font-bold text-[#23494E] mb-2">{s.navTitle}</h3>
									<p className="text-gray-700 leading-relaxed flex-1">{s.cardText}</p>
									<span className="mt-5 inline-flex items-center gap-2 text-[#C68A3B] font-bold">
										למידע נוסף
										<ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
									</span>
								</Link>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
