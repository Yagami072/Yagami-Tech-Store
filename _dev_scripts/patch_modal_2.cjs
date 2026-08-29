const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// AI Card
code = code.replace(
  '<div className="bg-gradient-to-br from-indigo-50/80 via-white to-fuchsia-50/80 dark:from-indigo-900/20 dark:via-zinc-800/40 dark:to-fuchsia-900/20 rounded-[24px] p-5 border border-indigo-100/50 dark:border-indigo-500/20 shadow-sm relative overflow-hidden group">',
  '<div className="bg-zinc-50/50 dark:bg-[#111111]/80 rounded-[24px] p-5 sm:p-6 border border-zinc-100 dark:border-zinc-800/60 shadow-sm relative overflow-hidden group">'
);

code = code.replace(
  '<div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-fuchsia-400/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>',
  '<div className="absolute -top-10 -right-10 w-32 h-32 bg-zinc-200/50 dark:bg-zinc-800/50 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>'
);

code = code.replace(
  '<h4 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">',
  '<h4 className="text-sm font-medium tracking-wide text-zinc-900 dark:text-white flex items-center gap-1.5">'
);

code = code.replace(
  '<Sparkles className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />',
  '<Sparkles className="w-4 h-4 text-zinc-400" />'
);

code = code.replace(
  'bg-zinc-900 dark:bg-white hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-900 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 shadow-md hover:shadow-lg w-full sm:w-auto',
  'bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 px-4 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 shadow-sm w-full sm:w-auto'
);

code = code.replace(
  '<div className="text-[10px] text-indigo-700 dark:text-indigo-300 font-semibold leading-tight italic line-clamp-2 bg-indigo-50/80 dark:bg-indigo-900/30 p-2 rounded-xl">',
  '<div className="text-[10px] text-zinc-600 dark:text-zinc-400 font-medium leading-tight italic line-clamp-2 bg-zinc-100 dark:bg-zinc-800/50 p-2 rounded-xl">'
);

code = code.replace(
  '<h5 className="text-[11px] font-bold text-zinc-800 dark:text-zinc-200 line-clamp-2 leading-tight group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400">',
  '<h5 className="text-[11px] font-medium text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-tight">'
);

code = code.replace(
  '<div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-black mt-1 flex items-baseline gap-1">',
  '<div className="text-[11px] text-zinc-900 dark:text-zinc-100 font-medium mt-1 flex items-baseline gap-1">'
);


// Description Card
code = code.replace(
  '<div className="bg-zinc-50 dark:bg-zinc-800/60 rounded-[24px] p-5 border border-zinc-100 dark:border-zinc-700/50 shadow-sm">',
  '<div className="bg-white dark:bg-[#111111] rounded-[24px] p-5 sm:p-6 border border-zinc-100 dark:border-zinc-800/60 shadow-sm">'
);

code = code.replace(
  '<h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-3 flex items-center gap-2">\\n                        <FileText className="w-4 h-4 text-zinc-500" />\\n                        Descripción\\n                      </h4>',
  '<h4 className="text-sm font-medium tracking-wide text-zinc-900 dark:text-white mb-4 flex items-center gap-2">\\n                        <FileText className="w-4 h-4 text-zinc-400" />\\n                        Descripción\\n                      </h4>'
);

code = code.replace(
  'className="text-zinc-600 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed prose prose-indigo dark:prose-invert max-w-none"',
  'className="text-zinc-500 dark:text-zinc-400 text-xs sm:text-sm leading-relaxed prose prose-zinc dark:prose-invert max-w-none"'
);

// Suggestions Card
code = code.replace(
  '<div className="bg-zinc-50 dark:bg-zinc-800/60 rounded-[24px] p-5 border border-zinc-100 dark:border-zinc-700/50 shadow-sm">\\n                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-4">Quizás te interese...</h4>',
  '<div className="bg-white dark:bg-[#111111] rounded-[24px] p-5 sm:p-6 border border-zinc-100 dark:border-zinc-800/60 shadow-sm">\\n                      <h4 className="text-sm font-medium tracking-wide text-zinc-900 dark:text-white mb-4">Quizás te interese...</h4>'
);

code = code.replace(
  'className="bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-2xl p-2 flex flex-col gap-1.5 cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-500 hover:shadow-md transition-all group active:scale-95 shadow-sm"',
  'className="bg-zinc-50 dark:bg-[#161616] border border-zinc-100 dark:border-zinc-800/80 rounded-2xl p-2 flex flex-col gap-1.5 cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-600 hover:shadow-md transition-all group active:scale-95"'
);

code = code.replace(
  '<h5 className="text-[11px] font-bold text-zinc-800 dark:text-zinc-200 line-clamp-2 leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400">',
  '<h5 className="text-[11px] font-medium text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-tight">'
);

code = code.replace(
  '<div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-black mt-1 flex items-baseline gap-1">',
  '<div className="text-[11px] text-zinc-900 dark:text-zinc-100 font-medium mt-1 flex items-baseline gap-1">'
);

// Fixed Footer Buttons
code = code.replace(
  '<div className="bg-white dark:bg-zinc-800 border-t border-zinc-100 dark:border-zinc-700 p-3 sm:p-4 shrink-0 fixed md:absolute bottom-0 inset-x-0 md:inset-auto md:bottom-0 md:left-1/2 md:right-0 z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">',
  '<div className="bg-white dark:bg-[#0a0a0a] border-t border-zinc-100 dark:border-zinc-800/80 p-3 sm:p-4 shrink-0 fixed md:absolute bottom-0 inset-x-0 md:inset-auto md:bottom-0 md:left-1/2 md:right-0 z-30 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">'
);

code = code.replace(
  'className="flex-1 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-700 dark:text-emerald-400 py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl font-bold flex items-center justify-center gap-2 transition-all text-sm"',
  'className="flex-1 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800/50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl font-medium flex items-center justify-center gap-2 transition-all text-sm border border-zinc-200 dark:border-zinc-700"'
);

code = code.replace(
  'className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-xl hover:shadow-indigo-500/20 active:scale-95 text-sm"',
  'className="flex-1 bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900 py-3 sm:py-3.5 px-4 rounded-xl sm:rounded-2xl font-medium flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95 text-sm"'
);

code = code.replace(
  'className="flex-1 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700/50 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 py-2 sm:py-2.5 px-4 rounded-lg sm:rounded-xl font-medium flex items-center justify-center gap-2 transition-all text-xs border border-transparent"',
  'className="flex-1 bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 py-2 sm:py-2.5 px-4 rounded-lg sm:rounded-xl font-medium flex items-center justify-center gap-2 transition-all text-xs border border-zinc-200 dark:border-zinc-800"'
);

fs.writeFileSync('src/App.tsx', code);
