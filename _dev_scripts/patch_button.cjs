const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldFlex = '<div className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/10">';
const newFlex = '<div className="flex flex-wrap items-center justify-between pt-3 border-t border-black/5 dark:border-white/10 gap-2">';

code = code.replace(oldFlex, newFlex);

const oldPriceLeft = '                          <div>\n                            <div className="flex items-baseline gap-1.5">';
const newPriceLeft = '                          <div className="min-w-0 flex-1">\n                            <div className="flex flex-wrap items-baseline gap-1 sm:gap-1.5">';

code = code.replace(oldPriceLeft, newPriceLeft);

const oldButtonClass = 'className={`p-2 sm:px-4 sm:py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-sm ${';
const newButtonClass = 'className={`shrink-0 p-2 sm:px-4 sm:py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-sm ${';

code = code.replace(oldButtonClass, newButtonClass);

fs.writeFileSync('src/App.tsx', code);
