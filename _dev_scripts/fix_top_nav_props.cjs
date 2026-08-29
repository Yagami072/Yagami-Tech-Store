const fs = require('fs');
let code = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');

code = code.replace(
  'interface TopNavigationProps {',
  'interface TopNavigationProps {\n  debouncedSearchQuery?: string;'
);

code = code.replace(
  '  setSelectedProduct',
  '  setSelectedProduct,\n  debouncedSearchQuery = ""'
);

fs.writeFileSync('src/components/TopNavigation.tsx', code);
console.log("PATCHED Props");
