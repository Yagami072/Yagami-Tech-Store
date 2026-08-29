const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

code = code.replace(
  'className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 font-semibold text-xs sm:text-sm transition-colors border border-indigo-500 will-change-transform hw-accelerate"',
  'className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full shadow-lg hover:shadow-xl flex items-center gap-2.5 font-medium text-xs sm:text-sm transition-all will-change-transform hw-accelerate border border-black/5 dark:border-white/10 group active:scale-95"'
);

code = code.replace(
  '<span>Ver Cotización</span>',
  '<span className="tracking-wide">Ver Cotización</span>'
);

code = code.replace(
  '<span className="bg-white text-indigo-600 font-bold px-2 py-0.5 rounded-full text-xs">',
  '<span className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white font-medium px-2 py-0.5 rounded-full text-[10px] sm:text-xs shadow-sm border border-black/10 dark:border-white/10 ml-1">'
);

code = code.replace(
  '<span className="hidden sm:inline border-l border-indigo-400 pl-2 font-bold">',
  '<span className="hidden sm:inline border-l border-zinc-700 dark:border-zinc-200 pl-3 ml-1 font-medium tracking-wide">'
);

fs.writeFileSync('src/App.tsx', code);
