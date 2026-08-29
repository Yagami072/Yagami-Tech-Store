const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');
code = code.replace(
  'searchQuery={searchQuery}',
  'searchQuery={debouncedSearchQuery}' // pass debounced version
);
fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED App.tsx ProductGrid props");
