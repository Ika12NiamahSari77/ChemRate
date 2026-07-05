const fs = require('fs');

let content = fs.readFileSync('constants.ts', 'utf8');

// 1. Fix Headers
content = content.replace(/PEMBAHASAN SISTEMATIS/g, '=== PEMBAHASAN SISTEMATIS ===');
content = content.replace(/=== === PEMBAHASAN SISTEMATIS === ===/g, '=== PEMBAHASAN SISTEMATIS ===');

// Replace variations of DIKETAHUI
content = content.replace(/\\nDIKETAHUI:?\\n/g, '\\n\\n➤ DIKETAHUI\\n');
content = content.replace(/\\nDIKETAHUI/g, '\\n\\n➤ DIKETAHUI');

// Replace variations of DITANYA
content = content.replace(/\\nDITANYA:?\\n/g, '\\n\\n➤ DITANYA\\n');
content = content.replace(/\\nDITANYA/g, '\\n\\n➤ DITANYA');

// Replace variations of DIJAWAB
content = content.replace(/\\nDIJAWAB:?\\n/g, '\\n\\n➤ DIJAWAB\\n');
content = content.replace(/\\nDIJAWAB/g, '\\n\\n➤ DIJAWAB');

// Replace variations of KESIMPULAN
content = content.replace(/\\nKESIMPULAN:?\\n/g, '\\n\\n➤ KESIMPULAN\\n');
content = content.replace(/\\nKESIMPULAN/g, '\\n\\n➤ KESIMPULAN');

// Replace variations of ANALISIS PER OPSI JAWABAN
content = content.replace(/\\nANALISIS PER OPSI JAWABAN:?\\n/g, '\\n\\n➤ ANALISIS PER OPSI JAWABAN\\n');
content = content.replace(/\\nANALISIS PER OPSI JAWABAN/g, '\\n\\n➤ ANALISIS PER OPSI JAWABAN');

// Fix some double ➤
content = content.replace(/➤ ➤/g, '➤');

// 2. Fix Carets to Unicode Superscripts
content = content.replace(/\^2/g, '²');
content = content.replace(/\^3/g, '³');
content = content.replace(/\^n/g, 'ⁿ');
content = content.replace(/\^x/g, 'ˣ');
content = content.replace(/\^y/g, 'ʸ');
content = content.replace(/\^\(2\)/g, '²');
content = content.replace(/\^\(3\)/g, '³');
content = content.replace(/\^(\+|-)?1/g, (match, sign) => sign === '-' ? '⁻¹' : '¹');

// Fix specific options format. If it says • A. Salah => • Opsi A (...) ── SALAH
// Actually, it's easier to just leave the exact text but ensure it starts with Opsi. 
// Let's do this:
content = content.replace(/• A\. /g, '• Opsi A ── ');
content = content.replace(/• B\. /g, '• Opsi B ── ');
content = content.replace(/• C\. /g, '• Opsi C ── ');
content = content.replace(/• D\. /g, '• Opsi D ── ');
content = content.replace(/• E\. /g, '• Opsi E ── ');

fs.writeFileSync('constants.ts.fixed1', content, 'utf8');
console.log('Applied first pass of fixes');
