const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// The divider is at line 1161:
// <div className="flex items-center gap-4 mb-6 mt-12">
// <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-grow"></div>
// <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-widest">
//   Todos los productos
// </h2>

code = code.replace(
  '<h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-widest">\n                  Todos los productos\n                </h2>',
  '<h2 className="text-base font-serif italic text-zinc-600 dark:text-zinc-400">\n                  Explora todos nuestros productos\n                </h2>'
);

fs.writeFileSync('src/App.tsx', code);
console.log("PATCHED Todos divider");
