const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed6', 'utf8');

const manualFixes = [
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
  }
];

manualFixes.forEach(fix => {
  // Use global replace if they appear multiple times
  content = content.split(fix.find).join(fix.replace);
});

fs.writeFileSync('constants.ts.fixed7', content, 'utf8');
