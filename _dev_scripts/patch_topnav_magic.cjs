const fs = require('fs');
let code = fs.readFileSync('src/components/TopNavigation.tsx', 'utf-8');

// Add Sparkles import
code = code.replace(
  'import { ShoppingBag, Search, X, Sun, Moon } from "lucide-react";',
  'import { ShoppingBag, Search, X, Sun, Moon, Sparkles } from "lucide-react";'
);

// Add props for semantic search
code = code.replace(
  'onToggleTheme: () => void;\n}',
  'onToggleTheme: () => void;\n  onOpenSemanticSearch?: () => void;\n}'
);

// Add the magical button next to the search input (in desktop view)
// Desktop search input container is around line 150
const targetDesktopSearch = `<div className="relative flex-grow" onFocus={() => setIsSearchFocused(true)} onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setIsSearchFocused(false);
                }
              }}>`;

const replacementDesktopSearch = `<div className="relative flex-grow flex items-center gap-2" onFocus={() => setIsSearchFocused(true)} onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                  setIsSearchFocused(false);
                }
              }}>
                {onOpenSemanticSearch && (
                  <button
                    onClick={onOpenSemanticSearch}
                    className="flex-shrink-0 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 p-3 sm:p-3.5 rounded-xl border border-indigo-100 dark:border-indigo-800/30 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors group relative overflow-hidden"
                    title="Búsqueda Inteligente"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/0 via-indigo-400/20 to-indigo-400/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2} />
                  </button>
                )}
                <div className="relative flex-grow">`;

code = code.replace(targetDesktopSearch, replacementDesktopSearch);

// Close the wrapper div
const targetDesktopClose = `                {/* Autocomplete Dropdown */}`;
const replacementDesktopClose = `                </div>\n                {/* Autocomplete Dropdown */}`;

code = code.replace(targetDesktopClose, replacementDesktopClose);

// Mobile search button target:
const mobileSearchBtnTarget = `<button
              onClick={() => setIsMobileSearchOpen(true)}
              className="p-2 -mr-2 text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors"
            >
              <Search className="w-5 h-5" strokeWidth={1.5} />
            </button>`;

const mobileSearchBtnReplacement = `<button
              onClick={() => setIsMobileSearchOpen(true)}
              className="p-2 text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors"
            >
              <Search className="w-5 h-5" strokeWidth={1.5} />
            </button>
            {onOpenSemanticSearch && (
              <button
                onClick={onOpenSemanticSearch}
                className="p-2 -mr-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-full transition-colors relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/0 via-indigo-400/20 to-indigo-400/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                <Sparkles className="w-5 h-5" strokeWidth={1.5} />
              </button>
            )}`;
            
code = code.replace(mobileSearchBtnTarget, mobileSearchBtnReplacement);

fs.writeFileSync('src/components/TopNavigation.tsx', code);
console.log("PATCHED TopNavigation for Semantic Search button");
