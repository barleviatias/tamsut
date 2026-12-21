import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Phone, Search, FileText, Gavel, Award } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// "From the first call to the end": a gold thread that draws itself as the visitor scrolls,
// lighting up each stage of working with the office. Large text, high contrast, no hover needed.
const stages: { icon: LucideIcon; title: string; text: string }[] = [
	{
		icon: Phone,
		title: 'פגישת ייעוץ',
		text: 'הקשבה מלאה לנסיבות העניין, והצגה כנה ומקצועית של האפשרויות העומדות בפניך. פגישת הייעוץ הראשונה ללא עלות.',
	},
	{
		icon: Search,
		title: 'לימוד התיק לעומק',
		text: 'בחינה קפדנית של המסמכים והראיות, ואיתור הנקודות שאחרים מחמיצים. הניסיון מצד התביעה מאפשר לזהות אותן מבעוד מועד.',
	},
	{
		icon: FileText,
		title: 'גיבוש האסטרטגיה',
		text: 'בניית קו פעולה משפטי ברור, עם לוח זמנים ושכר טרחה ידועים מראש, בשקיפות מלאה.',
	},
	{
		icon: Gavel,
		title: 'ייצוג נחוש',
		text: 'ייצוג אישי בפני בית המשפט, הוועדה או הרשות, ועדכון שוטף בכל שלב של ההליך.',
	},
	{
		icon: Award,
		title: 'עד להכרעה',
		text: 'ליווי צמוד עד לתוצאה, ועד למיצוי מלא של זכויותיך.',
	},
];

function Stage({
	stage,
	index,
	progress,
}: {
	stage: (typeof stages)[number];
	index: number;
	progress: MotionValue<number>;
}) {
	const at = (index + 0.4) / stages.length;
	const lit = useTransform(progress, [at - 0.08, at], [0, 1]);
	const dotBg = useTransform(lit, [0, 1], ['#FFFFFF', '#C68A3B']);
	const dotColor = useTransform(lit, [0, 1], ['#C68A3B', '#FFFFFF']);
	const dotScale = useTransform(lit, [0, 1], [0.9, 1.08]);
	const textOpacity = useTransform(lit, [0, 1], [0.45, 1]);
	const Icon = stage.icon;
	return (
		<li className="relative grid grid-cols-[4rem_1fr] md:grid-cols-[1fr_5rem_1fr] items-start gap-4 md:gap-8">
			<motion.div
				style={{ opacity: textOpacity }}
				className={`col-start-2 row-start-1 md:row-start-auto md:col-start-auto ${index % 2 ? 'md:order-3' : 'md:text-left'}`}>
				<p className="text-sm font-bold tracking-[0.2em] text-[#C68A3B] mb-1">שלב {index + 1}</p>
				<h3 className="text-2xl md:text-3xl font-bold text-[#23494E] mb-2">{stage.title}</h3>
				<p className="text-lg md:text-xl text-gray-700 leading-relaxed">{stage.text}</p>
			</motion.div>
			<motion.span
				style={{ backgroundColor: dotBg, color: dotColor, scale: dotScale }}
				className="row-start-1 col-start-1 md:row-start-auto md:col-start-auto md:order-2 mx-auto flex w-16 h-16 md:w-20 md:h-20 items-center justify-center rounded-full border-2 border-[#C68A3B] shadow-lg relative z-10">
				<Icon className="w-7 h-7 md:w-9 md:h-9" aria-hidden="true" />
			</motion.span>
			<div className={`hidden md:block ${index % 2 ? 'md:order-1' : 'md:order-3'}`} />
		</li>
	);
}

export default function JourneySection() {
	const ref = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
	const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });

	return (
		<section ref={ref} aria-labelledby="journey" className="py-20 bg-[#F8EFE5] overflow-hidden">
			<div className="container mx-auto px-4 max-w-5xl">
				<div className="text-center mb-14">
					<p className="text-sm font-bold tracking-[0.3em] text-[#C68A3B] mb-3">הדרך שלנו יחד</p>
					<h2 id="journey" className="text-3xl md:text-5xl font-bold text-[#23494E] mb-4">
						מהרגע הראשון ועד הסוף
					</h2>
					<p className="text-xl text-gray-700 max-w-2xl mx-auto">
						כך נראית הדרך המשותפת, מהפגישה הראשונה ועד להכרעה.
					</p>
				</div>
				<div className="relative">
					{/* The thread: a faint track, and a gold line that fills with scroll */}
					<div
						className="absolute top-0 bottom-0 right-8 md:right-1/2 md:translate-x-1/2 w-1 rounded-full bg-[#C68A3B]/15"
						aria-hidden="true"
					/>
					<motion.div
						style={{ scaleY: progress }}
						className="absolute top-0 bottom-0 right-8 md:right-1/2 md:translate-x-1/2 w-1 rounded-full origin-top bg-gradient-to-b from-[#E0B36F] via-[#C68A3B] to-[#9C6A28] shadow-[0_0_12px_rgba(198,138,59,0.6)]"
						aria-hidden="true"
					/>
					<ol className="relative space-y-14 md:space-y-20">
						{stages.map((s, i) => (
							<Stage key={s.title} stage={s} index={i} progress={progress} />
						))}
					</ol>
				</div>
				<div className="text-center mt-16">
					<a
						href="#contact"
						className="inline-block bg-gradient-to-l from-[#D9A253] via-[#C68A3B] to-[#A8732C] text-white text-xl font-bold px-10 py-4 rounded-full shadow-[0_10px_28px_-8px_rgba(198,138,59,0.9)] hover:shadow-[0_14px_34px_-8px_rgba(198,138,59,1)] transition-shadow">
						לתיאום פגישת ייעוץ ללא עלות
					</a>
				</div>
			</div>
		</section>
	);
}
