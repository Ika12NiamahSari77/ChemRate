const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

let index35 = content.indexOf('"id": 35,');
if (index35 === -1) {
  console.error('id: 35 not found');
  process.exit(1);
}

let nextItem = content.indexOf('"id": 36,');
if (nextItem === -1) {
  console.error('id: 36 not found');
  process.exit(1);
}

// Find the start of the Q35 block
let blockStart = content.lastIndexOf('{', index35);
// Find the end of the Q35 block
let blockEnd = content.lastIndexOf('},', nextItem);
blockEnd += 2; // Include the '},'

const newQ35Block = `{
    "id": 35,
    "text": "Percobaan kinetika reaksi: NO(g) + H₂(g) → produk, menghasilkan data sebagai berikut:\\n\\n| Percobaan | Konsentrasi Awal [NO] (M) | Konsentrasi Awal [H₂] (M) | Waktu Reaksi (s) |\\n| :---: | :---: | :---: | :---: |\\n| 1 | 0,4 | 0,01 | 150 |\\n| 2 | 0,8 | 0,01 | 75 |\\n| 3 | 1,2 | 0,01 | 50 |\\n\\nBerdasarkan data percobaan di atas, orde reaksi terhadap NO adalah ....",
    "options": [
      {
        "key": "A",
        "text": "nol"
      },
      {
        "key": "B",
        "text": "setengah (+½)"
      },
      {
        "key": "C",
        "text": "negatif satu (–1)"
      },
      {
        "key": "D",
        "text": "satu (+1)"
      },
      {
        "key": "E",
        "text": "dua (+2)"
      }
    ],
    "correctAnswer": "D",
    "explanation": "=== PEMBAHASAN SISTEMATIS ===\\n\\n➤ DIKETAHUI\\n• Reaksi: NO(g) + H₂(g) → produk\\n• Data Percobaan:\\n  - Percobaan 1: [NO] = 0,4 M, [H₂] = 0,01 M, t = 150 s\\n  - Percobaan 2: [NO] = 0,8 M, [H₂] = 0,01 M, t = 75 s\\n  - Percobaan 3: [NO] = 1,2 M, [H₂] = 0,01 M, t = 50 s\\n\\n➤ DITANYA\\nOrde reaksi terhadap NO.\\n\\n➤ DIJAWAB\\n\\nIngat bahwa laju reaksi (v) berbanding terbalik dengan waktu reaksi (t). Maka,\\nv ∝ 1 / t\\n\\nUntuk menentukan orde reaksi terhadap NO (misal orde = x), kita pilih data percobaan di mana konsentrasi H₂ dijaga konstan. Pada percobaan 1, 2, dan 3, konsentrasi H₂ konstan pada 0,01 M.\\n\\nMari bandingkan percobaan 1 dan 2:\\n([NO]₂ / [NO]₁)ˣ = v₂ / v₁\\n([NO]₂ / [NO]₁)ˣ = t₁ / t₂\\n(0,8 / 0,4)ˣ = 150 / 75\\n2ˣ = 2\\nx = 1\\n\\nMari verifikasi dengan membandingkan percobaan 1 dan 3:\\n([NO]₃ / [NO]₁)ˣ = t₁ / t₃\\n(1,2 / 0,4)ˣ = 150 / 50\\n3ˣ = 3\\nx = 1\\n\\n➤ KESIMPULAN\\nBerdasarkan perhitungan, nilai orde reaksi terhadap NO adalah 1. Jawaban yang tepat adalah opsi D.\\n\\n➤ ANALISIS PER OPSI JAWABAN\\n• Opsi A (nol) ────────── SALAH, jika orde nol, perubahan konsentrasi NO tidak akan mengubah waktu reaksi.\\n• Opsi B (setengah) ────── SALAH, tidak sesuai dengan perhitungan.\\n• Opsi C (negatif satu) ── SALAH, jika orde negatif, peningkatan konsentrasi justru akan melambatkan laju (waktu lebih lama).\\n• Opsi D (satu) ───────── BENAR, peningkatan konsentrasi NO sebanding lurus dengan peningkatan laju (atau penurunan waktu reaksi) dengan faktor yang sama.\\n• Opsi E (dua) ────────── SALAH, jika orde dua, kenaikan 2 kali lipat konsentrasi akan mempercepat reaksi 4 kali lipat (waktu menjadi 1/4 kalinya).",
    "supportingMaterial": "Orde reaksi dapat ditentukan dengan membandingkan laju reaksi atau waktu reaksi (v ∝ 1/t) dari dua percobaan yang salah satu pereaksinya memiliki konsentrasi tetap."
  },
  `;

let newContent = content.substring(0, blockStart) + newQ35Block + content.substring(blockEnd);
fs.writeFileSync('constants.ts', newContent, 'utf8');
console.log('Successfully replaced Q35 in constants.ts!');
