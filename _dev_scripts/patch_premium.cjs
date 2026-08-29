const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace TiltCard wrapper
code = code.replace(
  'className="relative rounded-2xl sm:rounded-3xl overflow-visible shadow-sm hover:shadow-2xl transition-all duration-500 border hw-accelerate border-white/40 dark:border-white/10 flex flex-col cursor-pointer group bg-white md:bg-white/70 dark:bg-zinc-900 md:bg-[#0a0a0a]/50 md:backdrop-blur-xl"',
  'className="relative rounded-2xl sm:rounded-3xl overflow-visible shadow-sm hover:shadow-2xl transition-all duration-500 border hw-accelerate border-black/5 dark:border-white/5 flex flex-col cursor-pointer group bg-white dark:bg-[#0a0a0a]"'
);

// Aspect ratio and container
code = code.replace(
  'className="aspect-[4/3] bg-zinc-100/50 dark:bg-zinc-800/50 relative overflow-hidden rounded-t-2xl sm:rounded-t-3xl"',
  'className="aspect-[4/5] bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden rounded-t-2xl sm:rounded-t-3xl"'
);

// Remove Whatsapp button inside the card image (we can put it somewhere else or just drop it for cleanliness if they want luxury)
code = code.replace(
  `                      {/* Direct WhatsApp Action Badge on Image */}
                      <button
                        onClick={(e) => shareProductWhatsApp(product, undefined, e)}
                        className="absolute top-3 right-3 p-2 bg-white/20 hover:bg-emerald-500 md:backdrop-blur-md border border-white/40 text-white hover:text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95"
                        title="Compartir por WhatsApp"
                      >
                        <Share2 className="w-4 h-4 drop-shadow-md" />
                      </button>`,
  `                      {/* Premium WhatsApp Button */}
                      <button
                        onClick={(e) => shareProductWhatsApp(product, undefined, e)}
                        className="absolute top-3 right-3 p-2 bg-white/70 dark:bg-black/50 backdrop-blur-md border border-white/20 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-black rounded-full shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 opacity-0 group-hover:opacity-100"
                        title="Compartir por WhatsApp"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>`
);

// Remove the gradient overlay at the bottom of the image
code = code.replace(
  '<div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/90 dark:from-[#0a0a0a]/90 to-transparent pointer-events-none"></div>',
  ''
);

// Update info container bg
code = code.replace(
  'className="p-4 sm:p-5 flex flex-col flex-grow relative z-10 bg-gradient-to-b from-white/90 to-white/70 dark:from-[#0a0a0a]/90 dark:to-[#0a0a0a]/70 rounded-b-2xl sm:rounded-b-3xl"',
  'className="p-4 sm:p-5 flex flex-col flex-grow relative z-10 bg-white dark:bg-[#0a0a0a] rounded-b-2xl sm:rounded-b-3xl"'
);

// Update category text
code = code.replace(
  'className="text-[10px] sm:text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-1 truncate"',
  'className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.15em] mb-1.5 truncate"'
);

// Update title text
code = code.replace(
  'className="text-sm sm:text-lg font-bold text-zinc-900 dark:text-white mb-2 leading-snug line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"',
  'className="text-base sm:text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-1 leading-snug line-clamp-2 transition-colors"'
);

// Replace SKU pill with clean text
const oldSKU = `                        <div className="flex items-center gap-2 text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-300 bg-black/5 dark:bg-white/5 md:backdrop-blur-sm px-2.5 py-1.5 rounded-lg w-fit max-w-full truncate border border-black/5 dark:border-white/5">
                          <Tag className="w-3 h-3 text-zinc-400 dark:text-zinc-500 shrink-0" />
                          <span className="truncate tracking-wide font-medium">SKU: <strong className="text-zinc-800 dark:text-zinc-200">{product.sku || "N/A"}</strong></span>
                        </div>
                        <div className="flex flex-wrap items-end justify-between pt-3 border-t border-black/5 dark:border-white/10 gap-2">`;

const newSKU = `                        <div className="text-[11px] text-zinc-400 dark:text-zinc-500 mb-4">
                          SKU: {product.sku || "N/A"}
                        </div>
                        <div className="flex flex-wrap items-end justify-between mt-auto pt-2 gap-2">`;

code = code.replace(oldSKU, newSKU);

// Update Price section 
const oldPrice = `                            {product.variantes && product.variantes.length > 1 && (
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
                            )}`;

const newPrice = `                            {product.variantes && product.variantes.length > 1 && (
                                <div className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-0.5">
                                  Desde
                                </div>
                            )}
                            <div className="text-lg sm:text-xl font-medium text-zinc-900 dark:text-white tracking-tight leading-none">
                              \${Number(product.variantes && product.variantes.length === 1 ? product.variantes[0].precio_actual : (product.price || 0)).toFixed(2)}
                            </div>
                            {product.variantes && product.variantes.length > 1 && (
                              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                                {product.variantes.length} opciones
                              </div>
                            )}`;
code = code.replace(oldPrice, newPrice);

// Replace button styles
const oldButton = `                              className={\`shrink-0 p-2 sm:px-3 sm:py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all duration-300 shadow-sm \${
                                isAdded && !(product.variantes && product.variantes.length > 1)
                                  ? "bg-emerald-600 text-white"
                                  : "bg-white/50 dark:bg-zinc-800/50 md:backdrop-blur-md border-indigo-200 dark:border-indigo-500/30 hover:bg-indigo-600 hover:border-indigo-500 text-indigo-700 dark:text-indigo-400 hover:text-white dark:hover:text-white hover:shadow-indigo-500/20 border"
                              }\`}`;

const newButton = `                              className={\`shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm \${
                                isAdded && !(product.variantes && product.variantes.length > 1)
                                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                                  : "bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900"
                              }\`}`;

code = code.replace(oldButton, newButton);

const oldBtnContent = `                              {isAdded && !(product.variantes && product.variantes.length > 1) ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span className="hidden xl:inline">Añadido</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span className="hidden xl:inline">{product.variantes && product.variantes.length > 1 ? "Opciones" : "Cotizar"}</span>
                                </>
                              )}`;

const newBtnContent = `                              {isAdded && !(product.variantes && product.variantes.length > 1) ? (
                                <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                              ) : (
                                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                              )}`;

code = code.replace(oldBtnContent, newBtnContent);

fs.writeFileSync('src/App.tsx', code);
