const fs = require('fs');
let code = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');

// The dropdown still relies on filteredProducts and searchQuery
// Let's use debounced values for dropdown visibility to avoid flash/jank
code = code.replace(
  /{isSearchFocused && searchQuery.length > 0 && \(/g,
  '{isSearchFocused && debouncedSearchQuery.length > 0 && ('
);

fs.writeFileSync('src/components/TopNavigation.tsx', code);
console.log("PATCHED TopNavigation");

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
// Let's check how TopNavigation is called
// We need to pass debouncedSearchQuery to TopNavigation
appCode = appCode.replace(
  /<TopNavigation/g,
  '<TopNavigation debouncedSearchQuery={debouncedSearchQuery}'
);
fs.writeFileSync('src/App.tsx', appCode);
console.log("PATCHED App.tsx");
