const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldActions = `<button
                      onClick={(e) => shareProductWhatsApp(selectedProduct, selectedProduct.variantes && selectedProduct.variantes.length > 0 ? selectedProduct.variantes[selectedVariantIndex] : undefined, e)}
                      className="flex justify-center items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </button>
                    <button
                      onClick={(e) => addToQuote(selectedProduct, selectedProduct.variantes && selectedProduct.variantes.length > 0 ? selectedProduct.variantes[selectedVariantIndex] : undefined, e)}
                      className="flex justify-center items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                    >
                      <Plus className="w-4 h-4" />
                      <span>+ Cotización</span>
                    </button>`;

const newActions = `{(() => {
                      const currentVariant = selectedProduct.variantes && selectedProduct.variantes.length > 0 ? selectedProduct.variantes[selectedVariantIndex] : undefined;
                      const variantItemId = currentVariant ? \`\${selectedProduct.id}_\${currentVariant.sku}\` : selectedProduct.id;
                      const isAdded = quoteItems.some(i => i.id === variantItemId);
                      
                      return (
                        <>
                          <button
                            onClick={(e) => shareProductWhatsApp(selectedProduct, currentVariant, e)}
                            className="flex justify-center items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                          >
                            <Share2 className="w-4 h-4" />
                            <span>WhatsApp</span>
                          </button>
                          <button
                            onClick={(e) => addToQuote(selectedProduct, currentVariant, e)}
                            className={\`flex justify-center items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-xs \${isAdded ? "bg-emerald-600 hover:bg-emerald-700 text-white" : "bg-indigo-600 hover:bg-indigo-700 text-white"}\`}
                          >
                            {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                            <span>{isAdded ? "Añadido" : "+ Cotización"}</span>
                          </button>
                        </>
                      );
                    })()}`;

code = code.replace(oldActions, newActions);
fs.writeFileSync('src/App.tsx', code);
