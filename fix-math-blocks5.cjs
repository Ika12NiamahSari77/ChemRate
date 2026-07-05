const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

function wrapMathBlocks(text) {
  const lines = text.split('\n');
  let newLines = [];
  let inBlock = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // We consider a line part of a math block if it starts with at least 1 space
    // and is not a bullet point or standard text.
    // Actually, any math equation we wrote manually starts with at least 1 space.
    // The fraction bars ── always have spaces.
    // If we just check for /^\s{2,}/ we might be safe.
    
    if (/^\s{2,}/.test(line)) {
      if (!inBlock) {
        inBlock = true;
        newLines.push('```text');
      }
      newLines.push(line);
    } else if (inBlock && line.trim() !== '' && !/^\s{2,}/.test(line)) {
      inBlock = false;
      newLines.push('```');
      newLines.push(line);
    } else if (inBlock && line.trim() === '') {
       let nextIsMath = false;
       for (let j = i + 1; j < lines.length; j++) {
         if (lines[j].trim() !== '') {
           nextIsMath = /^\s{2,}/.test(lines[j]);
           break;
         }
       }
       if (nextIsMath) {
         newLines.push(line);
       } else {
         inBlock = false;
         newLines.push('```');
         newLines.push(line);
       }
    } else {
      newLines.push(line);
    }
  }
  if (inBlock) {
    newLines.push('```');
  }
  return newLines.join('\n');
}

const match = content.match(/export const QUESTIONS.*?=\s*([\s\S]*?)(?=\nexport const GLOSSARY)/);
if (match) {
  let arrayStr = match[1].replace(/;\s*$/, '');
  const questions = eval(arrayStr);

  questions.forEach(q => {
    let exp = q.explanation;
    if (exp && exp.includes('──')) {
       exp = exp.replace(/```text\n/g, '');
       exp = exp.replace(/```\n/g, '');
       exp = exp.replace(/```/g, '');
       q.explanation = wrapMathBlocks(exp);
    }
  });

  const newQuestionsStr = JSON.stringify(questions, null, 2).replace(/"([^"]+)":/g, '$1:');
  
  const glossaryMatch = content.match(/(export const GLOSSARY[\s\S]*)$/);
  const glossaryStr = glossaryMatch ? glossaryMatch[1] : '';

  const finalContent = `import { Question, GlossaryItem } from './types';\n\nexport const QUESTIONS: Question[] = ${newQuestionsStr};\n\n${glossaryStr}`;
  
  fs.writeFileSync('constants.ts.fixed15', finalContent, 'utf8');
}
