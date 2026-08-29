const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldQuoteBtn = `<motion.button
          id="mobile-quote-btn"
          onClick={() => setIsQuoteOpen(true)}
          animate={addedAnimationId ? { scale: [1, 1.1, 1], y: [0, -5, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 font-semibold text-xs sm:text-sm transition-colors border border-indigo-500 will-change-transform hw-accelerate"
        >
          <motion.div
            animate={addedAnimationId ? { rotate: [0, -15, 15, -10, 10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <FileText className="w-5 h-5" />
          </motion.div>
          <span>Ver Cotización</span>
          {quoteTotalCount > 0 && (
            <span className="bg-white text-indigo-600 font-bold px-2 py-0.5 rounded-full text-xs">
              {quoteTotalCount}
            </span>
          )}
          {quoteTotalAmount > 0 && (
            <span className="hidden sm:inline border-l border-indigo-400 pl-2 font-bold">
              $\${quoteTotalAmount.toFixed(2)}
            </span>
          )}
        </motion.button>`;

const newQuoteBtn = `<motion.button
          id="mobile-quote-btn"
          onClick={() => setIsQuoteOpen(true)}
          animate={addedAnimationId ? { scale: [1, 1.05, 1], y: [0, -4, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full shadow-lg hover:shadow-xl flex items-center gap-2.5 font-medium text-xs sm:text-sm transition-all will-change-transform hw-accelerate border border-black/5 dark:border-white/10 group active:scale-95"
        >
          <motion.div
            animate={addedAnimationId ? { rotate: [0, -15, 15, -10, 10, 0] } : {}}
            transition={{ duration: 0.5 }}
          >
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-y-0.5 transition-transform" />
          </motion.div>
          <span className="tracking-wide">Ver Cotización</span>
          {quoteTotalCount > 0 && (
            <span className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white font-medium px-2 py-0.5 rounded-full text-[10px] sm:text-xs shadow-sm border border-black/10 dark:border-white/10 ml-1">
              {quoteTotalCount}
            </span>
          )}
          {quoteTotalAmount > 0 && (
            <span className="hidden sm:inline border-l border-zinc-700 dark:border-zinc-200 pl-3 ml-1 font-medium tracking-wide">
              $\${quoteTotalAmount.toFixed(2)}
            </span>
          )}
        </motion.button>`;

code = code.replace(oldQuoteBtn, newQuoteBtn);

const oldWaBtn = `<a
          href="https://wa.me/?text=Hola%2C%20tengo%20una%20duda%20sobre%20sus%20productos"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-lg hover:shadow-xl transition-all group flex will-change-[transform,opacity] hw-accelerate items-center justify-center"
          title="Atención al cliente"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute left-14 top-1/2 -translate-y-1/2 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-zinc-100 dark:border-zinc-700">
            ¿Dudas? Escríbenos
          </span>
        </a>`;

const newWaBtn = `<a
          href="https://wa.me/?text=Hola%2C%20tengo%20una%20duda%20sobre%20sus%20productos"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white dark:bg-[#111111] text-zinc-600 dark:text-zinc-400 hover:text-emerald-500 dark:hover:text-emerald-400 border border-zinc-200 dark:border-zinc-800 p-3 sm:p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group flex will-change-[transform,opacity] hw-accelerate items-center justify-center hover:-translate-y-1 active:scale-95"
          title="Atención al cliente"
        >
          <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-300" />
          <span className="absolute left-[115%] top-1/2 -translate-y-1/2 bg-white dark:bg-[#111111] text-zinc-700 dark:text-zinc-300 text-[11px] sm:text-xs font-medium px-3 sm:px-4 py-2 rounded-xl shadow-lg whitespace-nowrap opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none border border-zinc-200 dark:border-zinc-800 tracking-wide">
            ¿Dudas? Escríbenos
          </span>
        </a>`;

code = code.replace(oldWaBtn, newWaBtn);

fs.writeFileSync('src/App.tsx', code);
