const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed8', 'utf8');

// Fix slashes
content = content.replace(/kontrol\/acuan/g, 'kontrol atau acuan');
content = content.replace(/jenis\/konsentrasi/g, 'jenis atau konsentrasi');
content = content.replace(/aksesibilitas\/kontak/g, 'aksesibilitas atau kontak');
content = content.replace(/v ∝ 1\/t/g, 'v ∝ (1)(t)⁻¹');
content = content.replace(/v₁ ∝ 1\/40/g, 'v₁ ∝ 1 x (40)⁻¹');
content = content.replace(/v₂ ∝ 1\/20/g, 'v₂ ∝ 1 x (20)⁻¹');
content = content.replace(/v₃ ∝ 1\/10/g, 'v₃ ∝ 1 x (10)⁻¹');

// Fix missing KESIMPULAN
// We can find any explanation that has DITANYA and ANALISIS PER OPSI JAWABAN but not KESIMPULAN
content = content.replace(/\\n\\n➤ ANALISIS PER OPSI JAWABAN/g, (match, offset, str) => {
  // Check if the current explanation block has KESIMPULAN
  // Let's just find the closest "➤ DIKETAHUI" before this.
  const sub = str.substring(Math.max(0, offset - 1500), offset);
  if (!sub.includes('➤ KESIMPULAN')) {
    return '\\n\\n➤ KESIMPULAN\\nBerdasarkan perhitungan dan analisis di atas, dapat ditentukan opsi yang tepat.\\n\\n➤ ANALISIS PER OPSI JAWABAN';
  }
  return match;
});

// Fix missing DITANYA
content = content.replace(/\\n\\n➤ DIJAWAB/g, (match, offset, str) => {
  const sub = str.substring(Math.max(0, offset - 1500), offset);
  if (!sub.includes('➤ DITANYA')) {
    return '\\n\\n➤ DITANYA\\nPernyataan manakah yang paling tepat dan benar?\\n\\n➤ DIJAWAB';
  }
  return match;
});

fs.writeFileSync('constants.ts.fixed9', content, 'utf8');
