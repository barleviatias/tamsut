import type { LucideIcon } from 'lucide-react';
import {
	AlertTriangle,
	Car,
	Clock,
	FileText,
	Gavel,
	HelpCircle,
	ListChecks,
	Scale,
	ShieldCheck,
	Stethoscope,
	Wallet,
} from 'lucide-react';

// Gold icon in a soft circle, shown before section headings instead of a plain line.
export function HeadingIcon({ icon: Icon }: { icon: LucideIcon }) {
	return (
		<span
			className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#C68A3B]/15 flex items-center justify-center shrink-0"
			aria-hidden="true">
			<Icon className="w-6 h-6 md:w-7 md:h-7 text-[#C68A3B]" />
		</span>
	);
}

// Picks an icon that matches an article section's topic, by words in its heading.
const rules: [RegExp, LucideIcon][] = [
	[/מה עושים|צעד|איך מגישים|איך מבקשים|מבנה|איך מתנהל|איך מתכוננים|מה לעשות|מה צריך לעשות/, ListChecks],
	[/טעויות|לא לעשות|חשוב לדעת|לא להתעלם|הבעיה/, AlertTriangle],
	[/עונש|מאסר|עבודות שירות|שוקל/, Scale],
	[/בית המשפט|דיון|הסדר|משפט|ערעור|ערר|שימוע|תביעה/, Gavel],
	[/ועדה|רפוא|פוסט טראומה|נכות|מחלת|תרופות/, Stethoscope],
	[/פיצוי|כסף|סכום|ביטוח|עיקול|חוב|תשלומים|הלוואה|בטחונות|ערבים|מחיר/, Wallet],
	[/מסמכים|חוזה|סעיפים|הודעה|ראיות|כותבים|לתעד|תיעוד/, FileText],
	[/מתי|כמה זמן|ממתי|עד מתי|נשארות|בסוף/, Clock],
	[/רכב|נהיגה|נוהג|רישיון|פסילה|נקודות|ינשוף|שכרות|תאונ/, Car],
	[/ליווי|עוזר|מלווה|זכויות|הכרה/, ShieldCheck],
];

export function iconForHeading(text: string, fallback: LucideIcon = HelpCircle): LucideIcon {
	for (const [re, icon] of rules) if (re.test(text)) return icon;
	return fallback;
}
