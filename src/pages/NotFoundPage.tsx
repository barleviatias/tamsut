import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
	return (
		<>
			<Helmet>
				<title>העמוד לא נמצא | תומר תמסות</title>
				<meta name="robots" content="noindex" />
			</Helmet>
			<div className="container mx-auto px-4 py-24 text-center">
				<h1 className="text-4xl font-bold text-[#23494E] mb-4">העמוד לא נמצא</h1>
				<p className="text-xl text-gray-700 mb-8">אולי הקישור השתנה. אפשר לחזור לדף הבית.</p>
				<Link to="/" className="inline-block bg-[#C68A3B] text-white px-8 py-4 rounded-lg text-xl font-bold">
					לדף הבית
				</Link>
			</div>
		</>
	);
}
