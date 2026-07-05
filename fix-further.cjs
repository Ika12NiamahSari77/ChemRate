const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed1', 'utf8');

// Fix bullet points in DIKETAHUI
// Actually, it's easier to just replace any \n\d+\.  with \n•  if it's inside DIKETAHUI
content = content.replace(/\\n➤ DIKETAHUI\\n([\s\S]*?)\\n➤ DITANYA/g, (match, p1) => {
  return '\\n➤ DIKETAHUI\\n' + p1.replace(/\\n\d+\. /g, '\\n• ') + '\\n➤ DITANYA';
});

// Convert remaining horizontal divisions to vertical if possible
// We will do this manually for the exact ones found
const manualFixes = [
  {
    find: `[HI]₂ / [HI]₁ = 0,030 / 0,015 = 2`,
    replace: `   [HI]₂        0,030\\n  ───────  =  ───────  =  2\\n   [HI]₁        0,015`
  },
  {
    find: `v₂ / v₁ = (4,4 × 10⁻³) / (1,1 × 10⁻³) = 4`,
    replace: `    v₂        4,4 × 10⁻³\\n   ────  =  ────────────  =  4\\n    v₁        1,1 × 10⁻³`
  },
  {
    find: `k = v / [HI]²`,
    replace: `        v\\n   k = ────\\n       [HI]²`
  },
  {
    find: `k₁ = (1,1 × 10⁻³) / (0,015)²`,
    replace: `        1,1 × 10⁻³\\n  k₁ = ────────────\\n         (0,015)²`
  },
  {
    find: `k₁ = (1,1 × 10⁻³) / (2,25 × 10⁻⁴)`,
    replace: `        1,1 × 10⁻³\\n  k₁ = ──────────────\\n        2,25 × 10⁻⁴`
  },
  {
    find: `k₂ = (4,4 × 10⁻³) / (0,030)²`,
    replace: `        4,4 × 10⁻³\\n  k₂ = ────────────\\n         (0,030)²`
  },
  {
    find: `k₂ = (4,4 × 10⁻³) / (9,0 × 10⁻⁴)`,
    replace: `        4,4 × 10⁻³\\n  k₂ = ──────────────\\n        9,0 × 10⁻⁴`
  },
  {
    find: `k₃ = (9,9 × 10⁻³) / (0,045)²`,
    replace: `        9,9 × 10⁻³\\n  k₃ = ────────────\\n         (0,045)²`
  },
  {
    find: `k₃ = (9,9 × 10⁻³) / (2,025 × 10⁻³)`,
    replace: `        9,9 × 10⁻³\\n  k₃ = ───────────────\\n        2,025 × 10⁻³`
  },
  {
    find: `[HI]₃ / [HI]₁ = 0,045 / 0,015 = 3`,
    replace: `   [HI]₃        0,045\\n  ───────  =  ───────  =  3\\n   [HI]₁        0,015`
  },
  {
    find: `v₃ / v₁ = (9,9 × 10⁻³) / (1,1 × 10⁻³) = 9`,
    replace: `    v₃        9,9 × 10⁻³\\n   ────  =  ────────────  =  9\\n    v₁        1,1 × 10⁻³`
  },
  {
    find: `[HI]² = v / k`,
    replace: `          v\\n   [HI]² = ───\\n          k`
  },
  {
    find: `[HI]² = (2,0 × 10⁻²) / 4,89`,
    replace: `           2,0 × 10⁻²\\n   [HI]² = ────────────\\n              4,89`
  },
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
    find: `Laju reaksi (r) = - d[SO₂Cl₂]/dt = + d[SO₂]/dt = + d[Cl₂]/dt`,
    replace: `                    d[SO₂Cl₂]         d[SO₂]         d[Cl₂]\\n   Laju reaksi (r) = - ───────── = + ──────── = + ────────\\n                       dt              dt             dt`
  },
  {
    find: `M = mol / Volume`,
    replace: `       mol\\n   M = ──────\\n      Volume`
  },
  {
    find: `(1/2)ˣ = 1/2`,
    replace: `     1 ˣ     1\\n   (───)  = ───\\n     2       2`
  },
  {
    find: `(1/2)ʸ = 1/4`,
    replace: `     1 ʸ     1\\n   (───)  = ───\\n     2       4`
  }
];

manualFixes.forEach(fix => {
  content = content.replace(fix.find, fix.replace);
});

// Some options might have • Opsi A (text) ── SALAH, wait, if they have • A. it was replaced by • Opsi A ── 
// Let's ensure it says "── SALAH" or "── BENAR"
// In the current text, it might just say "• Opsi A ── Salah, karena...". We should uppercase Salah to SALAH.
content = content.replace(/── Salah/g, '── SALAH');
content = content.replace(/── Benar/g, '── BENAR');

fs.writeFileSync('constants.ts.fixed2', content, 'utf8');
console.log('Applied second pass of fixes');
