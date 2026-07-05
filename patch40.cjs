const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

let index40 = content.indexOf('"id": 40,');
if (index40 === -1) {
  console.error('id: 40 not found');
  process.exit(1);
}

let nextItem = content.indexOf('"id": 41,');
if (nextItem === -1) {
  // If Q41 not found, it might be the end of the array
  nextItem = content.indexOf(']', index40);
}

// Find the start of the Q40 block
let blockStart = content.lastIndexOf('{', index40);
// Find the end of the Q40 block
let blockEnd = content.lastIndexOf('},', nextItem);

if (blockEnd === -1 || blockEnd < blockStart) {
  blockEnd = content.indexOf('}', index40);
  blockEnd += 1;
} else {
  blockEnd += 2; // Include the '},'
}

const newQ40Block = `{
    "id": 40,
    "text": "Diberikan data percobaan dari reaksi:\\n2NO₂(g) → 2NO(g) + O₂(g)\\n\\n| Percobaan | [NO₂] awal (M) | Laju reaksi awal (M/s) |\\n| :---: | :---: | :---: |\\n| 1 | 0,01 | 7,1 × 10⁻⁵ |\\n| 2 | 0,02 | 28,0 × 10⁻⁵ |\\n\\nHarga tetapan laju reaksi (k) berdasarkan data pada tabel adalah ....",
    "options": [
      {
        "key": "A",
        "text": "0,01 L/mol.s"
      },
      {
        "key": "B",
        "text": "7,10 × 10⁻⁵ L/mol.s"
      },
      {
        "key": "C",
        "text": "1,4 × 10⁻² L/mol.s"
      },
      {
        "key": "D",
        "text": "0,71 L/mol.s"
      },
      {
        "key": "E",
        "text": "7,10 L/mol.s"
      }
    ],
    "correctAnswer": "D",
    "explanation": "=== PEMBAHASAN SISTEMATIS ===\\n\\n➤ DIKETAHUI\\n• Reaksi: 2NO₂(g) → 2NO(g) + O₂(g)\\n• Data Percobaan:\\n  - Percobaan 1: [NO₂] = 0,01 M, r = 7,1 × 10⁻⁵ M/s\\n  - Percobaan 2: [NO₂] = 0,02 M, r = 28,0 × 10⁻⁵ M/s\\n\\n➤ DITANYA\\nHarga tetapan laju reaksi (k).\\n\\n➤ DIJAWAB\\n\\n1. Menentukan Orde Reaksi terhadap NO₂ (misalkan x)\\nKita bandingkan data dari Percobaan 1 dan Percobaan 2:\\n(r₂ / r₁) = ([NO₂]₂ / [NO₂]₁)ˣ\\n(28,0 × 10⁻⁵ / 7,1 × 10⁻⁵) = (0,02 / 0,01)ˣ\\n3,94 ≈ 4 = 2ˣ\\nx = 2\\nJadi, reaksi ini berorde 2 terhadap NO₂.\\n\\nPersamaan laju reaksi: r = k [NO₂]²\\n\\n2. Menghitung Harga Tetapan Laju Reaksi (k)\\nKita dapat menggunakan data dari salah satu percobaan, misalnya Percobaan 1:\\nr₁ = k [NO₂]₁²\\n7,1 × 10⁻⁵ = k (0,01)²\\n7,1 × 10⁻⁵ = k (10⁻⁴)\\n\\nk = (7,1 × 10⁻⁵) / 10⁻⁴\\nk = 7,1 × 10⁻¹\\nk = 0,71\\n\\nKarena reaksi berorde 2, satuan k adalah M⁻¹.s⁻¹ atau L/(mol.s) atau L.mol⁻¹.s⁻¹.\\nJadi, k = 0,71 L/mol.s.\\n\\n➤ KESIMPULAN\\nHarga tetapan laju reaksi (k) adalah 0,71 L/mol.s. Jawaban yang tepat adalah opsi D.\\n\\n➤ ANALISIS PER OPSI JAWABAN\\n• Opsi A (0,01) ────────── SALAH, ini adalah konsentrasi awal pada percobaan 1.\\n• Opsi B (7,10 × 10⁻⁵) ─── SALAH, ini adalah laju reaksi awal pada percobaan 1.\\n• Opsi C (1,4 × 10⁻²) ──── SALAH, hasil perhitungan yang tidak tepat (mungkin salah pangkat atau salah kuadrat).\\n• Opsi D (0,71) ────────── BENAR, sesuai dengan hasil perhitungan menggunakan hukum laju reaksi orde 2.\\n• Opsi E (7,10) ────────── SALAH, kurang teliti dalam pembagian pangkat (10⁻⁵ dibagi 10⁻⁴ adalah 10⁻¹, bukan 10⁰).",
    "supportingMaterial": "Untuk mencari konstanta laju reaksi (k), pertama-tama kita harus menentukan orde reaksinya. Kemudian substitusikan nilai konsentrasi dan laju reaksi dari salah satu percobaan ke dalam persamaan laju."
  }
`;

// Add a comma if it's not the last element
if (content.substring(blockEnd, blockEnd + 10).includes(']')) {
  // It's the last element, no comma needed. Wait, in JSON arrays usually there's no trailing comma, but this is a TS file export.
  // We'll replace exactly what we found.
  let newContent = content.substring(0, blockStart) + newQ40Block + content.substring(blockEnd - (content.charAt(blockEnd - 1) === ',' ? 0 : 0));
  fs.writeFileSync('constants.ts', newContent, 'utf8');
} else {
  let newContent = content.substring(0, blockStart) + newQ40Block + content.substring(blockEnd - (content.charAt(blockEnd - 1) === ',' ? 1 : 0));
  fs.writeFileSync('constants.ts', newContent, 'utf8');
}
console.log('Successfully replaced Q40 in constants.ts!');
