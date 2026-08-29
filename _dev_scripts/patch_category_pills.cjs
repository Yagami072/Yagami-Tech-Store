const fs = require('fs');

let code = fs.readFileSync('src/components/HomeCategoryGrid.tsx', 'utf-8');

// Replace the container
code = code.replace(
  '<div className="flex overflow-x-auto pb-4 pt-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 gap-3 sm:gap-4 snap-x snap-mandatory no-scrollbar">',
  '<div className="flex flex-wrap justify-center gap-2 sm:gap-3 pb-2 pt-2">'
);

// Replace the button mapping
const oldButtonRegex = /<motion\.button[\s\S]*?<\/motion\.button>/g;

const newButton = `<motion.button
              key={cat}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.03 }}
              onClick={() => onSelectCategory(cat)}
              className="group flex items-center gap-2 sm:gap-2.5 px-4 py-2 sm:px-5 sm:py-2.5 bg-white dark:bg-zinc-900/80 rounded-full border border-zinc-200 dark:border-zinc-800 transition-all duration-200 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-md hw-accelerate hover:-translate-y-0.5"
            >
              <div className={\`flex items-center justify-center transition-transform group-hover:scale-110 \${config.color}\`}>
                <Icon strokeWidth={2.5} className="w-4 h-4 sm:w-4 sm:h-4" />
              </div>
              
              <span className="text-[11px] sm:text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest transition-colors group-hover:text-zinc-900 dark:group-hover:text-white">
                {cat}
              </span>
            </motion.button>`;

code = code.replace(oldButtonRegex, newButton);

fs.writeFileSync('src/components/HomeCategoryGrid.tsx', code);
console.log("PATCHED HomeCategoryGrid.tsx to use pills");
