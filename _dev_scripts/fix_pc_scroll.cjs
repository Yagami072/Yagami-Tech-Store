const fs = require('fs');
let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

// Left Column: allow it to shrink on PC and have min-h-0
code = code.replace(
  'className="w-full md:w-1/2 flex flex-col border-b md:border-b-0 md:border-r border-zinc-100 dark:border-zinc-800 shrink-0"',
  'className="w-full md:w-1/2 flex flex-col border-b md:border-b-0 md:border-r border-zinc-100 dark:border-zinc-800 shrink-0 md:shrink md:min-h-0"'
);

fs.writeFileSync('src/components/ProductModal.tsx', code);
console.log("PATCHED Left column to allow PC scrolling");
