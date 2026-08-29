const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldSection = `<div className="flex flex-wrap items-end justify-between pt-3 border-t border-black/5 dark:border-white/10 gap-2">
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
                            onClick={(e) => {
                              e.stopPropagation();
                              if (product.variantes && product.variantes.length > 0) {
                                openProductModal(product);
                              } else {
                                addToQuote(product, undefined, e);
                              }
                            }}
                            className={\`shrink-0 p-2 sm:px-3 sm:py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-300 shadow-sm \${
                              isAdded
                                ? "bg-emerald-600 text-white"
                                : "bg-white/50 dark:bg-zinc-800/50 md:backdrop-blur-md border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-600 hover:border-indigo-500 text-indigo-700 dark:text-indigo-400 hover:text-white dark:hover:text-white hover:shadow-indigo-500/20 border"
                            }\`}
                            title={product.variantes && product.variantes.length > 0 ? "Elegir opciones" : "Agregar a la Cotización"}
                          >
                            {isAdded && !(product.variantes && product.variantes.length > 0) ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">Añadido</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">{product.variantes && product.variantes.length > 0 ? "Opciones" : "Cotizar"}</span>
                              </>
                            )}
                          </button>
                        </div>`;

const newSection = `<div className="flex flex-wrap items-end justify-between pt-3 border-t border-black/5 dark:border-white/10 gap-2">
                          <div className="min-w-0">
                            {product.variantes && product.variantes.length > 1 && (
                                <div className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-0.5">
                                  Desde
                                </div>
                            )}
                            <div className="text-lg sm:text-xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight leading-none">
                              \${Number(product.variantes && product.variantes.length === 1 ? product.variantes[0].precio_actual : (product.price || 0)).toFixed(2)}
                            </div>
                            {product.variantes && product.variantes.length > 1 && (
                              <div className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-1">
                                {product.variantes.length} opciones
                              </div>
                            )}
                          </div>
                          {/* Quick Add to Quote Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (product.variantes && product.variantes.length > 1) {
                                openProductModal(product);
                              } else {
                                addToQuote(product, product.variantes && product.variantes.length === 1 ? product.variantes[0] : undefined, e);
                              }
                            }}
                            className={\`shrink-0 p-2 sm:px-3 sm:py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-300 shadow-sm \${
                              isAdded
                                ? "bg-emerald-600 text-white"
                                : "bg-white/50 dark:bg-zinc-800/50 md:backdrop-blur-md border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-600 hover:border-indigo-500 text-indigo-700 dark:text-indigo-400 hover:text-white dark:hover:text-white hover:shadow-indigo-500/20 border"
                            }\`}
                            title={product.variantes && product.variantes.length > 1 ? "Elegir opciones" : "Agregar a la Cotización"}
                          >
                            {isAdded && !(product.variantes && product.variantes.length > 1) ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">Añadido</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span className="hidden xl:inline">{product.variantes && product.variantes.length > 1 ? "Opciones" : "Cotizar"}</span>
                              </>
                            )}
                          </button>
                        </div>`;

code = code.replace(oldSection, newSection);
fs.writeFileSync('src/App.tsx', code);
