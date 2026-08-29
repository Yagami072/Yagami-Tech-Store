const fs = require('fs');

let emptyCode = fs.readFileSync('src/components/EmptyState.tsx', 'utf-8');
emptyCode = emptyCode.replace(
  `                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("TODOS");
                    setSelectedMarca("TODAS");
                  }}`,
  `                  onClick={onClearFilters}`
);
fs.writeFileSync('src/components/EmptyState.tsx', emptyCode);

let appCode = fs.readFileSync('src/App.tsx', 'utf-8');
// Fix lint issues
appCode = appCode.replace(`ShoppingBag, `, ``);
fs.writeFileSync('src/App.tsx', appCode);

console.log("PATCHED");
