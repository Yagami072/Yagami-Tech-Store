const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const stateHook = `  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);`;
const newStateHook = `  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [activeVariantMenuId, setActiveVariantMenuId] = useState<string | null>(null);

  useEffect(() => {
    if (activeVariantMenuId) {
      const handleGlobalClick = () => setActiveVariantMenuId(null);
      window.addEventListener('click', handleGlobalClick);
      return () => window.removeEventListener('click', handleGlobalClick);
    }
  }, [activeVariantMenuId]);`;

code = code.replace(stateHook, newStateHook);

const oldButtonSection = `                          {/* Quick Add to Quote Button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (product.variantes && product.variantes.length > 1) {
                                openModal(product);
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
                          </button>`;

const newButtonSection = `                          {/* Quick Add to Quote Button & Variant Menu */}
                          <div className="relative">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (product.variantes && product.variantes.length > 1) {
                                  setActiveVariantMenuId(activeVariantMenuId === product.id ? null : product.id);
                                } else {
                                  addToQuote(product, product.variantes && product.variantes.length === 1 ? product.variantes[0] : undefined, e);
                                }
                              }}
                              className={\`shrink-0 p-2 sm:px-3 sm:py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-300 shadow-sm \${
                                isAdded && !(product.variantes && product.variantes.length > 1)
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

                            {/* Variant Menu Dropdown */}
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
                                  <div className="max-h-48 overflow-y-auto p-1.5 flex flex-col gap-1">
                                    {product.variantes.map((variant) => {
                                      const isVariantAdded = quoteItems.some(item => item.id === \`\${product.id}_\${variant.sku}\`);
                                      return (
                                        <button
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
                                        </button>
                                      );
                                    })}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>`;

code = code.replace(oldButtonSection, newButtonSection);
fs.writeFileSync('src/App.tsx', code);
