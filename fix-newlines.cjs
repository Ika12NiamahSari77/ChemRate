const fs = require('fs');
let content = fs.readFileSync('constants.ts', 'utf8');

// Find double quoted strings that span multiple lines and fix them.
// Actually, it's safer to just take constants.ts.fixed2, and re-apply fix-further3, 4, 5 using properly escaped newlines.
