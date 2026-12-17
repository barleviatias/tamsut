import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, FileText, Car, AlertOctagon, BadgeAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteText } from '../config';
import { servicesByCategory } from '../content/services';
import { serviceIcons } from './serviceIcons';

const featured = servicesByCategory('traffic');

export default function ServicesSection() {
	const [expandedServices, setExpandedServices] = useState<number[]>([]);

	const toggleServiceExpansion = (index: number) => {
		setExpandedServices((prev) =>
			prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
		);
	};

	return (
		<motion.section
			id="services"
			className="py-16 bg-[#8CAE9D]/10"
			initial={{ opacity: 0, y: 50 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.8 }}>
			<div className="container mx-auto px-4">
				<motion.h2
					className="text-3xl md:text-4xl font-bold text-center text-[#23494E] mb-4"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}>
					תחומי התמחות בדיני תעבורה
				</motion.h2>
				<p className="text-center text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
					התיקים החמורים ביותר דורשים את הניסיון הרב ביותר. כתובע משטרתי לשעבר, אני
					מכיר את התיקים האלה משני הצדדים.
				</p>

				{/* Priority areas, each with its own page */}
				<div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10">
					{featured.map((s, index) => {
						const Icon = serviceIcons[s.icon];
						return (
							<motion.div
								key={s.slug}
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.15, duration: 0.6 }}>
								<Link
									to={`/${s.slug}`}
									className="group flex flex-col h-full bg-[#23494E] text-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 border-b-4 border-[#C68A3B]">
									{Icon && <Icon className="w-14 h-14 text-[#C68A3B] mb-5" aria-hidden="true" />}
									<h3 className="text-2xl font-bold mb-3">{s.navTitle}</h3>
									<p className="text-gray-200 text-lg leading-relaxed flex-1">{s.cardText}</p>
									<span className="mt-6 inline-flex items-center gap-2 text-[#C68A3B] font-bold text-lg">
										לכל המידע
										<ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
									</span>
								</Link>
							</motion.div>
						);
					})}
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
					{[
						{
							icon: User,
							title: siteText.services.newDriver.title,
							description: siteText.services.newDriver.description,
						},
						{
							icon: FileText,
							title: siteText.services.trafficTickets.title,
							description: siteText.services.trafficTickets.description,
						},
						{
							icon: Car,
							title: siteText.services.carAccidents.title,
							description: siteText.services.carAccidents.description,
						},
						{
							icon: AlertOctagon,
							title: siteText.services.administrativeImmobilization.title,
							description: siteText.services.administrativeImmobilization.description,
						},
						{
							icon: BadgeAlert,
							title: siteText.services.administrativeSuspension.title,
							description: siteText.services.administrativeSuspension.description,
						},
					].map((item, index) => (
						<motion.div
							key={index}
							className="bg-white p-6 rounded-lg text-center hover:bg-gray-50 transition-colors duration-300 shadow-sm"
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.15, duration: 0.6 }}
							whileHover={{ scale: 1.03 }}>
							<item.icon className="w-12 h-12 text-[#C68A3B] mb-4 mx-auto" aria-hidden="true" />
							<h3 className="text-xl font-bold text-[#23494E]">{item.title}</h3>
							<div className="text-base text-gray-700 mt-2">
								{expandedServices.includes(index)
									? item.description
									: item.description.slice(0, 100) + '...'}
								<button
									type="button"
									onClick={() => toggleServiceExpansion(index)}
									aria-expanded={expandedServices.includes(index)}
									className="block mx-auto mt-2 text-[#C68A3B] font-bold hover:underline">
									{expandedServices.includes(index) ? 'הצג פחות' : 'קרא עוד'}
								</button>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</motion.section>
	);
}
