const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed2', 'utf8');

const manualFixes = [
  {
    find: `([H₂]₂/[H₂]₁)ˣ = v₂/v₁`,
    replace: `     [H₂]₂ ˣ        v₂\\n   (───────)  =   ────\\n     [H₂]₁          v₁`
  },
  {
    find: `k = A × exp(-Ea / RT)`,
    replace: `                 -Ea\\n   k = A × exp( ───── )\\n                 RT`
  },
  {
    find: `r = k [SO₂Cl₂] / [SO₂]`,
    replace: `        [SO₂Cl₂]\\n   r = k ────────\\n         [SO₂]` // Just in case
  }
];

manualFixes.forEach(fix => {
  content = content.replace(fix.find, fix.replace);
});

// Find any other / that might be a division.
// We can just find them and print them.
fs.writeFileSync('constants.ts.fixed3', content, 'utf8');
console.log('Applied third pass of fixes');
