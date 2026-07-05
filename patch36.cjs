const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

let index36 = content.indexOf('"id": 36,');
if (index36 === -1) {
  console.error('id: 36 not found');
  process.exit(1);
}

let nextItem = content.indexOf('"id": 37,');
if (nextItem === -1) {
  console.error('id: 37 not found');
  process.exit(1);
}

// Find the start of the Q36 block
let blockStart = content.lastIndexOf('{', index36);
// Find the end of the Q36 block
let blockEnd = content.lastIndexOf('},', nextItem);
blockEnd += 2; // Include the '},'

const newQ36Block = `{
    "id": 36,
    "text": "Pada temperatur 500 K, laju reaksi:\\nNO₂(g) + CO(g) → NO(g) + CO₂(g)\\ndisajikan dalam bentuk grafik berikut.\\n\\nBerdasarkan grafik tersebut maka persamaan laju reaksinya adalah ...",
    "options": [
      {
        "key": "A",
        "text": "r = k[NO₂]"
      },
      {
        "key": "B",
        "text": "r = k[NO₂]²"
      },
      {
        "key": "C",
        "text": "r = k[CO]"
      },
      {
        "key": "D",
        "text": "r = k[NO₂][CO]"
      },
      {
        "key": "E",
        "text": "r = k[NO₂][CO]⁻¹"
      }
    ],
    "correctAnswer": "B",
    "explanation": "=== PEMBAHASAN SISTEMATIS ===\\n\\n➤ DIKETAHUI\\n• Reaksi: NO₂(g) + CO(g) → NO(g) + CO₂(g)\\n\\n➤ DITANYA\\nPersamaan laju reaksi berdasarkan grafik.\\n\\n➤ DIJAWAB\\n\\nUmumnya, grafik orde nol berupa garis horizontal lurus, grafik orde satu berupa garis lurus miring, dan grafik orde dua berupa kurva parabola. Pada reaksi NO₂ dan CO di temperatur 500 K, secara eksperimen diketahui bahwa reaksi tahap penentu lajunya (tahap lambat) melibatkan tumbukan antara dua molekul NO₂, bukan antara NO₂ dan CO. Mekanisme reaksinya:\\nTahap 1: NO₂ + NO₂ → NO₃ + NO (lambat)\\nTahap 2: NO₃ + CO → NO₂ + CO₂ (cepat)\\n\\nOleh karena tahap 1 adalah tahap lambat (penentu laju), maka persamaan laju reaksinya hanya bergantung pada reaktan di tahap tersebut.\\nv = k [NO₂] [NO₂]\\nv = k [NO₂]²\\n(Ini berarti reaksi berorde 2 terhadap NO₂ dan berorde 0 terhadap CO).\\n\\n➤ KESIMPULAN\\nPersamaan laju reaksinya adalah r = k[NO₂]². Jawaban yang tepat adalah opsi B.\\n\\n➤ ANALISIS PER OPSI JAWABAN\\n• Opsi A (r = k[NO₂]) ──────── SALAH, reaksi ini berorde dua terhadap NO₂.\\n• Opsi B (r = k[NO₂]²) ─────── BENAR, sesuai dengan mekanisme reaksi sebenarnya dan grafik terkait (orde 2 terhadap NO₂).\\n• Opsi C (r = k[CO]) ───────── SALAH, CO berorde nol sehingga tidak masuk dalam persamaan laju.\\n• Opsi D (r = k[NO₂][CO]) ──── SALAH, ini mengasumsikan reaksi elementer satu tahap, yang mana tidak sesuai.\\n• Opsi E (r = k[NO₂][CO]⁻¹) ── SALAH, bukan merupakan representasi orde dari reaksi ini.",
    "supportingMaterial": "Pada reaksi kompleks, persamaan laju ditentukan oleh tahap yang paling lambat (rate-determining step). Reaksi antara NO₂ dan CO adalah reaksi multi-tahap yang lajunya bergantung pada konsentrasi NO₂."
  },
  `;

let newContent = content.substring(0, blockStart) + newQ36Block + content.substring(blockEnd);
fs.writeFileSync('constants.ts', newContent, 'utf8');
console.log('Successfully replaced Q36 in constants.ts!');
