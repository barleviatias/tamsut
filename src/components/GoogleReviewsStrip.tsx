import { Star } from 'lucide-react';
import { siteText } from '../config';
import { business } from '../config/business';

// Three real Google reviews, shown on service and article pages (ad landing pages).
export default function GoogleReviewsStrip() {
	const reviews = siteText.testimonials.filter((t) => t.role === 'ביקורת בגוגל').slice(0, 3);
	if (reviews.length === 0) return null;

	return (
		<section aria-labelledby="reviews-strip">
			<div className="flex flex-wrap items-end justify-between gap-3 mb-6">
				<h2 id="reviews-strip" className="text-2xl md:text-3xl font-bold text-[#23494E]">
					מה לקוחות כותבים עליי בגוגל
				</h2>
				<a
					href={business.googleProfile}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 text-[#23494E] font-bold hover:text-[#C68A3B]">
					<span className="flex" aria-hidden="true">
						{[0, 1, 2, 3, 4].map((i) => (
							<Star key={i} className="w-4 h-4 fill-[#C68A3B] text-[#C68A3B]" />
						))}
					</span>
					{business.googleRating} · {business.googleReviewCount} ביקורות
				</a>
			</div>
			<div className="grid md:grid-cols-3 gap-5">
				{reviews.map((r) => (
					<figure key={r.id} className="bg-white rounded-xl p-6 shadow-sm flex flex-col">
						<div className="flex mb-3" aria-label="5 כוכבים">
							{[0, 1, 2, 3, 4].map((i) => (
								<Star key={i} className="w-4 h-4 fill-[#C68A3B] text-[#C68A3B]" aria-hidden="true" />
							))}
						</div>
						<blockquote className="text-lg text-gray-800 leading-relaxed flex-1">"{r.text}"</blockquote>
						<figcaption className="mt-4 font-bold text-[#23494E]">
							{r.author.trim()}, {r.role}
						</figcaption>
					</figure>
				))}
			</div>
		</section>
	);
}
