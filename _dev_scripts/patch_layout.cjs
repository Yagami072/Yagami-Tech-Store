const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldSection = `<div className="flex flex-wrap items-center justify-between pt-3 border-t border-black/5 dark:border-white/10 gap-2">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-baseline gap-1 sm:gap-1.5">
                              {product.variantes && product.variantes.length > 0 && (
                                <span className="text-xs sm:text-sm font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                                  Desde
                                </span>
                              )}
                              <div className="text-lg sm:text-2xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight">
                                \${Number(product.price || 0).toFixed(2)}
                              </div>
                            </div>
                            {product.variantes && product.variantes.length > 1 && (
                              <div className="text-[10px] text-zinc-400 dark:text-zinc-500">
                                {product.variantes.length} opciones
                              </div>
                            )}
                          </div>
                          {/* Quick Add to Quote Button */}
                          <button
                            onClick={(e) => addToQuote(product, undefined, e)}
                            className={\`shrink-0 p-2 sm:px-4 sm:py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-sm \${
                              isAdded
                                ? "bg-emerald-600 text-white"
                                : "bg-white/50 dark:bg-zinc-800/50 md:backdrop-blur-md border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-600 hover:border-indigo-500 text-indigo-700 dark:text-indigo-400 hover:text-white dark:hover:text-white hover:shadow-indigo-500/20 border"
                            }\`}
                            title="Agregar a la Cotización"
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span className="hidden lg:inline">Añadido</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span className="hidden lg:inline">Cotizar</span>
                              </>
                            )}
                          </button>
                        </div>`;

const newSection = `<div className="flex flex-wrap items-end justify-between pt-3 border-t border-black/5 dark:border-white/10 gap-2">
                          <div className="min-w-0">
                            {product.variantes && product.variantes.length > 0 && (
                                <div className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-0.5">
                                  Desde
                                </div>
                            )}
                            <div className="text-lg sm:text-xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight leading-none">
                              \${Number(product.price || 0).toFixed(2)}
                            </div>
                            {product.variantes && product.variantes.length > 1 && (
                              <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1">
                                {product.variantes.length} opciones
                              </div>
                            )}
                          </div>
                          {/* Quick Add to Quote Button */}
                          <button
                            onClick={(e) => addToQuote(product, undefined, e)}
                            className={\`shrink-0 p-2 sm:px-3 sm:py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-300 shadow-sm \${
                              isAdded
                                ? "bg-emerald-600 text-white"
                                : "bg-white/50 dark:bg-zinc-800/50 md:backdrop-blur-md border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-600 hover:border-indigo-500 text-indigo-700 dark:text-indigo-400 hover:text-white dark:hover:text-white hover:shadow-indigo-500/20 border"
                            }\`}
                            title="Agregar a la Cotización"
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">Añadido</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">Cotizar</span>
                              </>
                            )}
                          </button>
                        </div>`;

code = code.replace(oldSection, newSection);
fs.writeFileSync('src/App.tsx', code);
