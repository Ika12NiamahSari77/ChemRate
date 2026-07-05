const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

let index38 = content.indexOf('"id": 38,');
if (index38 === -1) {
  console.error('id: 38 not found');
  process.exit(1);
}

let nextItem = content.indexOf('"id": 39,');
if (nextItem === -1) {
  // If Q39 not found, maybe end of file array
  nextItem = content.indexOf(']', index38);
}

// Find the start of the Q38 block
let blockStart = content.lastIndexOf('{', index38);
// Find the end of the Q38 block
let blockEnd = content.lastIndexOf('},', nextItem);

if (blockEnd === -1 || blockEnd < blockStart) {
  blockEnd = content.indexOf('}', index38);
  blockEnd += 1;
} else {
  blockEnd += 2; // Include the '},'
}

const newQ38Block = `{
    "id": 38,
    "text": "Dalam wadah tertutup, penguraian sulfuril klorida (SO₂Cl₂) menurut reaksi:\\nSO₂Cl₂(g) → SO₂(g) + Cl₂(g)\\nMempunyai laju r = k[SO₂Cl₂]. Pernyataan yang benar untuk reaksi tersebut adalah ....",
    "options": [
      {
        "key": "A",
        "text": "Laju reaksi (r) akan semakin cepat selama reaksi berlangsung"
      },
      {
        "key": "B",
        "text": "Laju reaksi (r) menjadi lebih cepat jika volume wadah diperbesar"
      },
      {
        "key": "C",
        "text": "Konsentrasi SO₂ akan bertambah dengan laju sebesar r"
      },
      {
        "key": "D",
        "text": "Konsentrasi SO₂Cl₂ akan bertambah dengan laju sebesar r"
      },
      {
        "key": "E",
        "text": "Satuan konstanta laju reaksi (k) adalah M⁻¹s⁻¹"
      }
    ],
    "correctAnswer": "C",
    "explanation": "=== PEMBAHASAN SISTEMATIS ===\\n\\n➤ DIKETAHUI\\n• Reaksi: SO₂Cl₂(g) → SO₂(g) + Cl₂(g)\\n• Persamaan laju reaksi: r = k[SO₂Cl₂]\\n\\n➤ DITANYA\\nPernyataan yang benar mengenai reaksi tersebut.\\n\\n➤ DIJAWAB\\n\\nBerdasarkan persamaan laju reaksi r = k[SO₂Cl₂]¹, diketahui bahwa reaksi ini berorde 1 terhadap SO₂Cl₂.\\nBerdasarkan stoikiometri reaksi (koefisien reaksi):\\nLaju reaksi (r) = - d[SO₂Cl₂]/dt = + d[SO₂]/dt = + d[Cl₂]/dt\\n(Tanda negatif menunjukkan pengurangan konsentrasi reaktan, tanda positif menunjukkan pertambahan konsentrasi produk).\\n\\nMari kita analisis setiap pernyataan:\\n• Pernyataan A: Salah. Karena seiring berjalannya reaksi, reaktan SO₂Cl₂ akan semakin berkurang sehingga laju reaksi juga akan semakin lambat, bukan makin cepat.\\n• Pernyataan B: Salah. Jika volume wadah diperbesar, konsentrasi gas (M = mol / V) akan menurun. Karena laju reaksi berbanding lurus dengan konsentrasi (r = k[SO₂Cl₂]), maka penurunan konsentrasi akan menurunkan laju reaksi.\\n• Pernyataan C: Benar. Karena koefisien SO₂ sama dengan koefisien SO₂Cl₂ (yaitu 1), maka laju pembentukan SO₂ (produk) besarnya sama dengan laju pengurangan SO₂Cl₂ (reaktan), atau sama dengan r (laju reaksi).\\n• Pernyataan D: Salah. SO₂Cl₂ adalah reaktan (pereaksi), sehingga seiring waktu konsentrasinya akan berkurang (bukan bertambah).\\n• Pernyataan E: Salah. Untuk reaksi orde 1 (r = k[A]), satuan laju r adalah M/s (atau M.s⁻¹) dan [A] adalah M. Maka, M.s⁻¹ = k . M, sehingga satuan k = s⁻¹.\\n\\n➤ KESIMPULAN\\nPernyataan yang benar untuk reaksi tersebut adalah bahwa konsentrasi produk (SO₂) bertambah dengan laju sebesar r. Jawaban yang tepat adalah opsi C.",
    "supportingMaterial": "Laju reaksi menyatakan besarnya pengurangan konsentrasi reaktan atau pertambahan konsentrasi produk tiap satuan waktu. Hubungan laju masing-masing zat berbanding lurus dengan koefisien reaksinya."
  },
  `;

let newContent = content.substring(0, blockStart) + newQ38Block + content.substring(blockEnd);
fs.writeFileSync('constants.ts', newContent, 'utf8');
console.log('Successfully replaced Q38 in constants.ts!');
