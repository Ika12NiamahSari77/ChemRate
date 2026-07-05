const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');
const match = content.match(/export const QUESTIONS.*?=\s*([\s\S]*?)(?=\nexport const GLOSSARY)/);

if (match) {
  let arrayStr = match[1].replace(/;\s*$/, '');
  const questions = eval(arrayStr);

  questions.forEach(q => {
    if (q.explanation && q.explanation.includes('─')) {
      const lines = q.explanation.split('\n');
      let newLines = [];
      let i = 0;
      while(i < lines.length) {
        const line = lines[i];
        if (line.includes('──')) {
          let prevLine = newLines.pop() || '';
          let nextLine = lines[i+1] || '';
          
          // Let's do a simple heuristic.
          // Replace fraction blocks with a simple linear representation.
          // Usually they look like:
          // A       C
          // ───  =  ───  =  E
          // B       D
          
          let parts = line.split('=');
          
          // if it's too complex, let's just log it to see
          console.log(`Q${q.id} block:\n${prevLine}\n${line}\n${nextLine}\n`);
          i += 2;
        } else {
          newLines.push(line);
          i++;
        }
      }
    }
  });
}
