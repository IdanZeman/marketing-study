// עוזר לקישורים פנימיים שמכבד את ה-base (GitHub Pages מגיש תחת /<repo>/).
// import.meta.env.BASE_URL מסתיים תמיד ב-'/' (למשל '/' או '/repo/').
const base = import.meta.env.BASE_URL;

export function url(path = '/') {
  return base.replace(/\/$/, '') + '/' + String(path).replace(/^\//, '');
}
