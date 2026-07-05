const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed9', 'utf8');

content = content.replace(/1\/t/g, '(1)(t)⁻¹');
content = content.replace(/ada\/tidaknya/g, 'ada atau tidaknya');
content = content.replace(/k = v \/ \[HI\]²/g, `        v\\n   k = ────\\n       [HI]²`);
content = content.replace(/\(1\/2\)² = 1\/4 kali/g, 'seperempat kali');
content = content.replace(/v' = \(1\/4\) × v₃/g, "v' = (0,25) × v₃");
content = content.replace(/v' = \(1\/4\) × \(9,9 × 10⁻³\)/g, "v' = (0,25) × (9,9 × 10⁻³)");

content = content.replace(/\(\[NO\]₂\/\[NO\]₁\)ˣ = v₂\/v₁/g,
`     [NO]₂ ˣ        v₂\\n   (───────)  =   ────\\n     [NO]₁          v₁`);

content = content.replace(/\(12\/6\)ˣ = 8\/2/g,
`      12 ˣ        8\\n   (────)  =   ────\\n       6          2`);

content = content.replace(/\(\[H₂\]₃\/\[H₂\]₁\)ʸ = v₃\/v₁/g,
`     [H₂]₃ ʸ        v₃\\n   (───────)  =   ────\\n     [H₂]₁          v₁`);

content = content.replace(/\(4\/2\)ʸ = 4\/2/g,
`       4 ʸ        4\\n   (────)  =   ────\\n       2          2`);

content = content.replace(/\(\[BrO₃⁻\]₂\/\[BrO₃⁻\]₁\)ˣ = v₂\/v₁/g,
`     [BrO₃⁻]₂ ˣ        v₂\\n   (─────────)  =   ────\\n     [BrO₃⁻]₁          v₁`);

content = content.replace(/\(0,2\/0,1\)ˣ = 16\/8/g,
`      0,2 ˣ        16\\n   (──────)  =   ────\\n      0,1           8`);

content = content.replace(/\(\[Br⁻\]₃\/\[Br⁻\]₂\)ʸ = v₃\/v₂/g,
`     [Br⁻]₃ ʸ        v₃\\n   (───────)  =   ────\\n     [Br⁻]₂          v₂`);

content = content.replace(/\(0,2\/0,1\)ʸ = 32\/16/g,
`      0,2 ʸ        32\\n   (──────)  =   ────\\n      0,1          16`);

content = content.replace(/\(\[H⁺\]₄\/\[H⁺\]₃\)ᶻ = v₄\/v₃/g,
`     [H⁺]₄ ᶻ        v₄\\n   (───────)  =   ────\\n     [H⁺]₃          v₃`);

content = content.replace(/\(0,2\/0,1\)ᶻ = 128\/32/g,
`      0,2 ᶻ       128\\n   (──────)  =  ─────\\n      0,1          32`);

fs.writeFileSync('constants.ts.fixed10', content, 'utf8');
