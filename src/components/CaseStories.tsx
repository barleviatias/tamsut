import { Quote } from 'lucide-react';
import type { CaseStory } from '../content/cases';
import { caseDisclaimer } from '../content/cases';
import { HeadingIcon } from './HeadingIcon';

// "From my practice": real, anonymized cases in Tomer's words.
export function CaseStories({ cases }: { cases?: CaseStory[] }) {
	if (!cases?.length) return null;
	return (
		<section aria-labelledby="cases" className="mb-14">
			<h2
				id="cases"
				className="text-2xl md:text-3xl font-bold text-[#23494E] mb-6 flex items-center gap-3 scroll-mt-28">
				<HeadingIcon icon={Quote} />
				{cases.length > 1 ? 'מקרים אמיתיים מהמשרד' : 'מקרה אמיתי מהמשרד'}
			</h2>
			<div className="space-y-6">
				{cases.map((c) => (
					<article
						key={c.title}
						className="bg-white border-r-4 border-[#C68A3B] rounded-2xl shadow-md p-6 md:p-8">
						<h3 className="text-xl md:text-2xl font-bold text-[#23494E] mb-3">{c.title}</h3>
						<div className="space-y-3 text-xl leading-relaxed text-gray-800">
							{c.paragraphs.map((p) => (
								<p key={p}>{p}</p>
							))}
						</div>
						<p className="mt-4 text-base font-bold text-[#C68A3B]">עו"ד תומר תמסות</p>
					</article>
				))}
			</div>
			<p className="mt-4 text-sm text-gray-600">{caseDisclaimer}</p>
		</section>
	);
}
