const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Modal Background
code = code.replace(
  '<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 md:bg-black/80 md:backdrop-blur-sm p-2 sm:p-4 overflow-y-auto">',
  '<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 md:bg-black/60 backdrop-blur-md p-2 sm:p-4 overflow-y-auto">'
);

// Modal Wrapper
code = code.replace(
  '<div className="bg-white dark:bg-zinc-800 w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl relative my-auto max-h-[92vh] will-change-[transform,opacity] hw-accelerate">',
  '<div className="bg-white dark:bg-[#0a0a0a] border border-black/5 dark:border-white/10 w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col shadow-2xl relative my-auto max-h-[92vh] will-change-[transform,opacity] hw-accelerate">'
);

// Header
code = code.replace(
  '<div className="flex justify-between items-center px-4 py-3 border-b border-zinc-100 dark:border-zinc-700 shrink-0 bg-white dark:bg-zinc-800 sticky top-0 z-20">',
  '<div className="flex justify-between items-center px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 shrink-0 bg-white dark:bg-[#0a0a0a] sticky top-0 z-20">'
);

// Header Categoria
code = code.replace(
  'className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block"',
  'className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.15em] block mb-1"'
);

// Header Title
code = code.replace(
  'className="font-semibold text-sm sm:text-base text-zinc-900 dark:text-white truncate"',
  'className="font-medium text-base sm:text-lg text-zinc-900 dark:text-zinc-100 truncate"'
);

// Left column
code = code.replace(
  '<div className="w-full md:w-1/2 flex flex-col border-b md:border-b-0 md:border-r border-zinc-100 dark:border-zinc-700 shrink-0">',
  '<div className="w-full md:w-1/2 flex flex-col border-b md:border-b-0 md:border-r border-zinc-100 dark:border-zinc-800 shrink-0">'
);
code = code.replace(
  '<div className="relative bg-zinc-50 dark:bg-[#0a0a0a] flex-grow flex items-center justify-center min-h-[280px] sm:min-h-[380px] h-[35vh] md:h-auto p-4 overflow-hidden">',
  '<div className="relative bg-zinc-50 dark:bg-[#111111] flex-grow flex items-center justify-center min-h-[280px] sm:min-h-[380px] h-[35vh] md:h-auto p-4 overflow-hidden">'
);
code = code.replace(
  '<div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 border-t border-zinc-100 dark:border-zinc-700 flex justify-center shrink-0">',
  '<div className="p-3 bg-white dark:bg-[#111111] border-t border-zinc-100 dark:border-zinc-800 flex justify-center shrink-0">'
);

// Thumbnail buttons
code = code.replace(
  /className=\`flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-white dark:bg-zinc-700 rounded-lg overflow-hidden border-2 transition-all \$\{/g,
  `className=\`flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-white dark:bg-zinc-800 rounded-lg overflow-hidden border transition-all \${`
);
code = code.replace(
  'border-indigo-600 dark:border-indigo-400 shadow-sm',
  'border-zinc-900 dark:border-zinc-100 shadow-sm scale-105'
);

// Right Column
code = code.replace(
  '<div className="w-full md:w-1/2 flex flex-col bg-white dark:bg-zinc-900 md:overflow-y-auto relative">',
  '<div className="w-full md:w-1/2 flex flex-col bg-white dark:bg-[#0a0a0a] md:overflow-y-auto relative">'
);

// Card 1: Title and Price
code = code.replace(
  '<div className="bg-zinc-50 dark:bg-zinc-800/60 rounded-[24px] p-5 border border-zinc-100 dark:border-zinc-700/50 flex flex-col gap-4 shadow-sm">',
  '<div className="bg-white dark:bg-[#111111] rounded-[24px] p-5 sm:p-6 border border-zinc-100 dark:border-zinc-800/60 flex flex-col gap-4 shadow-sm">'
);

code = code.replace(
  '<h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white leading-tight">',
  '<h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-zinc-900 dark:text-white leading-tight">'
);

code = code.replace(
  '<div className="text-3xl sm:text-4xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight">',
  '<div className="text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900 dark:text-white">'
);

code = code.replace(
  '<div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 bg-white dark:bg-zinc-700/50 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-600 shadow-sm">',
  '<div className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/50 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700/50 shadow-sm">'
);

code = code.replace(
  '<Tag className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />',
  '<Tag className="w-3.5 h-3.5 text-zinc-400" />'
);

code = code.replace(
  '<span\\n                            key={i}\\n                            className="inline-block bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[11px] px-3 py-1 rounded-full font-medium border border-zinc-200 dark:border-zinc-700 shadow-sm"\\n                          >',
  '<span\\n                            key={i}\\n                            className="inline-block bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 text-[11px] px-3 py-1 rounded-full font-medium border border-zinc-200 dark:border-zinc-700/50 shadow-sm"\\n                          >'
);

// Variants Card
code = code.replace(
  '<div className="bg-zinc-50 dark:bg-zinc-800/60 rounded-[24px] p-5 border border-zinc-100 dark:border-zinc-700/50 shadow-sm">',
  '<div className="bg-white dark:bg-[#111111] rounded-[24px] p-5 sm:p-6 border border-zinc-100 dark:border-zinc-800/60 shadow-sm">'
);

code = code.replace(
  '<h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-3 flex items-center gap-2">',
  '<h4 className="text-sm font-medium tracking-wide text-zinc-900 dark:text-white mb-4 flex items-center gap-2">'
);

code = code.replace(
  '<span className="text-xs font-normal text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 px-2 py-0.5 rounded-full shadow-sm">',
  '<span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/50 px-2 py-0.5 rounded-full">'
);

code = code.replace(
  'border-indigo-600 bg-indigo-600 text-white scale-[1.02] shadow-md',
  'border-zinc-900 dark:border-white bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 scale-[1.02] shadow-md'
);

code = code.replace(
  'hover:border-indigo-300 dark:hover:border-indigo-600/50',
  'hover:border-zinc-400 dark:hover:border-zinc-500'
);


fs.writeFileSync('src/App.tsx', code);
