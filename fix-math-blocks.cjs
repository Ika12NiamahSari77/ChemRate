const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

function wrapMathBlocks(text) {
  const lines = text.split('\n');
  let newLines = [];
  let inBlock = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // We consider a line part of a math block if it starts with at least 3 spaces
    // and is not an option line.
    if (/^\s{3,}/.test(line) && !line.trim().startsWith('•') && !line.trim().startsWith('-')) {
      if (!inBlock) {
        inBlock = true;
        newLines.push('```text');
      }
      newLines.push(line);
    } else if (inBlock && line.trim() !== '' && !/^\s{3,}/.test(line)) {
      inBlock = false;
      newLines.push('```');
      newLines.push(line);
    } else if (inBlock && line.trim() === '') {
       // empty line, keep it in block if the next line is also math
       // wait, checking next non-empty line
       let nextIsMath = false;
       for (let j = i + 1; j < lines.length; j++) {
         if (lines[j].trim() !== '') {
           nextIsMath = /^\s{3,}/.test(lines[j]);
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

const match = content.match(/export const QUESTIONS.*?(?=\s*export const GLOSSARY|$)/s);
if (match) {
  let arrayStr = match[0].replace(/export const QUESTIONS.*?=\s*/, '').replace(/;\s*$/, '');
  const questions = eval(arrayStr);

  let newContent = content;
  questions.forEach(q => {
    let exp = q.explanation;
    if (exp.includes('──')) {
       let newExp = wrapMathBlocks(exp);
       if (exp !== newExp) {
           if (q.id === 1) {
               console.log("=== AFTER ===");
               console.log(newExp);
           }
           // need to replace in content, carefully.
           // using JSON stringify to escape
           // Actually, since explanation is just a string, it's safer to reconstruct it or replace the exact block.
           // Since we can't reliably replace literal strings with newlines using simple replace on the raw file,
           // we can modify the questions array and write it back.
       }
    }
  });
}
