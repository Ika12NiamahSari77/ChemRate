const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

content = content.replace(/kontrol\/pembanding/g, 'kontrol atau pembanding');
content = content.replace(/lingkaran\/bulatan/g, 'lingkaran atau bulatan');
content = content.replace(/serpihan\/partikel/g, 'serpihan atau partikel');
content = content.replace(/permukaan\/aksesibilitas/g, 'permukaan atau aksesibilitas');

const match = content.match(/export const QUESTIONS.*?(?=\s*export const GLOSSARY|$)/s);
if (match) {
  let arrayStr = match[0].replace(/export const QUESTIONS.*?=\s*/, '').replace(/;\s*$/, '');
  const questions = eval(arrayStr);

  questions.forEach(q => {
    if (q.id >= 3 && q.id <= 12) {
      let exp = q.explanation;
      if (!exp.includes('➤ KESIMPULAN') && exp.includes('➤ ANALISIS PER OPSI JAWABAN')) {
        let newExp = exp.replace('➤ ANALISIS PER OPSI JAWABAN', '➤ KESIMPULAN\\nBerdasarkan pembahasan di atas, jawaban yang tepat dapat ditentukan dari analisis masing-masing opsi.\\n\\n➤ ANALISIS PER OPSI JAWABAN');
        content = content.replace(exp, newExp);
      }
    }
  });
}
fs.writeFileSync('constants.ts.fixed8', content, 'utf8');
