const fs = require('fs');

const q1Explanation = `=== PEMBAHASAN SISTEMATIS ===\\n\\n➤ DIKETAHUI\\n• Reaksi: H₂O₂(aq) + 2I⁻(aq) + 2H⁺(aq) → 2H₂O(l) + I₂(aq)\\n• [H₂O₂]₀ = 1,00 M\\n• [H₂O₂]ₜ = 0,95 M\\n• Δt = 100 detik\\n• Klaim siswa: laju berkurangnya I⁻ sama dengan laju berkurangnya H₂O₂\\n\\n➤ DITANYA\\nAnalisis kebenaran klaim siswa dan nilai laju berkurangnya I⁻ yang tepat.\\n\\n➤ DIJAWAB\\nPertama, hitung laju berkurangnya H₂O₂ (v H₂O₂).\\n            - ( [H₂O₂]ₜ - [H₂O₂]₀ )\\n   v H₂O₂ = ───────────────────────\\n                      Δt\\n            - ( 0,95 - 1,00 )\\n   v H₂O₂ = ─────────────────\\n                   100\\n                   0,05\\n   v H₂O₂ = ────────────\\n                    100\\n   v H₂O₂ = 5 × 10⁻⁴ M/detik\\n\\nKedua, tentukan laju berkurangnya I⁻ (v I⁻) berdasarkan perbandingan koefisien.\\n     v I⁻       Koefisien I⁻\\n   ──────── = ──────────────\\n    v H₂O₂      Koefisien H₂O₂\\n     v I⁻       2\\n   ──────── = ───\\n    v H₂O₂      1\\n   v I⁻ = 2 × v H₂O₂\\n   v I⁻ = 2 × (5 × 10⁻⁴)\\n   v I⁻ = 1,0 × 10⁻³ M/detik\\n\\nKlaim siswa salah karena perbandingan laju berbanding lurus dengan koefisien reaksi. Karena koefisien I⁻ adalah dua kali koefisien H₂O₂, maka laju berkurangnya I⁻ juga dua kali lebih cepat.\\n\\n➤ KESIMPULAN\\nKlaim siswa salah. Laju berkurangnya I⁻ adalah 1,0 × 10⁻³ M/detik. Jawaban yang tepat adalah opsi C.\\n\\n➤ ANALISIS PER OPSI JAWABAN\\n• Opsi A ── SALAH, klaim siswa salah karena laju I⁻ dua kali lebih cepat dari H₂O₂ berdasarkan perbandingan koefisien.\\n• Opsi B ── SALAH, klaim siswa salah dan perhitungan nilai lajunya keliru.\\n• Opsi C ── BENAR, klaim siswa disalahkan dan nilai perhitungan akhir (1,0 × 10⁻³ M/detik) sesuai perbandingan koefisien.\\n• Opsi D ── SALAH, meskipun menyalahkan klaim siswa, nilai perhitungan akhirnya (2,0 × 10⁻³) tidak tepat.\\n• Opsi E ── SALAH, menyetujui klaim siswa salah, meskipun angka perhitungannya benar.`;

const q2Explanation = `=== PEMBAHASAN SISTEMATIS ===\\n\\n➤ DIKETAHUI\\n• Pernyataan A: Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan lambat.\\n• Pernyataan B: Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan cepat.\\n• Sebab I: Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif dan besarnya bergantung pada jenis reaksi.\\n• Sebab II: Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif dan besarnya tidak bergantung pada jenis reaksi.\\n\\n➤ DITANYA\\nPernyataan dan sebab yang benar beserta hubungannya.\\n\\n➤ DIJAWAB\\nAnalisis Pernyataan:\\nEnergi pengaktifan (Ea) adalah energi minimum agar molekul-molekul bereaksi saat bertumbukan. Pada suhu kamar, hanya sedikit molekul yang memiliki energi kinetik melampaui Ea jika Ea bernilai tinggi. Akibatnya, frekuensi tumbukan efektif sangat rendah dan laju reaksi menjadi lambat. Maka, Pernyataan A benar dan Pernyataan B salah.\\n\\nAnalisis Sebab:\\nEnergi pengaktifan selalu bernilai positif karena dibutuhkan untuk memutuskan ikatan pada reaktan. Besarnya nilai Ea ini spesifik dan bergantung pada jenis pereaksi (jenis reaksi kimia itu sendiri). Maka, Sebab I benar dan Sebab II salah.\\n\\nHubungan Sebab-Akibat:\\nPernyataan A benar dan Sebab I benar, tetapi keduanya tidak memiliki hubungan kausalitas (sebab-akibat) secara langsung. Kelambatan reaksi pada suhu kamar (Pernyataan A) diakibatkan oleh kurangnya jumlah molekul yang energinya mencapai Ea, bukan karena fakta bahwa Ea bernilai positif dan spesifik untuk setiap reaksi (Sebab I).\\n\\n➤ KESIMPULAN\\nPernyataan A benar, Sebab I benar, tetapi tidak ada hubungan sebab-akibat. Jawaban yang tepat adalah opsi A.\\n\\n➤ ANALISIS PER OPSI JAWABAN\\n• Opsi A ── BENAR, Pernyataan A benar dan Sebab I benar, namun tidak menunjukkan hubungan sebab-akibat.\\n• Opsi B ── SALAH, Sebab II keliru karena nilai Ea pasti bergantung pada jenis reaksinya.\\n• Opsi C ── SALAH, Pernyataan B keliru (reaksi dengan Ea tinggi berlangsung lambat, bukan cepat).\\n• Opsi D ── SALAH, Sebab II salah karena nilai Ea spesifik per jenis reaksi.\\n• Opsi E ── SALAH, Pernyataan B salah dan analisis hubungannya juga keliru.`;

let content = fs.readFileSync('constants.ts.fixed2', 'utf8');

// Q1 and Q2
content = content.replace(/"id": 1,[\s\S]*?"explanation": "[\s\S]*?",\n    "supportingMaterial"/, (match) => {
  return match.replace(/"explanation": "[\s\S]*?",\n    "supportingMaterial"/, `"explanation": "${q1Explanation}",\n    "supportingMaterial"`);
});
content = content.replace(/"id": 2,[\s\S]*?"explanation": "[\s\S]*?",\n    "supportingMaterial"/, (match) => {
  return match.replace(/"explanation": "[\s\S]*?",\n    "supportingMaterial"/, `"explanation": "${q2Explanation}",\n    "supportingMaterial"`);
});

const manualFixes = [
  {
    find: `([H₂]₂/[H₂]₁)ˣ = v₂/v₁`,
    replace: `     [H₂]₂ ˣ        v₂\\n   (───────)  =   ────\\n     [H₂]₁          v₁`
  },
  {
    find: `(0,0050/0,0100)ˣ = 1,2 × 10⁻⁶ / 2,4 × 10⁻⁶`,
    replace: `     0,0050 ˣ      1,2 × 10⁻⁶\\n   (────────)  =  ────────────\\n     0,0100        2,4 × 10⁻⁶`
  },
  {
    find: `([NO]₃/[NO]₁)ʸ = v₃/v₁`,
    replace: `     [NO]₃ ʸ        v₃\\n   (───────)  =   ────\\n     [NO]₁          v₁`
  },
  {
    find: `(0,0125/0,0250)ʸ = 0,6 × 10⁻⁶ / 2,4 × 10⁻⁶`,
    replace: `     0,0125 ʸ      0,6 × 10⁻⁶\\n   (────────)  =  ────────────\\n     0,0250        2,4 × 10⁻⁶`
  },
  {
    find: `([H₂]₂/[H₂]₁)ʸ = v₂/v₁`,
    replace: `     [H₂]₂ ʸ        v₂\\n   (───────)  =   ────\\n     [H₂]₁          v₁`
  },
  {
    find: `(0,3/0,1)ʸ = 9,6/3,2`,
    replace: `      0,3 ʸ        9,6\\n   (───────)  =   ────\\n      0,1          3,2`
  },
  {
    find: `([NO]₄/[NO]₃)ˣ = v₄/v₃`,
    replace: `     [NO]₄ ˣ        v₄\\n   (───────)  =   ────\\n     [NO]₃          v₃`
  },
  {
    find: `(0,4/0,2)ˣ = 4,0/1,0`,
    replace: `      0,4 ˣ        4,0\\n   (───────)  =   ────\\n      0,2          1,0`
  },
  {
    find: `k = A × exp(-Ea / RT)`,
    replace: `                 -Ea\\n   k = A × exp( ───── )\\n                 RT`
  },
  {
    find: `r = k [SO₂Cl₂] / [SO₂]`,
    replace: `        [SO₂Cl₂]\\n   r = k ────────\\n         [SO₂]`
  },
  {
    find: `menjadi (1/2)² = 1/4 dari laju`,
    replace: `menjadi seperempat dari laju`
  },
  {
    find: `v = 1/t atau v ∝ 1/t`,
    replace: `        1\\n   v ∝ ───\\n        t`
  },
  {
    find: `([H₂]₂/[H₂]₁)ˣ = t₁/t₂`,
    replace: `     [H₂]₂ ˣ        t₁\\n   (───────)  =   ────\\n     [H₂]₁          t₂`
  },
  {
    find: `([SO₂]₃/[SO₂]₄)ʸ = v₃/v₄`,
    replace: `     [SO₂]₃ ʸ        v₃\\n   (────────)  =   ────\\n     [SO₂]₄          v₄`
  },
  {
    find: `([SO₂]₃/[SO₂]₄)ʸ = t₄/t₃`,
    replace: `     [SO₂]₃ ʸ        t₄\\n   (────────)  =   ────\\n     [SO₂]₄          t₃`
  },
  {
    find: `(0,20/0,10)ˣ = 36/18`,
    replace: `      0,20 ˣ        36\\n   (───────)  =   ────\\n      0,10          18`
  },
  {
    find: `(0,40/0,20)ʸ = 18/9`,
    replace: `      0,40 ʸ        18\\n   (───────)  =   ────\\n      0,20           9`
  },
  {
    find: `[H⁺]₃ / [H⁺]₁ = 0,10 / 0,050 = 2`,
    replace: `   [H⁺]₃        0,10\\n  ───────  =  ───────  =  2\\n   [H⁺]₁        0,050`
  },
  {
    find: `v₃ / v₁ = (1,2 × 10⁻⁴) / (5,7 × 10⁻⁵) ≈ 2,1`,
    replace: `    v₃        1,2 × 10⁻⁴\\n   ────  ≈  ────────────  ≈  2,1\\n    v₁        5,7 × 10⁻⁵`
  },
  {
    find: `[H⁺]₁ / [H⁺]₄ = 0,050 / 0,010 = 5`,
    replace: `   [H⁺]₁        0,050\\n  ───────  =  ───────  =  5\\n   [H⁺]₄        0,010`
  },
  {
    find: `v₁ / v₄ = (5,7 × 10⁻⁵) / (1,0 × 10⁻⁵) = 5,7`,
    replace: `    v₁        5,7 × 10⁻⁵\\n   ────  =  ────────────  =  5,7\\n    v₄        1,0 × 10⁻⁵`
  },
  {
    find: `[Br₂]₂ / [Br₂]₁ = 0,10 / 0,050 = 2`,
    replace: `   [Br₂]₂        0,10\\n  ────────  =  ───────  =  2\\n   [Br₂]₁        0,050`
  },
  {
    find: `v₂ / v₁ = (5,7 × 10⁻⁵) / (5,7 × 10⁻⁵) = 1`,
    replace: `    v₂        5,7 × 10⁻⁵\\n   ────  =  ────────────  =  1\\n    v₁        5,7 × 10⁻⁵`
  },
  {
    find: `[CH₃COCH₃]₅ / [CH₃COCH₃]₁ = 0,40 / 0,30 ≈ 1,33`,
    replace: `   [CH₃COCH₃]₅        0,40\\n  ─────────────  ≈  ───────  ≈  1,33\\n   [CH₃COCH₃]₁        0,30`
  },
  {
    find: `v₅ / v₁ = (7,6 × 10⁻⁵) / (5,7 × 10⁻⁵) ≈ 1,33`,
    replace: `    v₅        7,6 × 10⁻⁵\\n   ────  ≈  ────────────  ≈  1,33\\n    v₁        5,7 × 10⁻⁵`
  },
  {
    find: `[H⁺]₄ / [H⁺]₁ = 0,010 / 0,050 = 0,2`,
    replace: `   [H⁺]₄        0,010\\n  ───────  =  ───────  =  0,2\\n   [H⁺]₁        0,050`
  },
  {
    find: `v₄ / v₁ = (1,0 × 10⁻⁵) / (5,7 × 10⁻⁵) ≈ 0,175`,
    replace: `    v₄        1,0 × 10⁻⁵\\n   ────  ≈  ────────────  ≈  0,175\\n    v₁        5,7 × 10⁻⁵`
  },
  {
    find: `1/5 semula`,
    replace: `seperlima semula`
  },
  {
    find: `M = mol / Volume`,
    replace: `       mol\\n   M = ──────\\n      Volume`
  },
  {
    find: `1/4 kalinya`,
    replace: `seperempat kalinya`
  }
];

manualFixes.forEach(fix => {
  content = content.split(fix.find).join(fix.replace);
});

// Fixes for specific things in Q13/Q14 Analysis
content = content.replace(/• Opsi A ── \(1\), \(3\), dan \(4\) — tepat karena/g, '• Opsi A ── BENAR, karena (1), (3), dan (4) tepat dengan');
content = content.replace(/• Opsi B ── \(1\), \(2\), dan \(3\) — tidak tepat karena/g, '• Opsi B ── SALAH, karena (1), (2), dan (3) tidak tepat,');
content = content.replace(/• Opsi C ── \(2\), \(3\), dan \(5\) — tidak tepat karena/g, '• Opsi C ── SALAH, karena (2), (3), dan (5) tidak tepat,');
content = content.replace(/• Opsi D ── \(1\), \(3\), \(4\), dan \(5\) — tidak tepat karena/g, '• Opsi D ── SALAH, karena (1), (3), (4), dan (5) tidak tepat,');
content = content.replace(/• Opsi E ── \(1\), \(2\), \(4\), dan \(5\) — tidak tepat karena/g, '• Opsi E ── SALAH, karena (1), (2), (4), dan (5) tidak tepat,');

// Same for the other similar questions
content = content.replace(/• Opsi A ── BENAR\\n/g, '• Opsi A ── BENAR, \\n');
content = content.replace(/• Opsi B ── SALAH\\n/g, '• Opsi B ── SALAH, \\n');
content = content.replace(/• Opsi C ── SALAH\\n/g, '• Opsi C ── SALAH, \\n');
content = content.replace(/• Opsi D ── SALAH\\n/g, '• Opsi D ── SALAH, \\n');
content = content.replace(/• Opsi E ── SALAH\\n/g, '• Opsi E ── SALAH, \\n');
content = content.replace(/Opsi A: BENAR\\n/g, '• Opsi A ── BENAR, \\n');
content = content.replace(/Opsi B: SALAH\\n/g, '• Opsi B ── SALAH, \\n');
content = content.replace(/Opsi C: SALAH\\n/g, '• Opsi C ── SALAH, \\n');
content = content.replace(/Opsi D: SALAH\\n/g, '• Opsi D ── SALAH, \\n');
content = content.replace(/Opsi E: SALAH\\n/g, '• Opsi E ── SALAH, \\n');

fs.writeFileSync('constants.ts.final', content, 'utf8');
