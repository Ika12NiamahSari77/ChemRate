const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');
const match = content.match(/export const QUESTIONS.*?=\s*([\s\S]*?)(?=\nexport const GLOSSARY)/);
if (match) {
  let arrayStr = match[1].replace(/;\s*$/, '');
  const questions = eval(arrayStr);

  questions.forEach(q => {
    if (q.explanation && q.explanation.includes('───')) {
       console.log("Q" + q.id);
    }
  });
}
