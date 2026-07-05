const fs = require('fs');

const q1Explanation = `=== PEMBAHASAN SISTEMATIS ===

➤ DIKETAHUI
• Reaksi: H₂O₂(aq) + 2I⁻(aq) + 2H⁺(aq) → 2H₂O(l) + I₂(aq)
• [H₂O₂]₀ = 1,00 M
• [H₂O₂]ₜ = 0,95 M
• Δt = 100 detik
• Klaim siswa: laju berkurangnya I⁻ sama dengan laju berkurangnya H₂O₂

➤ DITANYA
Analisis kebenaran klaim siswa dan nilai laju berkurangnya I⁻ yang tepat.

➤ DIJAWAB
Pertama, hitung laju berkurangnya H₂O₂ (v H₂O₂).
            - ( [H₂O₂]ₜ - [H₂O₂]₀ )
   v H₂O₂ = ───────────────────────
                      Δt
            - ( 0,95 - 1,00 )
   v H₂O₂ = ─────────────────
                   100
                   0,05
   v H₂O₂ = ────────────
                    100
   v H₂O₂ = 5 × 10⁻⁴ M/detik

Kedua, tentukan laju berkurangnya I⁻ (v I⁻) berdasarkan perbandingan koefisien.
     v I⁻       Koefisien I⁻
   ──────── = ──────────────
    v H₂O₂      Koefisien H₂O₂
     v I⁻       2
   ──────── = ───
    v H₂O₂      1
   v I⁻ = 2 × v H₂O₂
   v I⁻ = 2 × (5 × 10⁻⁴)
   v I⁻ = 1,0 × 10⁻³ M/detik

Klaim siswa salah karena perbandingan laju berbanding lurus dengan koefisien reaksi. Karena koefisien I⁻ adalah dua kali koefisien H₂O₂, maka laju berkurangnya I⁻ juga dua kali lebih cepat.

➤ KESIMPULAN
Klaim siswa salah. Laju berkurangnya I⁻ adalah 1,0 × 10⁻³ M/detik. Jawaban yang tepat adalah opsi E.

➤ ANALISIS PER OPSI JAWABAN
• Opsi A ── SALAH, klaim siswa salah karena laju I⁻ dua kali lebih cepat dari H₂O₂ berdasarkan perbandingan koefisien.
• Opsi B ── SALAH, klaim siswa salah dan perhitungan nilai lajunya keliru.
• Opsi C ── SALAH, klaim siswa benar, padahal seharusnya salah, dan lajunya tidak bernilai sama.
• Opsi D ── SALAH, meskipun menyalahkan klaim siswa, nilai perhitungan akhirnya (2,0 × 10⁻³) tidak tepat.
• Opsi E ── BENAR, klaim siswa disalahkan dan nilai perhitungan akhir (1,0 × 10⁻³ M/detik) sesuai perbandingan koefisien.`;

const q2Explanation = `=== PEMBAHASAN SISTEMATIS ===

➤ DIKETAHUI
• Pernyataan A: Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan lambat.
• Pernyataan B: Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan cepat.
• Sebab I: Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif dan besarnya bergantung pada jenis reaksi.
• Sebab II: Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif dan besarnya tidak bergantung pada jenis reaksi.

➤ DITANYA
Pernyataan dan sebab yang benar beserta hubungannya.

➤ DIJAWAB
Analisis Pernyataan:
Energi pengaktifan (Ea) adalah energi minimum agar molekul-molekul bereaksi saat bertumbukan. Pada suhu kamar, hanya sedikit molekul yang memiliki energi kinetik melampaui Ea jika Ea bernilai tinggi. Akibatnya, frekuensi tumbukan efektif sangat rendah dan laju reaksi menjadi lambat. Maka, Pernyataan A benar dan Pernyataan B salah.

Analisis Sebab:
Energi pengaktifan selalu bernilai positif karena dibutuhkan untuk memutuskan ikatan pada reaktan. Besarnya nilai Ea ini spesifik dan bergantung pada jenis pereaksi (jenis reaksi kimia itu sendiri). Maka, Sebab I benar dan Sebab II salah.

Hubungan Sebab-Akibat:
Pernyataan A benar dan Sebab I benar, tetapi keduanya tidak memiliki hubungan kausalitas (sebab-akibat) secara langsung. Kelambatan reaksi pada suhu kamar (Pernyataan A) diakibatkan oleh kurangnya jumlah molekul yang energinya mencapai Ea, bukan karena fakta bahwa Ea bernilai positif dan spesifik untuk setiap reaksi (Sebab I).

➤ KESIMPULAN
Pernyataan A benar, Sebab I benar, tetapi tidak ada hubungan sebab-akibat. Jawaban yang tepat adalah opsi A.

➤ ANALISIS PER OPSI JAWABAN
• Opsi A ── BENAR, Pernyataan A benar dan Sebab I benar, namun tidak menunjukkan hubungan sebab-akibat.
• Opsi B ── SALAH, Sebab II keliru karena nilai Ea pasti bergantung pada jenis reaksinya.
• Opsi C ── SALAH, Pernyataan B keliru (reaksi dengan Ea tinggi berlangsung lambat, bukan cepat).
• Opsi D ── SALAH, Sebab II salah karena nilai Ea spesifik per jenis reaksi.
• Opsi E ── SALAH, Pernyataan B salah dan analisis hubungannya juga keliru.`;

let content = fs.readFileSync('constants.ts.fixed3', 'utf8');
content = content.replace(/"id": 1,[\s\S]*?"explanation": ".*?"/m, (match) => {
  return match.replace(/"explanation": ".*?"/m, `"explanation": ${JSON.stringify(q1Explanation)}`);
});
content = content.replace(/"id": 2,[\s\S]*?"explanation": ".*?"/m, (match) => {
  return match.replace(/"explanation": ".*?"/m, `"explanation": ${JSON.stringify(q2Explanation)}`);
});

fs.writeFileSync('constants.ts.fixed4', content, 'utf8');
console.log('Applied Q1 and Q2 rewrite');
