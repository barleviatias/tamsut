// Real cases from Tomer's practice, anonymized, told in his words.
export interface CaseStory {
	title: string;
	paragraphs: string[];
}

const drugSearch: CaseStory = {
	title: 'החיפוש ברכב והשקית הוורודה',
	paragraphs: [
		'היה לי לקוח שעצרו אותו, עשו חיפוש ברכב ומצאו שקית עם חומר ורוד. השוטרים החליטו על המקום שזה סם.',
		'התחלתי לברר את הפרטים: לאן החומר הלך, ואם הוא בכלל הגיע למעבדה. התברר שהוא אף פעם לא נבדק במעבדה. אף אחד לא הוכיח שזה סם.',
		'וזה לא הכל. את החיפוש עצמו הצדיקו בכך שהיה "ריח של סם". אבל לחומר הזה אין ריח בכלל, זה לא קנאביס. כלומר, לא הייתה סיבה חוקית לחפש ברכב מלכתחילה.',
	],
};

const drunk700: CaseStory = {
	title: '700 בינשוף, ו-4 חודשי פסילה בלבד',
	paragraphs: [
		'לקוח שלי נתפס בשכרות עם תוצאה של יותר מ-700 בינשוף. הרף בחוק הוא 240, כלומר פי שלושה. על הנייר זה נראה כמו תיק אבוד, ובדרך כלל מדובר על פסילה של שנתיים לפחות.',
		'ישבתי על חומר החקירה ומצאתי בו כשלים בראיות. בסוף הוא יצא עם 4 חודשי פסילה בלבד.',
	],
};

const acquittal: CaseStory = {
	title: 'זיכוי מלא בגלל כשלים בראיות',
	paragraphs: [
		'היו לי גם תיקים שהסתיימו בזיכוי מלא. לא בגלל טריק, אלא כי בדקתי כל ראיה עד הסוף ומצאתי שהתביעה לא הוכיחה את מה שהיא הייתה צריכה להוכיח.',
		'כתובע לשעבר אני יודע איך תיק אמור להיבנות. כשהוא לא בנוי נכון, אני יודע איפה לחפש.',
	],
};

export const caseDisclaimer = 'הפרטים שונו כדי לשמור על פרטיות. כל תיק שונה, ותוצאה בתיק אחד לא מבטיחה תוצאה בתיק אחר.';

export const articleCases: Record<string, CaseStory[]> = {
	'driving-under-drugs-cannabis': [drugSearch],
	'drunk-driving-first-offense-penalty': [drunk700, acquittal],
	'refusing-breathalyzer-test': [acquittal],
};

export const serviceCases: Record<string, CaseStory[]> = {
	'drunk-driving': [drunk700, drugSearch, acquittal],
};
