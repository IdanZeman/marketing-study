// חילוץ תוכן מחומרי הקורס → תיקיית האתר.
// (1) מעתיק סיכומים 1–6 ל-src/content/lessons/  (2) מחלץ מילון מאוחד → src/data/glossary.json
// אין המצאת תוכן — רק העברה/ארגון של מה שקיים במקור.
import { readFileSync, writeFileSync, mkdirSync, existsSync, copyFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SRC = 'C:/Users/Idanze/Downloads/dmc-extract/digital-marketing-course';
const SUMMARIES = join(SRC, 'summaries');
const LESSONS_OUT = join(ROOT, 'src', 'content', 'lessons');
const DATA_OUT = join(ROOT, 'src', 'data');

mkdirSync(LESSONS_OUT, { recursive: true });
mkdirSync(DATA_OUT, { recursive: true });

// ---- (1) העתקת סיכומים 1–6 (verbatim; שיעור 7 מחובר ידנית בנפרד) ----
for (let n = 1; n <= 6; n++) {
  const src = join(SUMMARIES, `lesson-0${n}.md`);
  const dst = join(LESSONS_OUT, `${n}.md`);
  copyFileSync(src, dst);
  console.log(`copied lesson ${n}`);
}

// ---- (2) חילוץ מילון מאוחד ----
const norm = (t) => t.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
const key = (t) => norm(t).toLowerCase().replace(/[()·.,"']/g, '').replace(/\s+/g, '');

const entries = [];
for (let n = 1; n <= 7; n++) {
  const file = n <= 6 ? join(SUMMARIES, `lesson-0${n}.md`)
                      : join(LESSONS_OUT, '7.md'); // אם קיים סיכום שיעור 7
  if (!existsSync(file)) continue;
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  let inGloss = false;
  for (const line of lines) {
    if (/^##\s/.test(line)) {
      inGloss = /מילון|מונחון/.test(line);
      continue;
    }
    if (!inGloss) continue;
    if (!line.trim().startsWith('|')) continue;
    const cells = line.split('|').map((c) => c.trim());
    // cells[0] ריק (לפני ה-|), cells[1]=מונח, cells[2]=הגדרה
    const term = norm(cells[1] || '');
    const def = norm(cells[2] || '');
    if (!term || !def) continue;
    if (/^-+$/.test(term) || /^-+$/.test(def)) continue;                 // separator row
    if (/^(מונח|מושג)$/.test(term) || /הגדרה|פירוש/.test(def)) continue; // header row
    entries.push({ term, def, lesson: n });
  }
}

// dedupe: מפתח מנורמל; שומר הגדרה ראשונה + רשימת שיעורים
const map = new Map();
for (const e of entries) {
  const k = key(e.term);
  if (!map.has(k)) map.set(k, { term: e.term, def: e.def, lessons: [e.lesson] });
  else {
    const cur = map.get(k);
    if (!cur.lessons.includes(e.lesson)) cur.lessons.push(e.lesson);
    if (e.def.length > cur.def.length) cur.def = e.def; // שומר את ההגדרה המפורטת יותר
  }
}
const glossary = [...map.values()].sort((a, b) => a.term.localeCompare(b.term, 'he'));
writeFileSync(join(DATA_OUT, 'glossary.json'), JSON.stringify(glossary, null, 2), 'utf8');
console.log(`glossary: ${entries.length} rows → ${glossary.length} unique terms`);

// ---- (3) העתקת תמונות שקופיות → public/slides + מניפסט ----
const DECKS = join(SRC, 'decks');
const SLIDES_OUT = join(ROOT, 'public', 'slides');
const manifest = {};
for (const deck of ['deck-01', 'deck-02', 'deck-03', 'deck-04', 'deck-05', 'deck-06']) {
  const srcDir = join(DECKS, deck, 'slides');
  if (!existsSync(srcDir)) continue;
  const dstDir = join(SLIDES_OUT, deck);
  mkdirSync(dstDir, { recursive: true });
  const files = readdirSync(srcDir).filter((f) => /\.jpe?g$/i.test(f)).sort();
  for (const f of files) copyFileSync(join(srcDir, f), join(dstDir, f));
  manifest[deck] = files;
}
writeFileSync(join(DATA_OUT, 'slides.json'), JSON.stringify(manifest, null, 2), 'utf8');
console.log('slides: ' + Object.entries(manifest).map(([k, v]) => `${k}=${v.length}`).join(' '));
