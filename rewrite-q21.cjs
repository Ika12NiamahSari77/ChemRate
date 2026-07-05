const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');
const match = content.match(/export const QUESTIONS.*?=\s*([\s\S]*?)(?=\nexport const GLOSSARY)/);

if (match) {
  let arrayStr = match[1].replace(/;\s*$/, '');
  const questions = eval(arrayStr);

  const formatExplanation = (exp) => {
    let newExp = exp;
    
    // Replace Langkah 1 Br2
    newExp = newExp.replace(/Langkah 1, mencari berapa kali konsentrasi Br₂ berubah:\n\(\[Br₂\]₂ \/ \[Br₂\]₁\) = \(0,10 \/ 0,050\) = 2\nArtinya konsentrasi Br₂ dinaikkan 2 kali./g, 
`**Langkah 1: Menentukan perubahan konsentrasi Br₂**
\`\`\`text
[Br₂]₂ / [Br₂]₁ = 0,10 / 0,050 = 2
\`\`\`
*Artinya konsentrasi Br₂ dinaikkan 2 kali lipat.*`);

    // Replace Langkah 2 Br2
    newExp = newExp.replace(/Langkah 2, mencari berapa kali laju reaksi berubah:\n\(v₂ \/ v₁\) = \(5,7 × 10⁻⁵ \/ 5,7 × 10⁻⁵\) = 1\nArtinya laju reaksi tidak berubah sama sekali, meskipun konsentrasi Br₂ dinaikkan 2 kali./g,
`**Langkah 2: Menentukan perubahan laju reaksi (v)**
\`\`\`text
v₂ / v₁ = (5,7 × 10⁻⁵) / (5,7 × 10⁻⁵) = 1
\`\`\`
*Artinya laju reaksi tidak berubah sama sekali, meskipun konsentrasi Br₂ dinaikkan.*`);

    // Replace Langkah 3 Br2
    newExp = newExp.replace(/Langkah 3, mencari orde reaksi dengan mencoba nilai n:\nJika n = 0, maka 2⁰ = 1. Hasil ini cocok dengan rasio laju reaksi yang bernilai 1.\n\nMaka orde reaksi terhadap Br₂ adalah 0./g,
`**Langkah 3: Menentukan orde reaksi (n)**
\`\`\`text
(2)ⁿ = 1  =>  n = 0
\`\`\`
*Maka orde reaksi terhadap Br₂ adalah 0.*`);


    // Replace Langkah 1 CH3COCH3
    newExp = newExp.replace(/Langkah 1, mencari berapa kali konsentrasi aseton berubah:\n\(\[CH₃COCH₃\]₅ \/ \[CH₃COCH₃\]₁\) ≈ \(0,40 \/ 0,30\) ≈ 1,33\nArtinya konsentrasi aseton dinaikkan sekitar 1,33 kali./g,
`**Langkah 1: Menentukan perubahan konsentrasi aseton**
\`\`\`text
[CH₃COCH₃]₅ / [CH₃COCH₃]₁ = 0,40 / 0,30 = 1,33
\`\`\`
*Artinya konsentrasi aseton dinaikkan 1,33 kali lipat.*`);

    // Replace Langkah 2 CH3COCH3
    newExp = newExp.replace(/Langkah 2, mencari berapa kali laju reaksi berubah:\n\(v₅ \/ v₁\) ≈ \(7,6 × 10⁻⁵ \/ 5,7 × 10⁻⁵\) ≈ 1,33\nArtinya laju reaksi juga naik sekitar 1,33 kali, sebanding dengan kenaikan konsentrasi aseton./g,
`**Langkah 2: Menentukan perubahan laju reaksi (v)**
\`\`\`text
v₅ / v₁ = (7,6 × 10⁻⁵) / (5,7 × 10⁻⁵) = 1,33
\`\`\`
*Artinya laju reaksi juga naik 1,33 kali.*`);

    // Replace Langkah 3 CH3COCH3
    newExp = newExp.replace(/Langkah 3, mencari orde reaksi dengan mencoba nilai n:\nJika n = 1, maka 1,33¹ = 1,33. Hasil ini cocok dengan rasio laju reaksi yang bernilai 1,33.\n\nMaka orde reaksi terhadap CH₃COCH₃ adalah 1./g,
`**Langkah 3: Menentukan orde reaksi (n)**
\`\`\`text
(1,33)ⁿ = 1,33  =>  n = 1
\`\`\`
*Maka orde reaksi terhadap CH₃COCH₃ adalah 1.*`);


    // Replace Langkah 1 H+ (3 vs 1)
    newExp = newExp.replace(/Langkah 1, mencari berapa kali konsentrasi H⁺ berubah:\n\(\[H⁺\]₃ \/ \[H⁺\]₁\) = \(0,10 \/ 0,050\) = 2\nArtinya konsentrasi H⁺ dinaikkan 2 kali./g,
`**Langkah 1: Menentukan perubahan konsentrasi H⁺**
\`\`\`text
[H⁺]₃ / [H⁺]₁ = 0,10 / 0,050 = 2
\`\`\`
*Artinya konsentrasi H⁺ dinaikkan 2 kali lipat.*`);

    // Replace Langkah 2 H+ (3 vs 1)
    newExp = newExp.replace(/Langkah 2, mencari berapa kali laju reaksi berubah:\n\(v₃ \/ v₁\) ≈ \(1,2 × 10⁻⁴ \/ 5,7 × 10⁻⁵\) ≈ 2,1\nArtinya laju reaksi naik sekitar 2,1 kali./g,
`**Langkah 2: Menentukan perubahan laju reaksi (v)**
\`\`\`text
v₃ / v₁ = (1,2 × 10⁻⁴) / (5,7 × 10⁻⁵) ≈ 2,1
\`\`\`
*Artinya laju reaksi naik sekitar 2,1 kali.*`);

    // Replace Langkah 3 H+ (3 vs 1)
    newExp = newExp.replace(/Langkah 3, mencari orde reaksi dengan mencoba nilai n:\nJika n = 1, maka 2¹ = 2. Hasil ini mendekati rasio laju reaksi yang bernilai 2,1, dengan selisih kecil yang wajar terjadi karena pembulatan data pada tabel percobaan.\n\nMaka orde reaksi terhadap H⁺ adalah 1./g,
`**Langkah 3: Menentukan orde reaksi (n)**
\`\`\`text
(2)ⁿ ≈ 2,1  =>  n = 1
\`\`\`
*Maka orde reaksi terhadap H⁺ adalah 1.*`);


    // Replace Langkah 1 H+ (4 vs 1)
    newExp = newExp.replace(/Langkah 1, mencari berapa kali konsentrasi H⁺ berubah:\n\(\[H⁺\]₁ \/ \[H⁺\]₄\) = \(0,050 \/ 0,010\) = 5\nArtinya konsentrasi H⁺ dinaikkan 5 kali./g,
`**Langkah 1: Menentukan perubahan konsentrasi H⁺ (Pembanding Alternatif)**
\`\`\`text
[H⁺]₁ / [H⁺]₄ = 0,050 / 0,010 = 5
\`\`\`
*Artinya konsentrasi H⁺ dinaikkan 5 kali lipat.*`);

    // Replace Langkah 2 H+ (4 vs 1)
    newExp = newExp.replace(/Langkah 2, mencari berapa kali laju reaksi berubah:\n\(v₁ \/ v₄\) = \(5,7 × 10⁻⁵ \/ 1,0 × 10⁻⁵\) = 5,7\nArtinya laju reaksi naik 5,7 kali./g,
`**Langkah 2: Menentukan perubahan laju reaksi (v)**
\`\`\`text
v₁ / v₄ = (5,7 × 10⁻⁵) / (1,0 × 10⁻⁵) = 5,7
\`\`\`
*Artinya laju reaksi naik 5,7 kali.*`);

    // Replace Langkah 3 H+ (4 vs 1)
    newExp = newExp.replace(/Langkah 3, mencari orde reaksi dengan mencoba nilai n:\nJika n = 1, maka 5¹ = 5. Hasil ini mendekati rasio laju reaksi yang bernilai 5,7, dengan selisih yang masih wajar akibat pembulatan angka pada data percobaan./g,
`**Langkah 3: Menentukan orde reaksi (n)**
\`\`\`text
(5)ⁿ ≈ 5,7  =>  n = 1
\`\`\`
*Hasil ini memvalidasi bahwa orde reaksi terhadap H⁺ adalah 1.*`);


    // For Q23, the H+ is 4 vs 1
    newExp = newExp.replace(/Langkah 1, mencari berapa kali konsentrasi H⁺ berubah:\n\(\[H⁺\]₄ \/ \[H⁺\]₁\) = \(0,010 \/ 0,050\) = 0,2\nArtinya konsentrasi H⁺ diturunkan menjadi 0,2 kalinya./g,
`**Langkah 1: Menentukan perubahan konsentrasi H⁺**
\`\`\`text
[H⁺]₄ / [H⁺]₁ = 0,010 / 0,050 = 0,2
\`\`\`
*Artinya konsentrasi H⁺ diturunkan menjadi 0,2 kalinya.*`);

    newExp = newExp.replace(/Langkah 2, mencari berapa kali laju reaksi berubah:\n\(v₄ \/ v₁\) ≈ \(1,0 × 10⁻⁵ \/ 5,7 × 10⁻⁵\) ≈ 0,175\nArtinya laju reaksi turun menjadi sekitar 0,175 kalinya./g,
`**Langkah 2: Menentukan perubahan laju reaksi (v)**
\`\`\`text
v₄ / v₁ = (1,0 × 10⁻⁵) / (5,7 × 10⁻⁵) ≈ 0,175
\`\`\`
*Artinya laju reaksi turun menjadi sekitar 0,175 kalinya.*`);

    // Orde total reaksi
    newExp = newExp.replace(/Orde total = orde CH₃COCH₃ \+ orde Br₂ \+ orde H⁺\nOrde total = 1 \+ 0 \+ 1\nOrde total = 2/g,
`\`\`\`text
Orde total = Orde CH₃COCH₃ + Orde Br₂ + Orde H⁺
Orde total = 1 + 0 + 1 = 2
\`\`\``);

    return newExp;
  };

  questions.forEach(q => {
    if (q.id === 21 || q.id === 22 || q.id === 23) {
      q.explanation = formatExplanation(q.explanation);
    }
  });

  const newQuestionsStr = JSON.stringify(questions, null, 2).replace(/"([^"]+)":/g, '$1:');
  const glossaryMatch = content.match(/(export const GLOSSARY[\s\S]*)$/);
  const glossaryStr = glossaryMatch ? glossaryMatch[1] : '';

  const finalContent = `import { Question, GlossaryItem } from './types';\n\nexport const QUESTIONS: Question[] = ${newQuestionsStr};\n\n${glossaryStr}`;
  
  fs.writeFileSync('constants.ts', finalContent, 'utf8');
  console.log("Rewrote explanations for Q21, 22, 23 with structured markdown.");
}
