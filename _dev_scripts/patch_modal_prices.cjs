const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const oldTitleBlock = `                      const displayPrice = activeVariant ? activeVariant.precio_actual : selectedProduct.price;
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
                      );`;

const newTitleBlock = `                      const displayPrice = activeVariant ? activeVariant.precio_actual : selectedProduct.price;
                      const originalPrice = activeVariant ? activeVariant.precio_original : null;
                      const displaySku = activeVariant ? activeVariant.sku : selectedProduct.sku;
                      
                      const currentP = Number(displayPrice || 0);
                      const originalP = Number(originalPrice || 0);
                      const hasDiscount = originalP > currentP;

                      return (
                        <div className="flex items-center flex-wrap gap-3 mt-3">
                          <div className="flex items-baseline gap-2">
                            <div className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                              \$\${currentP.toFixed(2)}
                            </div>
                            {hasDiscount && (
                              <div className="text-sm sm:text-base font-medium text-zinc-400 dark:text-zinc-500 line-through">
                                \$\${originalP.toFixed(2)}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-700 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-600 shadow-sm">
                            <Tag className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                            SKU: {displaySku || "N/A"}
                          </div>
                        </div>
                      );`;

code = code.replace(oldTitleBlock, newTitleBlock);
fs.writeFileSync('src/App.tsx', code);
