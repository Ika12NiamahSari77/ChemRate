const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

const match = content.match(/export const QUESTIONS.*?=\s*([\s\S]*?)(?=\nexport const GLOSSARY)/);
if (match) {
  let arrayStr = match[1].replace(/;\s*$/, '');
  const questions = eval(arrayStr);

  questions.forEach(q => {
    if (q.explanation && q.explanation.includes('─')) {
      let lines = q.explanation.split('\n');
      let newLines = [];
      let i = 0;
      while (i < lines.length) {
        if (lines[i].includes('─') && !lines[i].match(/[a-zA-Z]/) && lines[i].includes('─') && lines[i].trim().startsWith('─')) {
           // We might have caught a fraction bar, but wait:
           // Opsi A ── SALAH
           // This has letters. My condition !lines[i].match(/[a-zA-Z]/) handles that.
           // However, what if it's just a bullet point `• Opsi A ── SALAH`? It has letters.
           // What if it's `   ──────── = ─── `? This starts with space, then ─, no letters.
           // Let's refine the condition.
        }
        i++;
      }
    }
  });
}
