const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldBtn = `<button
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
                          </button>`;

const newBtn = `<button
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
                          </button>`;

code = code.replace(oldBtn, newBtn);
fs.writeFileSync('src/App.tsx', code);
