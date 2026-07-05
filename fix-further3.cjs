const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed4', 'utf8');

// Replace any remaining ([H₂]₂/[H₂]₁)ˣ = v₂/v₁
content = content.replace(/\(\[H₂\]₂\/\[H₂\]₁\)ˣ = v₂\/v₁/g, 
`     [H₂]₂ ˣ        v₂
   (───────)  =   ────
     [H₂]₁          v₁`);

content = content.replace(/\(0,0050\/0,0100\)ˣ = 1,2 × 10⁻⁶ \/ 2,4 × 10⁻⁶/g,
`     0,0050 ˣ      1,2 × 10⁻⁶
   (────────)  =  ────────────
     0,0100        2,4 × 10⁻⁶`);

content = content.replace(/\(\[NO\]₃\/\[NO\]₁\)ʸ = v₃\/v₁/g,
`     [NO]₃ ʸ        v₃
   (───────)  =   ────
     [NO]₁          v₁`);

content = content.replace(/\(0,0125\/0,0250\)ʸ = 0,6 × 10⁻⁶ \/ 2,4 × 10⁻⁶/g,
`     0,0125 ʸ      0,6 × 10⁻⁶
   (────────)  =  ────────────
     0,0250        2,4 × 10⁻⁶`);

content = content.replace(/\(\[H₂\]₂\/\[H₂\]₁\)ʸ = v₂\/v₁/g,
`     [H₂]₂ ʸ        v₂
   (───────)  =   ────
     [H₂]₁          v₁`);

content = content.replace(/\(0,3\/0,1\)ʸ = 9,6\/3,2/g,
`      0,3 ʸ        9,6
   (───────)  =   ────
      0,1          3,2`);

content = content.replace(/\(\[NO\]₄\/\[NO\]₃\)ˣ = v₄\/v₃/g,
`     [NO]₄ ˣ        v₄
   (───────)  =   ────
     [NO]₃          v₃`);

content = content.replace(/\(0,4\/0,2\)ˣ = 4,0\/1,0/g,
`      0,4 ˣ        4,0
   (───────)  =   ────
      0,2          1,0`);

// In 1095: "1/4 kalinya"
content = content.replace(/1\/4 kalinya/g, 'seperempat kalinya');
// Replace "M = mol / Volume"
content = content.replace(/M = mol \/ Volume/g, '       mol\n   M = ──────\n      Volume');

fs.writeFileSync('constants.ts.fixed5', content, 'utf8');
