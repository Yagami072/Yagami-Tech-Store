const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const anchor = `      {/* Quote Drawer Component */}`;

const quickAddModal = `      {/* Quick Add Modal */}
      <AnimatePresence>
        {quickAddProduct && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickAddProduct(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: "100%", scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: "100%", scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm bg-white dark:bg-zinc-900 rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] sm:max-h-[80vh] border border-white/20 dark:border-zinc-700/50"
            >
              <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/80 dark:bg-zinc-900/80 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  {quickAddProduct.images && quickAddProduct.images.length > 0 && (
                    <img src={getOptimizedImageUrl(quickAddProduct.images[0], 100)} alt={quickAddProduct.title} className="w-12 h-12 rounded-xl object-cover shadow-sm" />
                  )}
                  <div>
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-white line-clamp-1">{quickAddProduct.title}</h3>
                    <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Selecciona una opción</p>
                  </div>
                </div>
                <button onClick={() => setQuickAddProduct(null)} className="p-2 bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-full text-zinc-500 transition-colors shadow-sm border border-zinc-200 dark:border-zinc-700">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="overflow-y-auto p-3 sm:p-4 flex flex-col gap-2.5 bg-zinc-50/30 dark:bg-[#0a0a0a]/30">
                {quickAddProduct.variantes?.map((variant) => {
                  const isVariantAdded = quoteItems.some(item => item.id === \`\${quickAddProduct.id}_\${variant.sku}\`);
                  return (
                    <button
                      key={variant.sku}
                      onClick={(e) => {
                        addToQuote(quickAddProduct, variant, e);
                        setTimeout(() => setQuickAddProduct(null), 350);
                      }}
                      className={\`w-full text-left px-4 py-3.5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between transition-all group \${isVariantAdded ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border-2 border-emerald-500/30' : 'bg-white dark:bg-zinc-800 border-2 border-transparent shadow-sm hover:border-indigo-500/30 hover:shadow-md'}\`}
                    >
                      <div className="flex items-center gap-3 overflow-hidden mb-1 sm:mb-0">
                        <div className={\`p-2 rounded-xl transition-colors \${isVariantAdded ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400' : 'bg-zinc-100 dark:bg-zinc-700/50 text-zinc-400 dark:text-zinc-500 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/40 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'}\`}>
                          {isVariantAdded ? <Check className="w-4 h-4" /> : <Tag className="w-4 h-4" />}
                        </div>
                        <span className={\`font-bold text-sm truncate transition-colors \${isVariantAdded ? 'text-emerald-700 dark:text-emerald-400' : 'text-zinc-700 dark:text-zinc-200 group-hover:text-indigo-700 dark:group-hover:text-indigo-300'}\`}>
                          {variant.tamaño}
                        </span>
                      </div>
                      <span className={\`font-black text-sm sm:text-base shrink-0 sm:ml-4 pl-11 sm:pl-0 \${isVariantAdded ? 'text-emerald-600 dark:text-emerald-500' : 'text-indigo-600 dark:text-indigo-400'}\`}>
                        \$\${Number(variant.precio_actual).toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

`;

code = code.replace(anchor, quickAddModal + anchor);
fs.writeFileSync('src/App.tsx', code);
