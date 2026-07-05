const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed10', 'utf8');

content = content.replace(/k = 2\/72 = 1\/36 M⁻²det⁻¹/g, 
`       2      1\\n  k = ──── = ──── M⁻²det⁻¹\\n       72     36`);

content = content.replace(/v = 1\/36 × \(2\)² × 5/g, 
`        1\\n  v = ──── × (2)² × 5\\n       36`);

content = content.replace(/v = 1\/36 × 4 × 5/g, 
`        1\\n  v = ──── × 4 × 5\\n       36`);

content = content.replace(/v = 20\/36/g, 
`       20      5\\n  v = ──── = ───\\n       36      9`);

content = content.replace(/Opsi A \(1\/36\)/g, 'Opsi A (1 per 36)');
content = content.replace(/Opsi B \(1\/18\)/g, 'Opsi B (1 per 18)');
content = content.replace(/Opsi C \(5\/36\)/g, 'Opsi C (5 per 36)');
content = content.replace(/Opsi D \(5\/18\)/g, 'Opsi D (5 per 18)');
content = content.replace(/Opsi E \(5\/9\)/g, 'Opsi E (5 per 9)');

content = content.replace(/\(\[BrO₃⁻\]₂\/\[BrO₃⁻\]₁\)ˣ = t₁\/t₂/g, 
`     [BrO₃⁻]₂ ˣ        t₁\\n   (─────────)  =   ────\\n     [BrO₃⁻]₁          t₂`);

content = content.replace(/\(0,2\/0,1\)ˣ = 152\/76/g, 
`      0,2 ˣ       152\\n   (──────)  =  ─────\\n      0,1          76`);

content = content.replace(/\(\[Br⁻\]₃\/\[Br⁻\]₂\)ʸ = t₂\/t₃/g, 
`     [Br⁻]₃ ʸ        t₂\\n   (───────)  =   ────\\n     [Br⁻]₂          t₃`);

content = content.replace(/\(0,2\/0,1\)ʸ = 76\/38/g, 
`      0,2 ʸ        76\\n   (──────)  =   ────\\n      0,1          38`);

content = content.replace(/\(\[H⁺\]₄\/\[H⁺\]₃\)ᶻ = t₃\/t₄/g, 
`     [H⁺]₄ ᶻ        t₃\\n   (───────)  =   ────\\n     [H⁺]₃          t₄`);

content = content.replace(/\(0,2\/0,1\)ᶻ = 38\/10/g, 
`      0,2 ᶻ        38\\n   (──────)  =   ────\\n      0,1          10`);

content = content.replace(/z = 1,92 \(\~2\)/g, 'z ≈ 2');

content = content.replace(/\(\[NO\]₂\/\[NO\]₁\)ˣ = t₁\/t₂/g, 
`     [NO]₂ ˣ        t₁\\n   (───────)  =   ────\\n     [NO]₁          t₂`);

content = content.replace(/\(2\/1\)ˣ = 32\/8/g, 
`       2 ˣ        32\\n   (────)  =   ────\\n       1           8`);

content = content.replace(/\(\[H₂\]₃\/\[H₂\]₁\)ʸ = t₁\/t₃/g, 
`     [H₂]₃ ʸ        t₁\\n   (───────)  =   ────\\n     [H₂]₁          t₃`);

content = content.replace(/\(4\/2\)ʸ = 32\/16/g, 
`       4 ʸ        32\\n   (────)  =   ────\\n       2          16`);

// Check Q7 again just in case
content = content.replace(/- Opsi D \(SALAH sebagai alasan utama\).*?mengukur\./g, '- Opsi D ── SALAH, karena meskipun benar bahwa laju yang diukur adalah laju rata-rata, masalah utamanya ada pada generalisasi data yang inkonsisten.');

fs.writeFileSync('constants.ts.fixed11', content, 'utf8');
