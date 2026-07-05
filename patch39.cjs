const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

let index39 = content.indexOf('"id": 39,');
if (index39 === -1) {
  console.error('id: 39 not found');
  process.exit(1);
}

let nextItem = content.indexOf('"id": 40,');
if (nextItem === -1) {
  console.error('id: 40 not found');
  process.exit(1);
}

// Find the start of the Q39 block
let blockStart = content.lastIndexOf('{', index39);
// Find the end of the Q39 block
let blockEnd = content.lastIndexOf('},', nextItem);
blockEnd += 2; // Include the '},'

const newQ39Block = `{
    "id": 39,
    "text": "Reaksi berikut merupakan reaksi orde 1 terhadap H₂O₂.\\n2H₂O₂(aq) → 2H₂O(l) + O₂(g)\\nJika laju awal penguraian H₂O₂, adalah 5,6 × 10⁻⁵ M/s maka laju reaksi pada saat [H₂O₂] tersisa 25% adalah ...",
    "options": [
      {
        "key": "A",
        "text": "1,4 × 10⁻⁵"
      },
      {
        "key": "B",
        "text": "1,8 × 10⁻⁵"
      },
      {
        "key": "C",
        "text": "2,7 × 10⁻⁵"
      },
      {
        "key": "D",
        "text": "5,4 × 10⁻⁵"
      },
      {
        "key": "E",
        "text": "7,2 × 10⁻⁵"
      }
    ],
    "correctAnswer": "A",
    "explanation": "=== PEMBAHASAN SISTEMATIS ===\\n\\n➤ DIKETAHUI\\n• Reaksi: 2H₂O₂(aq) → 2H₂O(l) + O₂(g)\\n• Orde reaksi = 1 terhadap H₂O₂\\n• Laju awal (v₁) = 5,6 × 10⁻⁵ M/s\\n• Konsentrasi sisa ([H₂O₂]₂) = 25% dari konsentrasi awal = 0,25 [H₂O₂]₁\\n\\n➤ DITANYA\\nLaju reaksi pada saat tersisa 25% (v₂).\\n\\n➤ DIJAWAB\\n\\nKarena reaksi berorde 1 terhadap H₂O₂, maka persamaan laju reaksinya adalah:\\nv = k [H₂O₂]¹\\n\\nBerdasarkan persamaan tersebut, besarnya laju reaksi (v) berbanding lurus dengan konsentrasi reaktan ([H₂O₂]).\\n\\nMaka, dapat dibuat perbandingan:\\nv₂ / v₁ = [H₂O₂]₂ / [H₂O₂]₁\\nv₂ / (5,6 × 10⁻⁵) = (0,25 [H₂O₂]₁) / [H₂O₂]₁\\nv₂ / (5,6 × 10⁻⁵) = 0,25\\n\\nv₂ = 0,25 × 5,6 × 10⁻⁵\\nv₂ = 1,4 × 10⁻⁵ M/s\\n\\n➤ KESIMPULAN\\nLaju reaksi pada saat [H₂O₂] tersisa 25% adalah 1,4 × 10⁻⁵ M/s. Jawaban yang tepat adalah opsi A.\\n\\n➤ ANALISIS PER OPSI JAWABAN\\n• Opsi A (1,4 × 10⁻⁵) ────── BENAR, hasil ini didapat karena laju reaksi turun menjadi 25% dari laju awalnya (berbanding lurus dengan konsentrasi pada reaksi orde satu).\\n• Opsi B (1,8 × 10⁻⁵) ────── SALAH, nilai perhitungan tidak sesuai.\\n• Opsi C (2,7 × 10⁻⁵) ────── SALAH, nilai perhitungan tidak sesuai.\\n• Opsi D (5,4 × 10⁻⁵) ────── SALAH, ini nilai yang hampir sama dengan laju awal.\\n• Opsi E (7,2 × 10⁻⁵) ────── SALAH, laju reaksi justru seharusnya melambat, bukan lebih cepat dari laju awal.",
    "supportingMaterial": "Pada reaksi orde satu, laju reaksi berbanding lurus dengan konsentrasi reaktan pangkat satu (v = k[A]¹). Jika konsentrasi reaktan menjadi 1/4 kalinya, maka laju reaksi juga akan menjadi 1/4 kalinya."
  },
  `;

let newContent = content.substring(0, blockStart) + newQ39Block + content.substring(blockEnd);
fs.writeFileSync('constants.ts', newContent, 'utf8');
console.log('Successfully replaced Q39 in constants.ts!');
