const fs = require('fs');
let code = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');

code = code.replace(
  '  setSelectedProduct,\n  debouncedSearchQuery = "": (product: Product | null) => void;',
  '  setSelectedProduct: (product: Product | null) => void;'
);

code = code.replace(
  'export function TopNavigation({',
  'export function TopNavigation({\n  debouncedSearchQuery = "",'
);

fs.writeFileSync('src/components/TopNavigation.tsx', code);
console.log("FIXED TopNavigation");
