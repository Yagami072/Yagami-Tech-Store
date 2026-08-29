const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldDropdown = `                            {/* Variant Menu Dropdown */}
                            <AnimatePresence>
                              {activeVariantMenuId === product.id && product.variantes && product.variantes.length > 1 && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                  transition={{ duration: 0.2 }}
                                  onClick={(e) => e.stopPropagation()}
                                  className="absolute bottom-[calc(100%+8px)] right-0 w-56 bg-white dark:bg-zinc-800 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden z-30"
                                >
                                  <div className="p-2 border-b border-zinc-100 dark:border-zinc-700 flex justify-between items-center bg-zinc-50 dark:bg-zinc-900/50">
                                    <span className="text-xs font-bold text-zinc-600 dark:text-zinc-300 ml-1">Selecciona el tamaño</span>
                                    <button onClick={() => setActiveVariantMenuId(null)} className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg text-zinc-500 transition-colors">
                                      <X className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                  <div className="max-h-48 overflow-y-auto p-1.5 flex flex-col gap-1">`;

const newDropdown = `                            {/* Variant Menu Dropdown */}
                            <AnimatePresence>
                              {activeVariantMenuId === product.id && product.variantes && product.variantes.length > 1 && (
                                <>
                                  <motion.div 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="fixed inset-0 bg-black/20 dark:bg-black/40 z-[90] sm:hidden"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setActiveVariantMenuId(null);
                                    }}
                                  />
                                  <motion.div
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                                    transition={{ duration: 0.2 }}
                                    onClick={(e) => e.stopPropagation()}
                                    className="fixed bottom-4 left-4 right-4 sm:absolute sm:bottom-[calc(100%+8px)] sm:left-auto sm:right-0 sm:w-64 bg-white dark:bg-zinc-800 rounded-2xl sm:rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-700 overflow-hidden z-[100]"
                                  >
                                    <div className="p-3 sm:p-2 border-b border-zinc-100 dark:border-zinc-700 flex justify-between items-center bg-zinc-50 dark:bg-zinc-900/50">
                                      <span className="text-sm sm:text-xs font-bold text-zinc-600 dark:text-zinc-300 ml-1">Selecciona el tamaño</span>
                                      <button onClick={() => setActiveVariantMenuId(null)} className="p-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-lg text-zinc-500 transition-colors">
                                        <X className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                                      </button>
                                    </div>
                                    <div className="max-h-[60vh] sm:max-h-48 overflow-y-auto p-2 sm:p-1.5 flex flex-col gap-1.5 sm:gap-1">`;

code = code.replace(oldDropdown, newDropdown);

// We need to also adjust the button paddings inside the variant map
const oldVariantBtn = `                                        <button
                                          key={variant.sku}
                                          onClick={(e) => {
                                            addToQuote(product, variant, e);
                                            setActiveVariantMenuId(null);
                                          }}
                                          className={\`w-full text-left px-3 py-2.5 text-xs rounded-lg flex justify-between items-center transition-all group \${isVariantAdded ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' : 'hover:bg-indigo-50 dark:hover:bg-indigo-900/30'}\`}
                                        >
                                          <div className="flex items-center gap-2 overflow-hidden mr-2">
                                            {isVariantAdded ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Tag className="w-3.5 h-3.5 shrink-0 opacity-40 group-hover:text-indigo-500" />}
                                            <span className={\`font-medium truncate \${isVariantAdded ? 'text-emerald-700 dark:text-emerald-400' : 'text-zinc-700 dark:text-zinc-300 group-hover:text-indigo-700 dark:group-hover:text-indigo-300'}\`}>
                                              {variant.tamaño}
                                            </span>
                                          </div>
                                          <span className={\`font-bold shrink-0 \${isVariantAdded ? 'text-emerald-600 dark:text-emerald-500' : 'text-indigo-600 dark:text-indigo-400'}\`}>
                                            \${Number(variant.precio_actual).toFixed(2)}
                                          </span>
                                        </button>`;
const newVariantBtn = `                                        <button
                                          key={variant.sku}
                                          onClick={(e) => {
                                            addToQuote(product, variant, e);
                                            setActiveVariantMenuId(null);
                                          }}
                                          className={\`w-full text-left px-3 py-3 sm:py-2.5 text-sm sm:text-xs rounded-xl sm:rounded-lg flex justify-between items-center transition-all group \${isVariantAdded ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' : 'bg-zinc-50/50 sm:bg-transparent hover:bg-indigo-50 dark:hover:bg-indigo-900/30'}\`}
                                        >
                                          <div className="flex items-center gap-2 sm:gap-2 overflow-hidden mr-2">
                                            {isVariantAdded ? <Check className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" /> : <Tag className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 opacity-40 group-hover:text-indigo-500" />}
                                            <span className={\`font-medium truncate \${isVariantAdded ? 'text-emerald-700 dark:text-emerald-400' : 'text-zinc-700 dark:text-zinc-300 group-hover:text-indigo-700 dark:group-hover:text-indigo-300'}\`}>
                                              {variant.tamaño}
                                            </span>
                                          </div>
                                          <span className={\`font-bold shrink-0 \${isVariantAdded ? 'text-emerald-600 dark:text-emerald-500' : 'text-indigo-600 dark:text-indigo-400'}\`}>
                                            \${Number(variant.precio_actual).toFixed(2)}
                                          </span>
                                        </button>`;

code = code.replace(oldVariantBtn, newVariantBtn);
fs.writeFileSync('src/App.tsx', code);
