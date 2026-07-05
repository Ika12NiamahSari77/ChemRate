const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed7', 'utf8');

// Fixes for specific things in Q13/Q14 Analysis
content = content.replace(/• Opsi A ── \(1\), \(3\), dan \(4\) — tepat karena/g, '• Opsi A ── BENAR, karena (1), (3), dan (4) tepat dengan');
content = content.replace(/• Opsi B ── \(1\), \(2\), dan \(3\) — tidak tepat karena/g, '• Opsi B ── SALAH, karena (1), (2), dan (3) tidak tepat,');
content = content.replace(/• Opsi C ── \(2\), \(3\), dan \(5\) — tidak tepat karena/g, '• Opsi C ── SALAH, karena (2), (3), dan (5) tidak tepat,');
content = content.replace(/• Opsi D ── \(1\), \(3\), \(4\), dan \(5\) — tidak tepat karena/g, '• Opsi D ── SALAH, karena (1), (3), (4), dan (5) tidak tepat,');
content = content.replace(/• Opsi E ── \(1\), \(2\), \(4\), dan \(5\) — tidak tepat karena/g, '• Opsi E ── SALAH, karena (1), (2), (4), dan (5) tidak tepat,');

// Same for the other similar questions
content = content.replace(/• Opsi A ── BENAR\n/g, '• Opsi A ── BENAR, ');
content = content.replace(/• Opsi B ── SALAH\n/g, '• Opsi B ── SALAH, ');
content = content.replace(/• Opsi C ── SALAH\n/g, '• Opsi C ── SALAH, ');
content = content.replace(/• Opsi D ── SALAH\n/g, '• Opsi D ── SALAH, ');
content = content.replace(/• Opsi E ── SALAH\n/g, '• Opsi E ── SALAH, ');
content = content.replace(/Opsi A: BENAR\n/g, '• Opsi A ── BENAR, ');
content = content.replace(/Opsi B: SALAH\n/g, '• Opsi B ── SALAH, ');
content = content.replace(/Opsi C: SALAH\n/g, '• Opsi C ── SALAH, ');
content = content.replace(/Opsi D: SALAH\n/g, '• Opsi D ── SALAH, ');
content = content.replace(/Opsi E: SALAH\n/g, '• Opsi E ── SALAH, ');

fs.writeFileSync('constants.ts.final', content, 'utf8');
