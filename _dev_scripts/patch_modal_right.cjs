const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const startMarker = '{/* Right Column: Product Details */}';
const endMarker = '</div>\n          </div>\n        </div>\n      )}';

const startIndex = code.indexOf(startMarker);
const endIndex = code.indexOf(endMarker, startIndex);

if (startIndex !== -1 && endIndex !== -1) {
  const replacement = `{/* Right Column: Product Details */}
              <div className="w-full md:w-1/2 flex flex-col bg-white dark:bg-zinc-900 md:overflow-y-auto relative">
                
                {/* Bento Grid Content */}
                <div className="p-4 sm:p-5 md:p-6 flex-grow flex flex-col gap-4 pb-32">
                  
                  {/* Card: Title & Price */}
                  <div className="bg-zinc-50 dark:bg-zinc-800/60 rounded-[24px] p-5 border border-zinc-100 dark:border-zinc-700/50 flex flex-col gap-4 shadow-sm">
                    <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white leading-tight">
                      {selectedProduct.title}
                    </h2>
                    
                    {(() => {
                      const hasVariants = selectedProduct.variantes && selectedProduct.variantes.length > 0;
                      const activeVariant = hasVariants ? (selectedProduct.variantes[selectedVariantIndex] || selectedProduct.variantes[0]) : null;
                      const displayPrice = activeVariant ? activeVariant.precio_actual : selectedProduct.price;
                      const originalPrice = activeVariant ? activeVariant.precio_original : null;
                      const displaySku = activeVariant ? activeVariant.sku : selectedProduct.sku;
                      
                      const currentP = Number(displayPrice || 0);
                      const originalP = Number(originalPrice || 0);
                      const hasDiscount = originalP > currentP;

                      return (
                        <div className="flex items-center flex-wrap gap-4">
                          <div className="flex items-baseline gap-2">
                            <div className="text-3xl sm:text-4xl font-black text-indigo-600 dark:text-indigo-400 tracking-tight">
                              \$\${currentP.toFixed(2)}
                            </div>
                            {hasDiscount && (
                              <div className="text-sm sm:text-base font-medium text-zinc-400 dark:text-zinc-500 line-through">
                                \$\${originalP.toFixed(2)}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 bg-white dark:bg-zinc-700/50 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-600 shadow-sm">
                            <Tag className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                            SKU: {displaySku || "N/A"}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Etiquetas */}
                    {selectedProduct.etiquetas && selectedProduct.etiquetas.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-200 dark:border-zinc-700/50">
                        {selectedProduct.etiquetas.map((tag, i) => (
                          <span
                            key={i}
                            className="inline-block bg-white dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-[11px] px-3 py-1 rounded-full font-medium border border-zinc-200 dark:border-zinc-700 shadow-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card: Variantes Premium */}
                  {selectedProduct.variantes && selectedProduct.variantes.length > 0 && (
                    <div className="bg-zinc-50 dark:bg-zinc-800/60 rounded-[24px] p-5 border border-zinc-100 dark:border-zinc-700/50 shadow-sm">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-3 flex items-center gap-2">
                        Selecciona un Tamaño
                        <span className="text-xs font-normal text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-700/50 border border-zinc-200 dark:border-zinc-600 px-2 py-0.5 rounded-full shadow-sm">
                          {selectedProduct.variantes.length} opciones
                        </span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProduct.variantes.map((v, i) => {
                          const isSelected = selectedVariantIndex === i;
                          return (
                            <button
                              key={i}
                              onClick={() => setSelectedVariantIndex(i)}
                              className={\`px-4 py-2.5 rounded-xl border transition-all text-sm font-semibold shadow-sm \${
                                isSelected
                                  ? "border-indigo-600 bg-indigo-600 text-white scale-[1.02] shadow-md"
                                  : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-indigo-300 dark:hover:border-indigo-600/50 hover:bg-zinc-50 dark:hover:bg-zinc-700/50"
                              }\`}
                            >
                              {v.tamaño}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Card: IA Completa el look */}
                  <div className="bg-gradient-to-br from-indigo-50/80 via-white to-fuchsia-50/80 dark:from-indigo-900/20 dark:via-zinc-800/40 dark:to-fuchsia-900/20 rounded-[24px] p-5 border border-indigo-100/50 dark:border-indigo-500/20 shadow-sm relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-indigo-400/20 to-fuchsia-400/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                      <div>
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                          Completa el Look
                        </h4>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">Recomendaciones impulsadas por IA</p>
                      </div>
                      {!lookCompletionKeywords.length && (
                        <button
                          onClick={getCompleteLook}
                          disabled={isCompletingLook}
                          className="bg-zinc-900 dark:bg-white hover:bg-indigo-600 dark:hover:bg-indigo-500 text-white dark:text-zinc-900 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 shadow-md hover:shadow-lg w-full sm:w-auto"
                        >
                          {isCompletingLook ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                              Analizando...
                            </>
                          ) : (
                            <>
                              Generar con IA
                            </>
                          )}
                        </button>
                      )}
                    </div>
                    
                    {aiLookProducts.length > 0 && (
                      <div className="grid grid-cols-2 gap-3 relative z-10">
                        {aiLookProducts.map((item, idx) => (
                          <div 
                            key={\`ai_rec_\${idx}\`}
                            onClick={(e) => {
                                e.stopPropagation();
                                openModal(item.product);
                            }}
                            className="bg-white/80 dark:bg-zinc-800/80 backdrop-blur-md border border-white/50 dark:border-zinc-700/50 rounded-2xl p-2 flex flex-col gap-1.5 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 transition-all group/item shadow-sm"
                          >
                             <div className="text-[10px] text-indigo-700 dark:text-indigo-300 font-semibold leading-tight italic line-clamp-2 bg-indigo-50/80 dark:bg-indigo-900/30 p-2 rounded-xl">
                                "{item.reasoning}"
                             </div>
                             <div className="aspect-[4/3] w-full bg-zinc-100 dark:bg-zinc-900 rounded-xl overflow-hidden relative shadow-inner">
                                {item.product.images && item.product.images.length > 0 ? (
                                    <ImageWithSkeleton
                                         src={getOptimizedImageUrl(item.product.images[0], 200)}
                                         alt={item.product.title}
                                        className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[10px] text-zinc-400 dark:text-zinc-500">Sin foto</div>
                                )}
                             </div>
                             <div className="mt-1 px-1">
                                <h5 className="text-[11px] font-bold text-zinc-800 dark:text-zinc-200 line-clamp-2 leading-tight group-hover/item:text-indigo-600 dark:group-hover/item:text-indigo-400">
                                    {item.product.title}
                                </h5>
                                <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-black mt-1">
                                    \$\${Number(item.product.price || 0).toFixed(2)}
                                </div>
                             </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card: Descripción */}
                  {selectedProduct.body_html && (
                    <div className="bg-zinc-50 dark:bg-zinc-800/60 rounded-[24px] p-5 border border-zinc-100 dark:border-zinc-700/50 shadow-sm">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-3 flex items-center gap-2">
                        <FileText className="w-4 h-4 text-zinc-500" />
                        Descripción
                      </h4>
                      <div
                        className="text-zinc-600 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed prose prose-indigo dark:prose-invert max-w-none"
                        dangerouslySetInnerHTML={{ __html: selectedProduct.body_html }}
                      />
                    </div>
                  )}

                  {/* Card: Sugerencias */}
                  {suggestedProducts.length > 0 && (
                    <div className="bg-zinc-50 dark:bg-zinc-800/60 rounded-[24px] p-5 border border-zinc-100 dark:border-zinc-700/50 shadow-sm">
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-4">Quizás te interese...</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {suggestedProducts.map(product => (
                          <div 
                            key={product.id}
                            onClick={(e) => {
                                e.stopPropagation();
                                openModal(product);
                            }}
                            className="bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 rounded-2xl p-2 flex flex-col gap-1.5 cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-500 hover:shadow-md transition-all group active:scale-95 shadow-sm"
                          >
                             <div className="aspect-[4/3] w-full bg-zinc-100 dark:bg-zinc-900 rounded-xl overflow-hidden relative">
                                {product.images && product.images.length > 0 ? (
                                    <ImageWithSkeleton
                                         src={getOptimizedImageUrl(product.images[0], 200)}
                                         alt={product.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                        referrerPolicy="no-referrer"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[10px] text-zinc-400 dark:text-zinc-500">Sin foto</div>
                                )}
                             </div>
                             <div className="mt-1 px-1">
                                <h5 className="text-[11px] font-semibold text-zinc-800 dark:text-zinc-200 line-clamp-2 leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                                    {product.title}
                                </h5>
                                <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-bold mt-1">
                                    \$\${Number(product.price || 0).toFixed(2)}
                                </div>
                             </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* Sticky Actions Bar Floating (Opción 3) */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 bg-gradient-to-t from-white via-white/95 to-transparent dark:from-zinc-900 dark:via-zinc-900/95 dark:to-transparent pointer-events-none z-20">
                  <div className="bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-700/50 rounded-3xl p-2.5 flex flex-col gap-2 shadow-xl pointer-events-auto ring-1 ring-black/5 dark:ring-white/10">
                    <div className="grid grid-cols-2 gap-2">
                      {(() => {
                        const currentVariant = selectedProduct.variantes && selectedProduct.variantes.length > 0 ? selectedProduct.variantes[selectedVariantIndex] : undefined;
                        const variantItemId = currentVariant ? \`\${selectedProduct.id}_\${currentVariant.sku}\` : selectedProduct.id;
                        const isAdded = quoteItems.some(i => i.id === variantItemId);
                        
                        return (
                          <>
                            <button
                              onClick={(e) => shareProductWhatsApp(selectedProduct, currentVariant, e)}
                              className="flex justify-center items-center gap-1.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 dark:bg-[#25D366]/20 dark:hover:bg-[#25D366]/30 text-[#075E54] dark:text-[#25D366] px-3 py-3 rounded-2xl text-sm font-bold transition-all shadow-sm"
                            >
                              <Share2 className="w-4 h-4" />
                              <span>WhatsApp</span>
                            </button>
                            <button
                              onClick={(e) => addToQuote(selectedProduct, currentVariant, e)}
                              className={\`flex justify-center items-center gap-1.5 px-3 py-3 rounded-2xl text-sm font-bold transition-all shadow-sm \${
                                isAdded 
                                ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/30" 
                                : "bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5"
                              }\`}
                            >
                              {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                              <span>{isAdded ? "Añadido" : "Cotizar"}</span>
                            </button>
                          </>
                        );
                      })()}
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          downloadImage(
                            selectedProduct.images[currentImageIndex],
                            \`\${selectedProduct.sku || selectedProduct.id}_imagen_\${
                              currentImageIndex + 1
                            }.jpg\`
                          )
                        }
                        className="flex-1 flex justify-center items-center gap-1.5 bg-zinc-100/80 dark:bg-zinc-700/80 hover:bg-zinc-200 dark:hover:bg-zinc-600 text-zinc-700 dark:text-zinc-300 px-3 py-2 rounded-xl text-xs font-semibold transition-colors shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Imagen
                      </button>
                      <a
                        href={\`/api/products/\${selectedProduct.id}/download\`}
                        className="flex-1 flex justify-center items-center gap-1.5 bg-zinc-100/80 dark:bg-zinc-700/80 hover:bg-zinc-200 dark:hover:bg-zinc-600 text-zinc-700 dark:text-zinc-300 px-3 py-2 rounded-xl text-xs font-semibold transition-colors shadow-sm"
                      >
                        <FileArchive className="w-3.5 h-3.5" />
                        ZIP
                      </a>
                    </div>
                  </div>
                </div>

              </div>
`;
  
  code = code.substring(0, startIndex) + replacement + '\n' + endMarker + code.substring(endIndex + endMarker.length);
  fs.writeFileSync('src/App.tsx', code);
  console.log('Patched modal perfectly');
} else {
  console.log('Failed to find markers exactly.');
}
