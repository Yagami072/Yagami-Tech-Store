const fs = require('fs');
let code = fs.readFileSync('src/components/ProductModal.tsx', 'utf-8');

// Revert font sizes
code = code.replace(
  'text-3xl sm:text-4xl md:text-3xl font-black text-indigo-600',
  'text-3xl sm:text-4xl font-black text-indigo-600'
);

code = code.replace(
  'p-3.5 sm:p-4 md:p-3 rounded-xl sm:rounded-2xl md:rounded-xl border-2 transition-all group',
  'p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all group'
);

code = code.replace(
  'font-bold text-sm sm:text-base md:text-sm ${',
  'font-bold text-sm sm:text-base ${'
);

code = code.replace(
  'font-black text-sm sm:text-base md:text-sm ${',
  'font-black text-sm sm:text-base ${'
);

fs.writeFileSync('src/components/ProductModal.tsx', code);
console.log("REVERTED font sizes");
