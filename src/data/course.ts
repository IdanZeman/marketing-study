// מקור יחיד למטא-דאטה של הקורס. כל הנתונים מתוך חומרי הקורס בלבד.
// (CLAUDE.md + סיכומים). deck ≠ מפגש: מצגת 4 משרתת מפגשים 4+5.

export interface LessonMeta {
  id: number;
  title: string;
  short: string;
  topics: string[];
  deck: string; // folder under public/slides
  slideLabel: string;
  duration?: string;
  notice?: string; // הבהרת נאמנות-למקור (פערי הקלטה וכו')
}

export const LESSONS: LessonMeta[] = [
  {
    id: 1,
    title: 'פתיחה, מבוא לשיווק דיגיטלי ומבוא לקידום אורגני',
    short: 'מבוא + SEO',
    topics: ['שיווק דיגיטלי', 'משפך שיווקי', '7 הערוצים', 'מבוא SEO', 'Backlinks', 'SERP'],
    deck: 'deck-01',
    slideLabel: '26 שקופיות',
    duration: '~2:25 שעות',
  },
  {
    id: 2,
    title: 'קידום אורגני — SEO לעומק',
    short: 'SEO לעומק',
    topics: ['מילות מפתח', 'Search Intent', 'E-E-A-T', 'On-Page', 'Schema', 'Core Web Vitals', 'טכני'],
    deck: 'deck-02',
    slideLabel: '28 שקופיות',
    duration: '~2:24 שעות',
  },
  {
    id: 3,
    title: 'GEO לעומק — מ-SEO ל-GEO',
    short: 'GEO',
    topics: ['ChatGPT', 'Perplexity', 'Gemini', 'Claude', 'RAG', 'ציטוט ואזכור', 'Schema דינמי'],
    deck: 'deck-03',
    slideLabel: '33 שקופיות',
    duration: '45:52 הוקלט (2:30 מתוכנן)',
    notice: 'שקופיות 1–16 (RAG, קלסטרים, 7 האלמנטים לציטוט ועוד) נלמדו בכיתה אך לא נכנסו להקלטה. הסיכום מכסה את מה שהוקלט; החלקים החסרים מסומנים בגוף העמוד כ"לא הוקלט" ומשלימים אותם מהמצגת.',
  },
  {
    id: 4,
    title: 'Google Ads בעידן ה-AI',
    short: 'Google Ads',
    topics: ['מבנה חשבון', 'המכרז', 'ציון איכות', 'CPC/CTR/CPA/ROAS', 'סוגי קמפיינים', 'התאמת מילים'],
    deck: 'deck-04',
    slideLabel: '35 שקופיות',
    duration: '~1:08 שעות',
  },
  {
    id: 5,
    title: 'המשך Google Ads — התאמות, Performance Max ומדידה',
    short: 'Google Ads (המשך)',
    topics: ['Performance Max', 'AI Max', 'מילים שליליות', 'Google Tag Manager', 'מדידת המרות'],
    deck: 'deck-04',
    slideLabel: '35 שקופיות (אותה מצגת של מפגש 4)',
    duration: '~1:05 שעות',
  },
  {
    id: 6,
    title: 'Meta Ads — פייסבוק ואינסטגרם + קמפיין גוגל לייב',
    short: 'Meta Ads',
    topics: ['מבנה חשבון Meta', 'מטרות קמפיין', 'קהלי יעד', 'Advantage+', 'Meta Pixel', 'A/B Testing'],
    deck: 'deck-05',
    slideLabel: '29 שקופיות (מסומנת LESSON 05)',
    duration: '~2:22 שעות',
  },
  {
    id: 7,
    title: 'GA4 + CRO — ניתוח, שיפור המרות וחזרה למבחן',
    short: 'GA4 + CRO',
    topics: ['Google Analytics 4', 'Events / Key Events', 'CRO', '4 גורמי המרה', 'Heatmaps', 'A/B Testing', 'חזרה למבחן'],
    deck: 'deck-06',
    slideLabel: '31 שקופיות',
    duration: '~2:30 שעות',
    notice: 'לשיעור זה אין סיכום מקורי בחבילת הקורס. הדף חובר מטקסט המצגת (deck-06) ומהתמלול — כל התוכן מהמקורות האלה בלבד.',
  },
];

// "מספרים שכדאי לזכור" — שיעור 1, שקופית 26.
export const KEY_NUMBERS = [
  { value: '99K', label: 'חיפושים בגוגל בכל שנייה' },
  { value: '27%', label: 'מהקליקים הולכים לתוצאה האורגנית הראשונה' },
  { value: '3 שניות', label: 'הזמן שלוקח לגולש להחליט אם להישאר' },
  { value: '75%', label: 'מהמשתמשים לא עוברים את עמוד 1 בתוצאות' },
];

// מבנה המבחן — מתוך שיעור 6 (הודעות) + מצגת deck-06 שקופית 27.
export const EXAM = {
  total: 100,
  americanCount: 14,
  americanPoints: 5,
  americanShare: 70,
  openCount: 3,
  openPoints: 10,
  openShare: 30,
  dateNote: '~21 ביולי (נאמר בשיעור — לאמת מול המודל)',
};
