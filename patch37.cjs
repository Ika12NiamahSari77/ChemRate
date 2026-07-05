const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

let index37 = content.indexOf('"id": 37,');
if (index37 === -1) {
  console.error('id: 37 not found');
  process.exit(1);
}

let nextItem = content.indexOf('"id": 38,');
if (nextItem === -1) {
  console.error('id: 38 not found');
  process.exit(1);
}

// Find the start of the Q37 block
let blockStart = content.lastIndexOf('{', index37);
// Find the end of the Q37 block
let blockEnd = content.lastIndexOf('},', nextItem);
blockEnd += 2; // Include the '},'

const newQ37Block = `{
    "id": 37,
    "text": "Reaksi fasa gas: 2NO(g) + Br₂(g) → 2NOBr(g)\\nDilakukan dalam wadah tertutup dengan konsentrasi awal reaktan yang berbeda-beda. Pada tabel di bawah ini, yang dimaksud dengan waktu reaksi (t) adalah waktu awal reaksi sampai hilangnya warna Br₂.\\n\\n| Percobaan | [NO]₀ (M) | [Br₂]₀ (M) | t (menit) |\\n| :---: | :---: | :---: | :---: |\\n| 1 | 0,10 | 0,05 | 4 |\\n| 2 | 0,10 | 0,10 | 2 |\\n| 3 | 0,20 | 0,05 | 1 |\\n\\nBerdasarkan data ini, persamaan laju reaksi tersebut adalah ....",
    "options": [
      {
        "key": "A",
        "text": "r = k[NO]²"
      },
      {
        "key": "B",
        "text": "r = k[Br₂]"
      },
      {
        "key": "C",
        "text": "r = k[NO][Br₂]"
      },
      {
        "key": "D",
        "text": "r = k[NO][Br₂]²"
      },
      {
        "key": "E",
        "text": "r = k[NO]²[Br₂]"
      }
    ],
    "correctAnswer": "E",
    "explanation": "=== PEMBAHASAN SISTEMATIS ===\\n\\n➤ DIKETAHUI\\n• Reaksi: 2NO(g) + Br₂(g) → 2NOBr(g)\\n• Data Percobaan:\\n  - Percobaan 1: [NO] = 0,10 M, [Br₂] = 0,05 M, t = 4 menit\\n  - Percobaan 2: [NO] = 0,10 M, [Br₂] = 0,10 M, t = 2 menit\\n  - Percobaan 3: [NO] = 0,20 M, [Br₂] = 0,05 M, t = 1 menit\\n\\n➤ DITANYA\\nPersamaan laju reaksi.\\n\\n➤ DIJAWAB\\n\\nIngat bahwa laju reaksi (r) berbanding terbalik dengan waktu (t). Maka, r ∝ 1 / t.\\n\\n1. Menentukan Orde Reaksi terhadap Br₂ (misalkan y)\\nBandingkan percobaan 1 dan 2 (saat [NO] konstan pada 0,10 M):\\n([Br₂]₂ / [Br₂]₁)ʸ = r₂ / r₁\\n([Br₂]₂ / [Br₂]₁)ʸ = t₁ / t₂\\n(0,10 / 0,05)ʸ = 4 / 2\\n2ʸ = 2\\ny = 1\\nJadi, orde reaksi terhadap Br₂ adalah 1.\\n\\n2. Menentukan Orde Reaksi terhadap NO (misalkan x)\\nBandingkan percobaan 1 dan 3 (saat [Br₂] konstan pada 0,05 M):\\n([NO]₃ / [NO]₁)ˣ = r₃ / r₁\\n([NO]₃ / [NO]₁)ˣ = t₁ / t₃\\n(0,20 / 0,10)ˣ = 4 / 1\\n2ˣ = 4\\nx = 2\\nJadi, orde reaksi terhadap NO adalah 2.\\n\\n3. Menyusun Persamaan Laju Reaksi\\nBentuk umum: r = k[NO]ˣ[Br₂]ʸ\\nSubstitusi nilai x dan y: r = k[NO]²[Br₂]¹ atau r = k[NO]²[Br₂]\\n\\n➤ KESIMPULAN\\nBerdasarkan perhitungan orde reaksi di atas, persamaan laju reaksinya adalah r = k[NO]²[Br₂]. Jawaban yang tepat adalah opsi E.\\n\\n➤ ANALISIS PER OPSI JAWABAN\\n• Opsi A (r = k[NO]²) ────────── SALAH, karena mengabaikan orde terhadap Br₂.\\n• Opsi B (r = k[Br₂]) ────────── SALAH, karena mengabaikan orde terhadap NO.\\n• Opsi C (r = k[NO][Br₂]) ────── SALAH, karena orde NO seharusnya 2, bukan 1.\\n• Opsi D (r = k[NO][Br₂]²) ───── SALAH, ordeterhadap NO dan Br₂ terbalik.\\n• Opsi E (r = k[NO]²[Br₂]) ───── BENAR, sesuai dengan hasil perhitungan nilai orde (2 untuk NO dan 1 untuk Br₂).",
    "supportingMaterial": "Persamaan laju reaksi ditentukan dengan mencari orde masing-masing reaktan dari data eksperimen. Karena laju berbanding terbalik dengan waktu, digunakan perbandingan waktu: (C₂/C₁)ⁿ = t₁/t₂."
  },
  `;

let newContent = content.substring(0, blockStart) + newQ37Block + content.substring(blockEnd);
fs.writeFileSync('constants.ts', newContent, 'utf8');
console.log('Successfully replaced Q37 in constants.ts!');
