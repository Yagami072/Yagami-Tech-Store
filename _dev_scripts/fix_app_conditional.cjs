const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  /{!searchQuery && selectedCategory === 'TODOS' && selectedMarca === 'TODAS' && \(/g,
  '{!debouncedSearchQuery && selectedCategory === \'TODOS\' && selectedMarca === \'TODAS\' && ('
);

code = code.replace(
  /\) : selectedCategory !== "TODOS" && selectedMarca === "TODAS" && !searchQuery \? \(/g,
  ') : selectedCategory !== "TODOS" && selectedMarca === "TODAS" && !debouncedSearchQuery ? ('
);

fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED App.tsx conditional renders");
