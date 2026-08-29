import React, { useState } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { LayoutGrid, Bed, Cloud, Layers, Bath, Baby, Sparkles, ShoppingBag, Heart, ChevronDown, ChevronUp } from "lucide-react";

interface HomeCategoryGridProps {
  categories: string[];
  onSelectCategory: (category: string) => void;
}

const getCategoryConfig = (cat: string) => {
  const lower = cat.toLowerCase();
  if (lower.includes('sábana') || lower.includes('sabana')) return { icon: Bed, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-500/10', border: 'group-hover:border-blue-200 dark:group-hover:border-blue-800' };
  if (lower.includes('edredon') || lower.includes('edredón')) return { icon: Layers, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-500/10', border: 'group-hover:border-indigo-200 dark:group-hover:border-indigo-800' };
  if (lower.includes('cobertor') || lower.includes('frazada')) return { icon: Cloud, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-500/10', border: 'group-hover:border-purple-200 dark:group-hover:border-purple-800' };
  if (lower.includes('almohada')) return { icon: Cloud, color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-50 dark:bg-sky-500/10', border: 'group-hover:border-sky-200 dark:group-hover:border-sky-800' };
  if (lower.includes('cojin') || lower.includes('cojín')) return { icon: Heart, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-500/10', border: 'group-hover:border-rose-200 dark:group-hover:border-rose-800' };
  if (lower.includes('baño') || lower.includes('toalla')) return { icon: Bath, color: 'text-cyan-600 dark:text-cyan-400', bg: 'bg-cyan-50 dark:bg-cyan-500/10', border: 'group-hover:border-cyan-200 dark:group-hover:border-cyan-800' };
  if (lower.includes('bebe') || lower.includes('bebé') || lower.includes('infantil')) return { icon: Baby, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-500/10', border: 'group-hover:border-amber-200 dark:group-hover:border-amber-800' };
  if (lower.includes('decoraci')) return { icon: Sparkles, color: 'text-fuchsia-600 dark:text-fuchsia-400', bg: 'bg-fuchsia-50 dark:bg-fuchsia-500/10', border: 'group-hover:border-fuchsia-200 dark:group-hover:border-fuchsia-800' };
  return { icon: ShoppingBag, color: 'text-zinc-600 dark:text-zinc-400', bg: 'bg-zinc-100 dark:bg-zinc-800', border: 'group-hover:border-zinc-300 dark:group-hover:border-zinc-700' };
};

export const HomeCategoryGrid = React.memo(function HomeCategoryGrid({ categories, onSelectCategory }: HomeCategoryGridProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const validCategories = categories.filter(c => c !== "TODOS");
  if (validCategories.length === 0) return null;

  const INITIAL_COUNT = 6;
  const displayedCategories = isExpanded ? validCategories : validCategories.slice(0, INITIAL_COUNT);
  const hasMore = validCategories.length > INITIAL_COUNT;

  return (
    <div className="mb-12 mt-6">
      <div className="flex items-center justify-between mb-6 px-1">
        <div className="flex items-center gap-3">
          <LayoutGrid className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-xl sm:text-2xl font-serif text-zinc-900 dark:text-white">
            Explorar colecciones
          </h2>
        </div>
      </div>
      
      <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
        <AnimatePresence initial={false}>
          {displayedCategories.map((cat) => {
            const config = getCategoryConfig(cat);
            const Icon = config.icon;
            
            return (
              <motion.button
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`group flex items-center gap-3 p-3 sm:p-4 bg-white dark:bg-[#111111] rounded-2xl border border-zinc-100 dark:border-zinc-800/80 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${config.border}`}
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110 ${config.bg} ${config.color}`}>
                  <Icon strokeWidth={2} className="w-5 h-5 sm:w-5 sm:h-5" />
                </div>
                
                <span className="text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 text-left leading-tight line-clamp-2 transition-colors group-hover:text-zinc-900 dark:group-hover:text-white">
                  {cat}
                </span>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {hasMore && (
        <motion.div layout className="mt-6 flex justify-center">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800/50 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-sm font-medium transition-colors"
          >
            {isExpanded ? (
              <>Mostrar menos <ChevronUp className="w-4 h-4" /></>
            ) : (
              <>Ver todas las categorías ({validCategories.length}) <ChevronDown className="w-4 h-4" /></>
            )}
          </button>
        </motion.div>
      )}
    </div>
  );
});
