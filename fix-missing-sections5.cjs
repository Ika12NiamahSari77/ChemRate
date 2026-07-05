const fs = require('fs');
let content = fs.readFileSync('constants.ts.fixed11', 'utf8');

content = content.replace(/\(0,8\/0,4\)ˣ = 152\/73/g, 
`      0,8 ˣ       152\\n   (──────)  =  ─────\\n      0,4          73`);

content = content.replace(/\(\[Br⁻\]₃\/\[Br⁻\]₁\)ʸ = v₃\/v₁/g, 
`     [Br⁻]₃ ʸ        v₃\\n   (───────)  =   ────\\n     [Br⁻]₁          v₁`);

content = content.replace(/\(\[Br⁻\]₃\/\[Br⁻\]₁\)ʸ = t₁\/t₃/g, 
`     [Br⁻]₃ ʸ        t₁\\n   (───────)  =   ────\\n     [Br⁻]₁          t₃`);

content = content.replace(/\(0,48\/0,24\)ʸ = 152\/75/g, 
`      0,48 ʸ      152\\n   (──────)  =  ─────\\n      0,24         75`);

content = content.replace(/\(\[H⁺\]₄\/\[H⁺\]₂\)ᶻ = v₄\/v₂/g, 
`     [H⁺]₄ ᶻ        v₄\\n   (───────)  =   ────\\n     [H⁺]₂          v₂`);

content = content.replace(/\(\[H⁺\]₄\/\[H⁺\]₂\)ᶻ = t₂\/t₄/g, 
`     [H⁺]₄ ᶻ        t₂\\n   (───────)  =   ────\\n     [H⁺]₂          t₄`);

content = content.replace(/\(0,02\/0,01\)ᶻ = 73\/19/g, 
`      0,02 ᶻ       73\\n   (──────)  =  ─────\\n      0,01         19`);

content = content.replace(/Hukum\/rumus/g, 'Hukum atau rumus');
content = content.replace(/Hukum \/ Rumus/g, 'Hukum atau Rumus');
content = content.replace(/Hukum\/Rumus/g, 'Hukum atau Rumus');

fs.writeFileSync('constants.ts', content, 'utf8');
