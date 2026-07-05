const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

const match = content.match(/export const QUESTIONS.*?=\s*([\s\S]*?)(?=\nexport const GLOSSARY)/);
if (match) {
  let arrayStr = match[1].replace(/;\s*$/, '');
  const questions = eval(arrayStr);

  const q1 = questions.find(q => q.id === 1);
  if (q1) {
    q1.explanation = `=== PEMBAHASAN SISTEMATIS ===\n\n➤ DIKETAHUI\n• Reaksi: H₂O₂(aq) + 2I⁻(aq) + 2H⁺(aq) → 2H₂O(l) + I₂(aq)\n• [H₂O₂]₀ = 1,00 M\n• [H₂O₂]ₜ = 0,95 M\n• Δt = 100 detik\n• Klaim siswa: laju berkurangnya I⁻ sama dengan laju berkurangnya H₂O₂\n\n➤ DITANYA\nAnalisis kebenaran klaim siswa dan nilai laju berkurangnya I⁻ yang tepat.\n\n➤ DIJAWAB\nPertama, hitung laju berkurangnya H₂O₂ (v H₂O₂).\nv H₂O₂ = - ([H₂O₂]ₜ - [H₂O₂]₀) / Δt\nv H₂O₂ = - (0,95 - 1,00) / 100\nv H₂O₂ = 0,05 / 100\nv H₂O₂ = 5 × 10⁻⁴ M/detik\n\nKedua, tentukan laju berkurangnya I⁻ (v I⁻) berdasarkan perbandingan koefisien.\n(v I⁻) / (Koefisien I⁻) = (v H₂O₂) / (Koefisien H₂O₂)\n(v I⁻) / 2 = (v H₂O₂) / 1\nv I⁻ = 2 × v H₂O₂\nv I⁻ = 2 × (5 × 10⁻⁴)\nv I⁻ = 1,0 × 10⁻³ M/detik\n\nKlaim siswa salah karena perbandingan laju berbanding lurus dengan koefisien reaksi. Karena koefisien I⁻ adalah dua kali koefisien H₂O₂, maka laju berkurangnya I⁻ juga dua kali lebih cepat.\n\n➤ KESIMPULAN\nKlaim siswa salah. Laju berkurangnya I⁻ adalah 1,0 × 10⁻³ M/detik. Jawaban yang tepat adalah opsi C.\n\n➤ ANALISIS PER OPSI JAWABAN\n• Opsi A ── SALAH, klaim siswa salah karena laju I⁻ dua kali lebih cepat dari H₂O₂ berdasarkan perbandingan koefisien.\n• Opsi B ── SALAH, klaim siswa salah dan perhitungan nilai lajunya keliru.\n• Opsi C ── BENAR, klaim siswa disalahkan dan nilai perhitungan akhir (1,0 × 10⁻³ M/detik) sesuai perbandingan koefisien.\n• Opsi D ── SALAH, meskipun menyalahkan klaim siswa, nilai perhitungan akhirnya (2,0 × 10⁻³) tidak tepat.\n• Opsi E ── SALAH, menyetujui klaim siswa salah, meskipun angka perhitungannya benar.`;
  }

  const newQuestionsStr = JSON.stringify(questions, null, 2).replace(/"([^"]+)":/g, '$1:');
  
  const glossaryMatch = content.match(/(export const GLOSSARY[\s\S]*)$/);
  const glossaryStr = glossaryMatch ? glossaryMatch[1] : '';

  const finalContent = `import { Question, GlossaryItem } from './types';\n\nexport const QUESTIONS: Question[] = ${newQuestionsStr};\n\n${glossaryStr}`;
  
  fs.writeFileSync('constants.ts', finalContent, 'utf8');
}
