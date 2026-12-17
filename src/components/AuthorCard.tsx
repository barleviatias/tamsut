import { Link } from 'react-router-dom';
import { business } from '../config/business';

// "Who is behind this page" card with Tomer's photo (and intro video once one exists).
// Builds trust on service and article pages, which double as ad landing pages.
export default function AuthorCard() {
	return (
		<section
			aria-labelledby="author-card"
			className="bg-white rounded-2xl shadow-sm p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center md:items-start">
			{business.introVideo ? (
				<video
					className="w-full md:w-72 rounded-xl shadow-md shrink-0"
					src={business.introVideo}
					poster={business.introVideoPoster}
					controls
					playsInline
					preload="none">
					<track kind="captions" />
				</video>
			) : (
				<img
					src="/assets/images/tomer-400.webp"
					width="160"
					height="160"
					decoding="async"
					alt="עו״ד תומר תמסות"
					loading="lazy"
					className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover object-top shadow-md shrink-0 border-4 border-[#C68A3B]/30"
				/>
			)}
			<div className="text-center md:text-right">
				<h2 id="author-card" className="text-2xl font-bold text-[#23494E] mb-1">
					עו"ד תומר תמסות
				</h2>
				<p className="text-[#C68A3B] font-bold mb-3">"{business.motto}"</p>
				<p className="text-lg text-gray-700 leading-relaxed mb-4">
					תובע משטרתי לשעבר בתעבורה, ולפני כן חוקר-בוחן תאונות דרכים ורכז מודיעין במשטרה
					הצבאית. מלווה אנשים בפריסה ארצית. אני עונה בעצמי, 24/7.
				</p>
				<Link to="/about" className="text-[#23494E] font-bold underline underline-offset-4 hover:text-[#C68A3B]">
					להכיר אותי יותר
				</Link>
			</div>
		</section>
	);
}
