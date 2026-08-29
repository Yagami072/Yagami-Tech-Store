const fs = require('fs');

let fileContent = fs.readFileSync('src/App.tsx', 'utf8');

const target1 = `        <button
          onClick={() => setIsQuoteOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 font-semibold text-xs sm:text-sm transition-all hover:scale-105 active:scale-95 border border-indigo-500"
        >
          <FileText className="w-5 h-5" />
          <span>Ver Cotización</span>`;

const replace1 = `        <motion.button
          onClick={() => setIsQuoteOpen(true)}
          animate={addedAnimationId ? { scale: [1, 1.05, 1], y: [0, -5, 0] } : {}}
          transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 15 }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 font-semibold text-xs sm:text-sm transition-colors border border-indigo-500"
        >
          <motion.div
            animate={addedAnimationId ? { rotate: [0, -15, 15, -10, 10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <FileText className="w-5 h-5" />
          </motion.div>
          <span>Ver Cotización</span>`;

const target2 = `        </button>
      </motion.div>`;
const replace2 = `        </motion.button>
      </motion.div>`;

fileContent = fileContent.replace(target1, replace1);
fileContent = fileContent.replace(target2, replace2);

fs.writeFileSync('src/App.tsx', fileContent);
