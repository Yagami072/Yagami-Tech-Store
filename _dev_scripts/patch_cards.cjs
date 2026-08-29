const fs = require('fs');

let fileContent = fs.readFileSync('src/App.tsx', 'utf8');

const target1 = `className="bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col cursor-pointer group active:scale-[0.98] relative"`;
const replace1 = `className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-white/40 dark:border-white/10 flex flex-col cursor-pointer group active:scale-[0.98] bg-white/70 dark:bg-gray-900/50 backdrop-blur-xl"`;

const target2 = `className="absolute top-2 left-2 z-10 bg-indigo-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm"`;
const replace2 = `className="absolute top-3 left-3 z-20 bg-indigo-600/90 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full shadow-lg"`;

const target3 = `className="aspect-[4/3] bg-gray-100 dark:bg-gray-700 relative overflow-hidden"`;
const replace3 = `className="aspect-[4/3] bg-gray-100/50 dark:bg-gray-800/50 relative overflow-hidden"`;

const target4 = `className="absolute top-2 right-2 p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-md transition-transform hover:scale-110 active:scale-95"`;
const replace4 = `className="absolute top-3 right-3 p-2 bg-white/20 hover:bg-emerald-500 backdrop-blur-md border border-white/40 text-white hover:text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"`;

const target5 = `className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </div>

                    {/* Card Info */}
                    <div className="p-3 sm:p-5 flex flex-col flex-grow">`;
const replace5 = `w-4 h-4 drop-shadow-md" />
                      </button>
                      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/90 dark:from-gray-900/90 to-transparent pointer-events-none"></div>
                    </div>

                    {/* Card Info */}
                    <div className="p-4 sm:p-5 flex flex-col flex-grow relative z-10 bg-gradient-to-b from-white/90 to-white/70 dark:from-gray-900/90 dark:to-gray-900/70">`;

const target6 = `className="flex items-center gap-1.5 text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 px-2 py-1 rounded-md w-fit max-w-full truncate"`;
const replace6 = `className="flex items-center gap-2 text-[11px] sm:text-xs text-gray-600 dark:text-gray-300 bg-black/5 dark:bg-white/5 backdrop-blur-sm px-2.5 py-1.5 rounded-lg w-fit max-w-full truncate border border-black/5 dark:border-white/5"`;

const target7 = `className="flex items-center justify-between pt-1 border-t border-gray-50 dark:border-gray-700"`;
const replace7 = `className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/10"`;

const target8 = `bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-600 dark:hover:bg-indigo-600 text-indigo-700 dark:text-indigo-400 hover:text-white dark:hover:text-white`;
const replace8 = `bg-white/50 dark:bg-gray-800/50 backdrop-blur-md border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-600 hover:border-indigo-500 text-indigo-700 dark:text-indigo-400 hover:text-white dark:hover:text-white hover:shadow-indigo-500/20 border`;


fileContent = fileContent.replace(target1, replace1);
fileContent = fileContent.replace(target2, replace2);
fileContent = fileContent.replace(target3, replace3);
fileContent = fileContent.replace(target4, replace4);
fileContent = fileContent.replace(target5, replace5);
fileContent = fileContent.replace(target6, replace6);
fileContent = fileContent.replace(target7, replace7);
fileContent = fileContent.replace(target8, replace8);

fs.writeFileSync('src/App.tsx', fileContent);
