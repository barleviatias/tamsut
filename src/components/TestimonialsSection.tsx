import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import TestimonialsCarousel from './TestimonialsCarousel';
import { business } from '../config/business';

export default function TestimonialsSection() {
	return (
		<motion.section
			id="testimonials"
			className="py-16 bg-[#23494E] text-white"
			initial={{ opacity: 0, y: 50 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true }}
			transition={{ duration: 0.8 }}>
			<div className="container mx-auto px-4">
				<motion.h2
					className="text-3xl font-bold text-center mb-12"
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}>
					לקוחות ממליצים
				</motion.h2>
				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					whileInView={{ opacity: 1, scale: 1 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}>
					<TestimonialsCarousel />
				</motion.div>
				<div className="text-center mt-10">
					<a
						href={business.googleProfile}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/30 rounded-full px-6 py-3 text-lg transition-colors">
						<span className="flex" aria-hidden="true">
							{[0, 1, 2, 3, 4].map((i) => (
								<Star key={i} className="w-5 h-5 fill-[#C68A3B] text-[#C68A3B]" />
							))}
						</span>
						<span>
							{business.googleRating} מתוך 5 · {business.googleReviewCount} ביקורות בגוגל
						</span>
					</a>
				</div>
			</div>
		</motion.section>
	);
}
