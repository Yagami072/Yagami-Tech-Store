const fs = require('fs');
let code = fs.readFileSync('src/types.ts', 'utf-8');
code = code.replace(
  'compare_at_price?: string | number;',
  'compare_at_price?: string | number;\n  created_at?: string;'
);
fs.writeFileSync('src/types.ts', code);
console.log("PATCHED types.ts");
