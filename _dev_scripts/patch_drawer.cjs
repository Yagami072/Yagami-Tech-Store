const fs = require('fs');
let code = fs.readFileSync('src/components/QuoteDrawer.tsx', 'utf-8');

// Container
code = code.replace(
  'className="flex flex-col h-full bg-white dark:bg-gray-800 w-full max-w-md ml-auto shadow-2xl overflow-hidden border-l border-transparent dark:border-gray-700"',
  'className="flex flex-col h-full bg-white dark:bg-[#111111] w-full max-w-md ml-auto shadow-2xl overflow-hidden border-l border-zinc-200 dark:border-zinc-800"'
);

// Header
code = code.replace(
  'className="p-4 bg-indigo-600 dark:bg-indigo-700 text-white flex justify-between items-center shrink-0"',
  'className="p-5 bg-white dark:bg-[#111111] text-zinc-900 dark:text-white flex justify-between items-center shrink-0 border-b border-zinc-200 dark:border-zinc-800"'
);
code = code.replace(
  '<p className="text-xs text-indigo-100">',
  '<p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">'
);
code = code.replace(
  'className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white"',
  'className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-500 dark:text-zinc-400"'
);

// Empty state
code = code.replace(
  'className="flex-grow overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900"',
  'className="flex-grow overflow-y-auto p-4 sm:p-5 space-y-3 bg-zinc-50/50 dark:bg-[#0a0a0a]"'
);
code = code.replace(
  'className="flex flex-col items-center justify-center h-64 text-center text-gray-500 dark:text-gray-400"',
  'className="flex flex-col items-center justify-center h-64 text-center text-zinc-500 dark:text-zinc-400"'
);
code = code.replace(
  'className="w-12 h-12 text-gray-300 dark:text-gray-600 mb-3"',
  'className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mb-4"'
);
code = code.replace(
  'className="font-medium text-gray-800 dark:text-gray-300 text-sm"',
  'className="font-medium text-zinc-900 dark:text-white text-sm"'
);
code = code.replace(
  'className="text-xs text-gray-400 dark:text-gray-500 max-w-xs mt-1"',
  'className="text-xs text-zinc-500 max-w-xs mt-2"'
);

// Items
code = code.replace(
  'className="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xs flex gap-3 items-center"',
  'className="bg-white dark:bg-[#111111] p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex gap-3 items-center group"'
);
code = code.replace(
  'className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden shrink-0 border border-gray-100 dark:border-gray-600"',
  'className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-lg overflow-hidden shrink-0 border border-zinc-200 dark:border-zinc-700"'
);
code = code.replace(
  'className="w-full h-full flex items-center justify-center text-[10px] text-gray-400 dark:text-gray-500"',
  'className="w-full h-full flex items-center justify-center text-[10px] text-zinc-400"'
);
code = code.replace(
  'className="font-semibold text-xs text-gray-900 dark:text-white truncate leading-snug"',
  'className="font-semibold text-xs sm:text-sm text-zinc-900 dark:text-white truncate leading-snug"'
);
code = code.replace(
  'className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium truncate"',
  'className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium truncate mt-0.5"'
);
code = code.replace(
  'className="text-[10px] text-gray-400 dark:text-gray-500"',
  'className="text-[10px] text-zinc-400 font-medium mt-0.5"'
);
code = code.replace(
  'className="font-bold text-xs text-gray-900 dark:text-gray-100 mt-0.5"',
  'className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-white mt-1"'
);
code = code.replace(
  'className="text-[10px] font-normal text-gray-500 dark:text-gray-400"',
  'className="text-[10px] font-normal text-zinc-500 ml-1"'
);
code = code.replace(
  'className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-lg border border-gray-200 dark:border-gray-600"',
  'className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-lg border border-zinc-200 dark:border-zinc-700"'
);
code = code.replace(
  'className="p-1 hover:bg-white dark:hover:bg-gray-600 rounded transition-colors text-gray-700 dark:text-gray-300"',
  'className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded transition-colors text-zinc-700 dark:text-zinc-300 shadow-sm"'
);
code = code.replace(
  'className="w-5 text-center text-xs font-bold text-gray-800 dark:text-gray-100"',
  'className="w-5 text-center text-xs font-bold text-zinc-800 dark:text-zinc-100"'
);
code = code.replace(
  'className="p-1 hover:bg-white dark:hover:bg-gray-600 rounded transition-colors text-gray-700 dark:text-gray-300"',
  'className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded transition-colors text-zinc-700 dark:text-zinc-300 shadow-sm"'
);
code = code.replace(
  'className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 p-1 text-[11px] flex items-center gap-0.5"',
  'className="text-zinc-400 hover:text-red-500 dark:hover:text-red-400 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"'
);
code = code.replace(
  '<Trash2 className="w-3 h-3" />',
  '<Trash2 className="w-3.5 h-3.5" />'
);


// Footer
code = code.replace(
  'className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 space-y-3 shrink-0 shadow-lg"',
  'className="p-5 bg-white dark:bg-[#111111] border-t border-zinc-200 dark:border-zinc-800 space-y-4 shrink-0 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)]"'
);
code = code.replace(
  'className="text-xs text-gray-500 dark:text-gray-400 font-medium"',
  'className="text-sm text-zinc-500 dark:text-zinc-400 font-medium"'
);
code = code.replace(
  'className="text-xl font-bold text-indigo-600 dark:text-indigo-400"',
  'className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight"'
);

// Buttons
code = code.replace(
  'className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-4 rounded-xl font-semibold text-xs sm:text-sm shadow-sm transition-colors"',
  'className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-3 px-4 rounded-xl font-bold text-sm shadow-sm transition-all active:scale-[0.98]"'
);
code = code.replace(
  'isGeneratingPDF ? "bg-indigo-400" : "bg-indigo-600 hover:bg-indigo-700"',
  'isGeneratingPDF ? "bg-zinc-800 dark:bg-zinc-200 text-white dark:text-zinc-900 opacity-70" : "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100"'
);
code = code.replace(
  'text-white py-2.5 px-4 rounded-xl font-semibold text-xs sm:text-sm shadow-sm transition-colors`}',
  'py-3 px-4 rounded-xl font-bold text-sm shadow-sm transition-all active:scale-[0.98]`}'
);

code = code.replace(
  'className="flex-1 flex items-center justify-center gap-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 py-2 px-3 rounded-xl font-medium text-xs transition-colors border border-gray-200 dark:border-gray-600"',
  'className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-[#111111] hover:bg-zinc-50 dark:hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 py-2.5 px-3 rounded-xl font-medium text-xs sm:text-sm transition-colors border border-zinc-200 dark:border-zinc-800"'
);

code = code.replace(
  'className="px-3 py-2 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 rounded-xl font-medium text-xs transition-colors border border-red-100 dark:border-red-900/50 flex items-center gap-1"',
  'className="px-4 py-2.5 bg-white dark:bg-[#111111] hover:bg-red-50 dark:hover:bg-red-950/30 text-red-600 dark:text-red-500 rounded-xl font-medium text-xs sm:text-sm transition-colors border border-zinc-200 dark:border-zinc-800 hover:border-red-200 dark:hover:border-red-900/50 flex items-center gap-1.5"'
);


fs.writeFileSync('src/components/QuoteDrawer.tsx', code);
