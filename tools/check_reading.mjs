// 읽기 자료 점검: 뜻이 없는 낱말, 지문에 없는 words, 정답 번호와 겹친 id. 쓰는 법: node tools/check_reading.mjs [-v]
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('..', import.meta.url));
globalThis.window = {};
for (const f of ['reading.js', 'rdaily.js', 'dict.js']) (0, eval)(fs.readFileSync(dir + f, 'utf8'));
const { DICT, lemma } = window.WORDS, SETS = window.RDAILY, RD = window.READING;
// 뜻을 달지 않는 말: 관사, 시각, 사람·지명
const SKIP = new Set('a an the m p Bennett Cho Daniel Laura Mark Evans Susan Reed Helen Moore Fairview James Porter Carter Hillside Ortiz Grant Cole Mr Ms B K e.g'.split(' '));
let bad = 0; const no = m => { bad++; console.log('!', m) }, used = new Map(), hit = new Set();
const scan = (where, s, phrases = []) => {
  let t = s; phrases.forEach(p => { t = t.replace(new RegExp(`(?<![\\w-])${p[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}s?(?![\\w-])`, 'gi'), ' ') });
  for (const m of t.matchAll(/[A-Za-z][A-Za-z'-]*/g)) { const w = m[0].replace(/['-]+$/, ''); if (SKIP.has(w) || SKIP.has(w.toLowerCase())) continue;
    const l = lemma(w); if (!l) no(`${where}: 뜻 없음 "${w}"`); else { hit.add(l); if (l !== w.toLowerCase()) used.set(w.toLowerCase(), l) } } };
const quiz = (where, q) => { if (q.o.length !== 4 || !(q.c >= 0 && q.c < 4) || new Set(q.o).size !== 4) no(`${where}: 보기나 정답 번호`); if (!q.why || !q.k) no(`${where}: 풀이 없음`) };
const passage = (where, p) => { const all = p.p.join('\n');
  p.words.forEach(w => { if (!new RegExp(`(?<![\\w-])${w[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`, 'i').test(all) && ![...all.matchAll(/[A-Za-z-]+/g)].some(m => lemma(m[0]) === w[0])) no(`${where}: 지문에 없는 말 "${w[0]}"`) });
  scan(where, all, p.words); p.q.forEach((q, i) => { quiz(`${where} ${i + 1}`, q); scan(`${where} 질문 ${i + 1}`, q.q, p.words) }) };
const ids = new Set();
SETS.forEach(s => { if (ids.has(s.id)) no('겹친 id ' + s.id); ids.add(s.id); if (s.g.length !== 5) no(s.id + ': 문법 5개가 아님');
  s.g.forEach((q, i) => { quiz(`${s.id} 문법 ${i + 1}`, q); if (!q.ko) no(`${s.id} 문법 ${i + 1}: 우리말 없음`); scan(`${s.id} 문법 ${i + 1}`, q.q.replace('____', ' ')) });
  passage(s.id + 'a', s.a); passage(s.id + 'b', s.b);
  const n = p => p.p.join(' ').split(/\s+/).length; console.log(s.id, s.topic, `짧은 글 ${n(s.a)}단어, 긴 글 ${n(s.b)}단어`) });
RD.pages.forEach((p, i) => { if (p.p) passage('rc1 ' + p.name, p); else scan('rc1 ' + (i + 1), p.q[0].q.replace('____', ' ')) });
if (process.argv[2] === '-v') { console.log([...used].map(x => x.join('>')).join(' ')); console.log('안 쓰인 뜻:', Object.keys(DICT).filter(k => !hit.has(k)).join(' ')) }
console.log(bad ? `문제 ${bad}개` : `이상 없음. 낱말 ${Object.keys(DICT).length}개`); process.exit(bad ? 1 : 0);
