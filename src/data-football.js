// ?demo=football: the demo user shared by all the mockups (Meetings_Summary/football-demo/persona.md),
// a kids football coach. The week's leads, clients, posts and targets are the ones he has in the
// WhatsApp bot, the finance center, the content machine and "העסק במספרים". The rest comes from data.js.
export * from './data.js?base=1';
import { SCENARIOS as BASE_SCENARIOS } from './data.js?base=1';

export const DEMO = 'football';
export const GENDER = 'm';
export const g = (m) => m;

export const USER = {
  gender: 'm', firstName: 'יואב', fullName: 'יואב רז',
  business: 'בעיטה קדימה',
  field: 'אימוני כדורגל אישיים וקבוצות קטנות',
  audience: 'ילדים בני 9-13 שכבר משחקים במחלקת נוער ורוצים לעלות להרכב',
  b2b: false,
  goalMonth: 12000,
  monthSoFar: 4960, // November so far: 3,920 + 1,040 (the history below)
  saved: 4350,
};

export const PRODUCTS = [
  { id: 'core', name: 'השחקן הבא · 12 אימונים אישיים', price: 2700 },
  { id: 'camp', name: 'מחנה חופשה: 4 בקרים', price: 890 },
  { id: 'group', name: 'קבוצת טכניקה שבועית', price: 320 },
  { id: 'trial', name: 'אימון היכרות ובדיקת יכולות', price: 150 },
];

// Weekly targets from "העסק במספרים" (as in the finance center), ads 200 ₪ a week.
export const METRICS = [
  { id: 'leads', label: 'פניות חדשות', icon: 'inbox', target: 15, from: 'מהלידים' },
  { id: 'calls', label: 'שיחות היכרות', icon: 'phone', target: 8, from: 'מהיומן' },
  { id: 'closes', label: 'לקוחות שסגרו', icon: 'handshake', target: 3, from: 'מ"סגרתי!"' },
  { id: 'revenue', label: 'הכנסות', icon: 'banknote', target: 3750, money: true },
  { id: 'marketing', label: 'הוצאות שיווק', icon: 'megaphone', target: 200, money: true, max: true },
];
// Calls are under 60% of the target, so the focus is calls.
export const LAST_NUMS = { leads: 12, calls: 3, closes: 2, revenue: 1040, marketing: 200 };

// Kids train in the afternoon, so the free hours for tasks are the mornings and up to 20:00.
export const WORK = { start: 9 * 60, end: 20 * 60, fridayEnd: 13 * 60 };

export const EVENT_KIND_NAMES = { client: 'אימון אישי', sales: 'שיחת היכרות', group: 'קבוצת טכניקה' };

export const EVENTS = [
  { id: 'e1', day: 0, from: '16:00', to: '17:00', title: 'אימון אישי · גיא ש.', kind: 'client' },
  { id: 'e2', day: 0, from: '17:30', to: '18:30', title: 'קבוצת טכניקה · בני 10-11', kind: 'group', short: 'קבוצת טכניקה' },
  { id: 'e3', day: 1, from: '09:00', to: '09:30', title: 'שיחת היכרות · קרן א.', kind: 'sales' },
  { id: 'e4', day: 1, from: '16:30', to: '17:30', title: 'אימון אישי · תומר א.', kind: 'client' },
  { id: 'e5', day: 2, from: '11:00', to: '12:00', title: 'פגישת מיקוד · FlowBiz', kind: 'mentor' },
  { id: 'e6', day: 2, from: '16:00', to: '17:00', title: 'אימון אישי · אריאל ב.', kind: 'client' },
  { id: 'e7', day: 3, from: '17:00', to: '18:00', title: 'קבוצת טכניקה · בני 12-13', kind: 'group', short: 'קבוצת טכניקה' },
  { id: 'e8', day: 4, from: '16:00', to: '16:45', title: 'אימון היכרות · איתי ב.', kind: 'client' },
  { id: 'e9', day: 4, from: '13:00', to: '14:00', title: 'רופא שיניים', kind: 'personal' },
];
export const BUSY_EVENTS = [
  { id: 'b1', day: 0, from: '18:45', to: '19:45', title: 'אימון אישי · עומר נ.', kind: 'client' },
  { id: 'b2', day: 0, from: '14:00', to: '15:00', title: 'ניתוח וידאו · המשחק של גיא', kind: 'client' },
  { id: 'b3', day: 1, from: '10:00', to: '11:00', title: 'תוכניות אימון לשחקנים חדשים', kind: 'client' },
  { id: 'b4', day: 1, from: '18:00', to: '19:00', title: 'אימון אישי · יונתן ל.', kind: 'client' },
  { id: 'b5', day: 2, from: '18:00', to: '19:00', title: 'אימון אישי · איתי ב.', kind: 'client' },
  { id: 'b7', day: 3, from: '15:00', to: '16:00', title: 'אימון אישי · נועם כ.', kind: 'client' },
  { id: 'b8', day: 4, from: '17:30', to: '19:00', title: 'קבוצת טכניקה · בני 9-10', kind: 'group', short: 'קבוצת טכניקה' },
  { id: 'b9', day: 4, from: '15:00', to: '16:00', title: 'אימון אישי · אריאל ב.', kind: 'client' },
];

// From the leads table: the same parents as in the WhatsApp bot and the finance center.
export const FOLLOWUPS = [
  {
    id: 'l1', name: 'הילה פרץ', status: 'הצעה נשלחה', due: 'היה ב-10.11', late: 5, day: 0, kind: 'lead',
    note: 'קיבלה הצעה ל"השחקן הבא" לעידו (11)',
    msg: 'היי הילה, כאן יואב מ"בעיטה קדימה". רציתי לבדוק אם הספקתם לחשוב על "השחקן הבא" לעידו. יש משהו שכדאי שאסביר לפני שמחליטים?',
  },
  {
    id: 'l2', name: 'ליאת ברגר', status: 'פנייה חדשה', due: 'היה ב-13.11', late: 2, day: 0, kind: 'lead',
    note: 'פנתה בוואטסאפ מהדף "השחקן הבא"',
    msg: 'היי ליאת, כאן יואב מ"בעיטה קדימה". ראיתי שפנית אליי בשבוע שעבר ועוד לא הספקנו לדבר. מתי נוח לך לשיחה קצרה של 10 דקות השבוע?',
  },
  {
    id: 'l3', name: 'דודי כהן', status: 'שיחה נקבעה', due: 'ב-16.11', late: 0, day: 1, kind: 'lead',
    note: 'נועם (13) ניגש למבחני מעבר שנתון בעוד 3 שבועות',
    msg: 'היי דודי, מחכה לשיחה שלנו. אם נוח, תכתוב לי לפני כן באיזו עמדה נועם משחק, ואגיע עם כמה רעיונות להכנה למבחנים.',
  },
  {
    id: 'l4', name: 'מירב אלון', status: 'לקוח פעיל', due: 'ב-18.11', late: 0, day: 3, kind: 'client',
    note: 'חודש שני ב"השחקן הבא" · תומר (12)',
    msg: 'היי מירב, איך תומר הרגיש במשחק בשבת? אם משהו מהאימון לא עבד לו על המגרש, תכתבי לי ונעבוד על זה ביום שני.',
  },
];

// The week plan of "מכונת תוכן שיווקי": the same topics as there.
export const POSTS = [
  { id: 'p1', day: 0, at: '19:00', title: 'פוסט: "למה הוא מצוין באימון, ונעלם במשחק"', short: 'פוסט: נעלם במשחק', type: 'ערך', state: 'מתוזמן' },
  { id: 'p2', day: 2, at: '12:00', title: 'קרוסלה: "מה לומר לו באוטו אחרי משחק קשה"', short: 'קרוסלה: אחרי משחק קשה', type: 'ערך', state: 'מתוזמן' },
  { id: 'p3', day: 4, at: '19:30', title: 'רילס: "השחקן הבא: 12 שבועות לשחקני נוער", ובסוף הזמנה לאימון היכרות', short: 'רילס: השחקן הבא', type: 'הצעה', state: 'לצלם ולהעלות' },
];

export const LAST_TASKS = [
  { id: 't1', text: 'לשלוח להילה פרץ הצעה ל"השחקן הבא"', done: true },
  { id: 't2', text: 'לצלם רילס על הרגל החלשה (15 דקות ביום)', done: true },
  { id: 't3', text: 'להתקשר ל-5 ההורים שפנו מהדף ולקבוע שיחות היכרות', done: false, steps: ['לפתוח את 5 הפניות בטבלת הלידים', 'להתקשר לשלושה הראשונים', 'להתקשר לשניים הנותרים', 'לקבוע שיחות ביומן'] },
];

export const DECISIONS = [
  { id: 'q1', text: 'להעלות את "השחקן הבא" ל-2,940 ₪?', from: 'מ"העסק במספרים"' },
  { id: 'q2', text: 'לפתוח קבוצת טכניקה שלישית בינואר?', from: 'מסיכום הפגישה הקודמת' },
  { id: 'q3', text: 'להוסיף שיחת הכנה למבחני מעבר כבונוס?', from: 'מ"הצעה מנצחת"' },
  { id: 'q4', text: 'להעלות את הפרסום ל-300 ₪ בשבוע לפני מחנה החנוכה?', from: 'מ"מכונת תוכן"' },
  { id: 'q5', text: 'איך עונים ל"הוא כבר מתאמן בקבוצה 3 פעמים בשבוע"?', from: 'מ"חדר התרגול"' },
];

export const FOCUS_TASKS = {
  leads: { text: 'לשתף את הפוסט של יום ראשון ב-2 קבוצות הורים של מחלקות נוער', mins: 30, kind: 'focus', steps: ['לבחור 2 קבוצות הורים שאתה נמצא בהן', 'להתאים את הפתיח לכל קבוצה', 'לפרסם ולענות לתגובות הראשונות'] },
  calls: {
    text: 'להתקשר ל-5 ההורים שפנו מהדף ולקבוע 3 שיחות היכרות', mins: 60, kind: 'focus',
    steps: ['לפתוח את 5 הפניות בטבלת הלידים', 'להתקשר לשלושה הראשונים', 'להתקשר לשניים הנותרים', 'לקבוע 3 שיחות ביומן'],
    short: { text: 'לשלוח ל-5 ההורים הודעה עם קישור לקביעת שיחה', mins: 20, steps: ['להעתיק את ההודעה עם הקישור', 'לשלוח ל-5 ההורים'] },
  },
  closes: { text: 'פולואפ טלפוני להילה פרץ על ההצעה', mins: 20, kind: 'focus', steps: ['לקרוא שוב את ההצעה ששלחת', 'להכין תשובה ל"הוא כבר מתאמן בקבוצה"', 'להתקשר להילה'] },
  steady: { text: 'להציע את הקבוצה השבועית למשפחות שמסיימות את "השחקן הבא"', mins: 20, kind: 'focus', steps: ['לבדוק מי מסיים את 12 השבועות החודש', 'לשלוח לכל משפחה הודעה אישית', 'לקבוע שיחה קצרה עם מי שעונה'] },
};
export const TASK_POOL = {
  content: [
    {
      text: 'לצלם את הרילס של יום חמישי ("השחקן הבא")', mins: 45, kind: 'content',
      steps: ['לכתוב 3 משפטים על 12 השבועות, ואת ההזמנה בסוף', 'לצלם על המגרש בטייק אחד', 'לתזמן לחמישי ב-19:30'],
      short: { text: 'לצלם את הרילס בטייק אחד, בלי עריכה', mins: 20, steps: ['לצלם על המגרש בטייק אחד', 'לתזמן לחמישי ב-19:30'] },
    },
    { text: 'לכתוב פוסט תשובה ל"הוא כבר בקבוצה, למה אימון אישי?"', mins: 30, kind: 'content', steps: ['לרשום 3 דברים שאימון אישי נותן והקבוצה לא', 'לכתוב את הפוסט', 'לתזמן ב"מכונת תוכן"'] },
    { text: 'לפתוח הרשמה למחנה החנוכה בדף הנחיתה', mins: 30, kind: 'content', steps: ['לקבוע את 4 הבקרים', 'לעדכן את הדף של המחנה', 'לפרסם סטורי עם הקישור'] },
  ],
  system: [
    {
      text: 'להתקדם במסע: שיחת אימון אחת ב"חדר התרגול" (שלב 12)', mins: 25, kind: 'system', link: 'חדר התרגול',
      steps: ['לפתוח את "חדר התרגול"', 'שיחת אימון מול הורה שאומר "2,700 ₪ זה הרבה"', 'לשמור את התשובה בדף ההתנגדויות'],
      short: { text: 'שיחת אימון קצרה אחת ב"חדר התרגול"', mins: 10, steps: ['לפתוח את "חדר התרגול"', 'שיחה אחת, רמה 1'] },
    },
    { text: 'לבנות ב"מכונת תוכן" את התוכנית לשבוע הבא', mins: 20, kind: 'system', link: 'מכונת תוכן', steps: ['לפתוח את "מכונת תוכן"', 'לבחור 3 רעיונות', 'לאשר את התוכנית'] },
    { text: 'לעדכן את "העסק במספרים" עם המחיר החדש של "השחקן הבא"', mins: 15, kind: 'system', link: 'העסק במספרים', steps: ['לפתוח את "העסק במספרים"', 'לעדכן את המחיר', 'לבדוק את היעד החדש'] },
  ],
};

// Past weeks: leads as in the finance center's CRM weeks.
export const HISTORY = [
  { week: '8-14.11', done: 2, focus: 'להביא יותר פניות', leads: 12, closes: 2, revenue: 1040 },
  { week: '1-7.11', done: 3, focus: 'לסגור את מי שכבר דיבר איתך', leads: 9, closes: 2, revenue: 3920 },
  { week: '25-31.10', done: 3, focus: 'להביא יותר פניות', leads: 6, closes: 1, revenue: 0 },
  { week: '18-24.10', done: 1, focus: 'להתחיל לפרסם', leads: 17, closes: 1, revenue: 890 },
];

// 30 hours a week for the business (persona), and the labels in the masculine.
export const SCENARIOS = Object.fromEntries(Object.entries(BASE_SCENARIOS).map(([k, v]) => [k, {
  ...v,
  label: v.label.replace('פעילה', 'פעיל'),
  hoursWeek: v.hoursWeek === 20 ? 30 : 15,
}]));
