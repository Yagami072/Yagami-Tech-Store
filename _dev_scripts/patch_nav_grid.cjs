const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf-8');

const oldStr = `<motion.div 
          initial={false}
          animate={{ 
            height: isNavCollapsed ? 0 : 'auto', 
            opacity: isNavCollapsed ? 0 : 1 
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden transform-gpu will-change-[height,opacity]" style={{ transform: "translateZ(0)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-2 flex justify-between items-center gap-4">`;

const newStr = `<div 
          className={\`grid transition-all duration-300 ease-in-out transform-gpu will-change-[grid-template-rows,opacity] \${isNavCollapsed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'}\`}
        >
          <div className="overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-4 pb-2 flex justify-between items-center gap-4">`;

// Also need to close the inner div
const oldEndStr = `            </div>
          </div>
        </motion.div>`;

const newEndStr = `            </div>
            </div>
          </div>
        </div>`;

if (content.includes(oldStr)) {
  content = content.replace(oldStr, newStr);
  content = content.replace(oldEndStr, newEndStr);
  fs.writeFileSync('src/App.tsx', content);
  console.log("GRID PATCHED");
} else {
  console.log("NOT FOUND, looking for fallback");
}
