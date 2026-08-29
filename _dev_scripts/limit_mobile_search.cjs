const fs = require('fs');

let code = fs.readFileSync('src/components/MobileSearchModal.tsx', 'utf-8');
code = code.replace(
  'mobileFilteredProducts.map(product => (',
  'mobileFilteredProducts.slice(0, 50).map(product => ('
);
fs.writeFileSync('src/components/MobileSearchModal.tsx', code);
console.log("PATCHED MobileSearchModal");
