const fs = require('fs');

let code = fs.readFileSync('src/components/HomeCategoryGrid.tsx', 'utf-8');

code = code.replace(
  '<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">',
  '<div className="flex overflow-x-auto pb-4 pt-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 gap-3 sm:gap-4 snap-x snap-mandatory scrollbar-hide">'
);

code = code.replace(
  'className={`group relative flex flex-col items-center justify-center p-6 bg-white dark:bg-zinc-900/50 rounded-2xl sm:rounded-3xl border border-zinc-100 dark:border-zinc-800 transition-all duration-300 overflow-hidden ${config.border} hover:shadow-lg hover:-translate-y-1`}',
  'className={`group relative flex flex-col items-center justify-center p-6 bg-white dark:bg-zinc-900/50 rounded-2xl sm:rounded-3xl border border-zinc-100 dark:border-zinc-800 transition-all duration-300 overflow-hidden ${config.border} hover:shadow-lg hover:-translate-y-1 shrink-0 w-36 sm:w-48 snap-start`}'
);

fs.writeFileSync('src/components/HomeCategoryGrid.tsx', code);
console.log("PATCHED HomeCategoryGrid.tsx to be horizontal");
