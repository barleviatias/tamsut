import { ChevronDown, HelpCircle } from 'lucide-react';
import type { Faq } from '../content/page-faqs';

// Short Q&A block, styled like the FAQ on the service pages.
// The page adds faqSchema(faq) to its JSON-LD so Google can read the same questions.
export default function PageFaq({ faq, title = 'שאלות נפוצות' }: { faq: Faq[]; title?: string }) {
	if (!faq.length) return null;
	return (
		<section aria-labelledby="page-faq" className="container mx-auto px-4 py-14 max-w-4xl">
			<h2
				id="page-faq"
				className="scroll-mt-28 text-3xl md:text-4xl font-bold text-[#23494E] mb-8 flex items-center gap-3">
				<span className="flex w-11 h-11 items-center justify-center rounded-full bg-[#C68A3B]/15 text-[#C68A3B]">
					<HelpCircle className="w-6 h-6" aria-hidden="true" />
				</span>
				{title}
			</h2>
			<div className="space-y-4">
				{faq.map((f) => (
					<details key={f.q} className="group bg-white rounded-xl shadow-sm">
						<summary className="cursor-pointer p-6 text-xl font-bold text-[#23494E] flex justify-between items-center gap-4">
							<h3>{f.q}</h3>
							<ChevronDown
								className="w-6 h-6 shrink-0 text-[#C68A3B] transition-transform group-open:rotate-180"
								aria-hidden="true"
							/>
						</summary>
						<p className="px-6 pb-6 text-lg text-gray-700 leading-relaxed">{f.a}</p>
					</details>
				))}
			</div>
		</section>
	);
}
