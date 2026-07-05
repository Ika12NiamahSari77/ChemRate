const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed5', 'utf8');

const manualFixes = [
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
  }
];

manualFixes.forEach(fix => {
  content = content.replace(fix.find, fix.replace);
});

fs.writeFileSync('constants.ts.fixed6', content, 'utf8');
