const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Add state for selectedVariantIndex
code = code.replace(
  'const [currentImageIndex, setCurrentImageIndex] = useState(0);',
  'const [currentImageIndex, setCurrentImageIndex] = useState(0);\n  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);'
);

// 2. Reset selectedVariantIndex in openModal
code = code.replace(
  'setSelectedProduct(product);\n    setCurrentImageIndex(0);',
  'setSelectedProduct(product);\n    setCurrentImageIndex(0);\n    setSelectedVariantIndex(0);'
);

// 3. Update Title & Price display
code = code.replace(
  `<div className="flex items-center flex-wrap gap-3 mt-3">
                      <div className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                        \${Number(selectedProduct.price || 0).toFixed(2)}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-700 px-3 py-1.5 rounded-lg">
                        <Tag className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                        SKU: {selectedProduct.sku || "N/A"}
                      </div>
                    </div>`,
  `{(() => {
                      const hasVariants = selectedProduct.variantes && selectedProduct.variantes.length > 0;
                      const activeVariant = hasVariants ? (selectedProduct.variantes[selectedVariantIndex] || selectedProduct.variantes[0]) : null;
                      const displayPrice = activeVariant ? activeVariant.precio_actual : selectedProduct.price;
                      const displaySku = activeVariant ? activeVariant.sku : selectedProduct.sku;
                      return (
                        <div className="flex items-center flex-wrap gap-3 mt-3">
                          <div className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                            \$\${Number(displayPrice || 0).toFixed(2)}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-700 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-600 shadow-sm">
                            <Tag className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                            SKU: {displaySku || "N/A"}
                          </div>
                        </div>
                      );
                    })()}`
);

// 4. Update Variants List to High-End Swatches
const oldVariantsBlock = `{selectedProduct.variantes && selectedProduct.variantes.length > 0 && (
                    <div className="border-t border-zinc-100 dark:border-zinc-700 pt-4">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-3 flex items-center justify-between">
                        <span>Variantes Disponibles</span>
                        <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400">
                          {selectedProduct.variantes.length} opciones
                        </span>
                      </h4>
                      <div className="grid gap-2 max-h-48 overflow-y-auto pr-1">
                        {selectedProduct.variantes.map((v, i) => {
                          const variantItemId = \`\${selectedProduct.id}_\${v.sku}\`;
                          const isVariantAdded = addedAnimationId === variantItemId;
                          return (
                            <div
                              key={i}
                              className="bg-zinc-50 dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-700 rounded-xl p-3 flex justify-between items-center text-xs sm:text-sm gap-2"
                            >
                              <div className="flex-grow min-w-0 pr-2">
                                <div className="font-semibold text-zinc-800 dark:text-zinc-200 truncate" title={v.tamaño}>
                                  {v.tamaño}
                                </div>
                                <div className="text-[10px] text-zinc-500 dark:text-zinc-400">
                                  SKU: {v.sku}
                                </div>
                              </div>
                              <div className="flex items-center gap-3 shrink-0">
                                <div className="font-bold text-zinc-900 dark:text-white">
                                  \$\${Number(v.precio_actual || 0).toFixed(2)}
                                </div>
                                <div className="flex items-center gap-1">
                                  <button
                                    onClick={(e) => shareProductWhatsApp(selectedProduct, v, e)}
                                    className="p-1 bg-emerald-100 dark:bg-emerald-900/30 hover:bg-emerald-200 dark:hover:bg-emerald-800/50 text-emerald-700 dark:text-emerald-400 rounded-md transition-colors"
                                    title="Compartir esta variante por WhatsApp"
                                  >
                                    <Share2 className="w-3 h-3" />
                                  </button>
                                  <button
                                    onClick={(e) => addToQuote(selectedProduct, v, e)}
                                    className={\`px-2 py-0.5 rounded-md text-[11px] font-semibold flex items-center gap-0.5 transition-colors \${
                                      isVariantAdded
                                        ? "bg-emerald-600 text-white"
                                        : "bg-indigo-600 hover:bg-indigo-700 text-white"
                                    }\`}
                                  >
                                    {isVariantAdded ? (
                                      <Check className="w-3 h-3" />
                                    ) : (
                                      <Plus className="w-3 h-3" />
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}`;

const newVariantsBlock = `{selectedProduct.variantes && selectedProduct.variantes.length > 0 && (
                    <div className="border-t border-zinc-100 dark:border-zinc-700 pt-4">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-3">
                        Selecciona un Tamaño
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.variantes.map((v, i) => {
                          const isSelected = selectedVariantIndex === i;
                          return (
                            <button
                              key={i}
                              onClick={() => setSelectedVariantIndex(i)}
                              className={\`px-4 py-2 rounded-xl border transition-all text-sm font-medium \${
                                isSelected
                                  ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 shadow-sm scale-[1.02]"
                                  : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-600/50 hover:bg-zinc-50 dark:hover:bg-zinc-700 scale-100"
                              }\`}
                            >
                              {v.tamaño}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}`;

code = code.replace(oldVariantsBlock, newVariantsBlock);

// 5. Update bottom Actions
code = code.replace(
  'onClick={(e) => shareProductWhatsApp(selectedProduct, undefined, e)}',
  'onClick={(e) => shareProductWhatsApp(selectedProduct, selectedProduct.variantes && selectedProduct.variantes.length > 0 ? selectedProduct.variantes[selectedVariantIndex] : undefined, e)}'
);

code = code.replace(
  'onClick={(e) => addToQuote(selectedProduct, undefined, e)}',
  'onClick={(e) => addToQuote(selectedProduct, selectedProduct.variantes && selectedProduct.variantes.length > 0 ? selectedProduct.variantes[selectedVariantIndex] : undefined, e)}'
);

fs.writeFileSync('src/App.tsx', code);
