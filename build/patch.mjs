// Eski o'rnatuvchidan chiqarilgan main.js da faqat sinov muddatini almashtiradi.
import fs from 'node:fs';
const p = process.argv[2];
let s = fs.readFileSync(p, 'utf8');
const r = (a, b) => {
  if (s.split(a).length !== 2) throw new Error(`Topilmadi yoki bir nechta: ${a}`);
  s = s.replace(a, () => b);
};
r('// Trial build: works through 31 December 2026, until 1 January 2027 00:00 Tashkent time (UTC+5).',
  '// Trial build: works through 1 June 2027, until 2 June 2027 00:00 Tashkent time (UTC+5).');
r('Date.UTC(2026, 11, 31, 19, 0, 0)', 'Date.UTC(2027, 5, 1, 19, 0, 0)');
r('31-dekabr 2026 (shu kun ham)', '1-iyun 2027 (shu kun ham)');
r('31-dekabr 2026 gacha amal qilgan', '1-iyun 2027 gacha amal qilgan');
r('// reaching the deadline once, keeps the program locked.\n',
  '// reaching the deadline once, keeps the program locked. The lock belongs to the\n// deadline it was written for: a newer build with a later deadline opens again.\n');
r('if (state.expired || now >= DEADLINE)', 'if ((state.expired && state.deadline === DEADLINE) || now >= DEADLINE)');
r('expired: true });', 'expired: true, deadline: DEADLINE });');
r('expired: false });\n  return', 'expired: false, deadline: DEADLINE });\n  return');
fs.writeFileSync(p, s);
