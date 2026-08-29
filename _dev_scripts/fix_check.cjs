const fs = require('fs');
let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

const importMarker = `import { Loader2, Store } from 'lucide-react';`;
code = code.replace(importMarker, `import { Loader2, Store, Check } from 'lucide-react';`);

fs.writeFileSync('src/components/ProductModal.tsx', code);
console.log("FIXED");
