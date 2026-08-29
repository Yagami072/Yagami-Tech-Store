const fs = require('fs');
let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

// 1. Remove Bed
code = code.replace(/Bed, /g, '');

// 2. Fix product.link by using (product as any).link
code = code.replace(/product\.link/g, '(product as any).link');

fs.writeFileSync('src/components/ProductModal.tsx', code);
console.log("TS FIXED");
