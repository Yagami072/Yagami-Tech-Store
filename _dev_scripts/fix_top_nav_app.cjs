const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  'searchQuery={debouncedSearchQuery}\n        setSearchQuery={setSearchQuery}',
  'searchQuery={searchQuery}\n        debouncedSearchQuery={debouncedSearchQuery}\n        setSearchQuery={setSearchQuery}'
);

fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED TopNavigation props in App.tsx");
