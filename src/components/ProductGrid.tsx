import React from 'react';
import { motion } from 'motion/react';
import { Share2, Plus, Check, Tag } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { ImageWithSkeleton } from './ImageWithSkeleton';
import { getOptimizedImageUrl } from '../utils/image';
import { useQuote } from '../context/QuoteContext';
import { Product, ProductVariant } from '../types';

interface ProductGridProps {
  paginatedProducts: Product[];
  addedAnimationId: string | null;
  selectedCategory: string;
  selectedMarca: string;
  searchQuery: string;
  currentPage: number;
  mobileCols: 1 | 2;
  totalPages: number;
  openModal: (product: Product) => void;
  setQuickAddProduct: (product: Product | null) => void;
  setCurrentPage: (updater: (prev: number) => number) => void;
  shareProductWhatsApp: (product: Product, variant?: ProductVariant, e?: React.MouseEvent) => void;
  loading: boolean;
  filteredProducts: Product[];
  itemsPerPage: number;
}

export const ProductGrid = React.memo(function ProductGrid({
  paginatedProducts,
  addedAnimationId,
  selectedCategory,
  selectedMarca,
  searchQuery,
  currentPage,
  mobileCols,
  totalPages,
  openModal,
  setQuickAddProduct,
  setCurrentPage,
  shareProductWhatsApp,
  loading,
  filteredProducts,
  itemsPerPage
}: ProductGridProps) {
  const { addToQuote } = useQuote();

  return (
    <>
      <motion.div
              key={`${selectedCategory}-${selectedMarca}-${searchQuery}-${currentPage}-${mobileCols}`}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05 }
                }
              }}
              className={`grid gap-3 sm:gap-6  ${
                mobileCols === 1
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
              }`}
            >
              {paginatedProducts.map((product, idx) => {
                const isAdded = addedAnimationId === product.id;
                
                // Check if product is new (created within the last 90 days)
                let hasBadge = false;
                if (product.Fecha_Creacion) {
                  const createdDate = new Date(product.Fecha_Creacion);
                  const now = new Date();
                  const diffTime = Math.abs(now.getTime() - createdDate.getTime());
                  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                  hasBadge = diffDays <= 90;
                }

                return (
                  <TiltCard
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { 
                        opacity: 1, 
                        y: 0,
                        transition: { type: "spring", stiffness: 350, damping: 25 }
                      }
                    }}
                    key={product.id}
                    className="relative rounded-2xl sm:rounded-3xl overflow-visible shadow-sm hover:shadow-2xl transition-all duration-500 border  border-black/5 dark:border-white/5 flex flex-col cursor-pointer group bg-white dark:bg-[#0a0a0a]"
                    onClick={() => openModal(product)}
                  >
                    {hasBadge && (
                       <div className="absolute top-3 left-3 z-20 bg-indigo-600/90 md:backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full shadow-lg">
                         NUEVO
                       </div>
                    )}
                    {/* Image container */}
                    <div className="aspect-[4/5] bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden rounded-t-2xl sm:rounded-t-3xl">
                      {product.images && product.images.length > 0 ? (
                        <ImageWithSkeleton
                          src={getOptimizedImageUrl(product.images[0], 500)}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          loading={idx < 4 ? "eager" : "lazy"}
                          decoding="async"
                          onError={(e) => {
                            const target = e.currentTarget;
                            if (!target.dataset.retried) {
                              target.dataset.retried = "true";
                              target.src = `/api/image-proxy?url=${encodeURIComponent(product.images[0])}`;
                            }
                          }}
                          className="w-full h-full object-cover lg:group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-zinc-400 dark:text-zinc-500 text-xs">
                          Sin imagen
                        </div>
                      )}

                      {/* Photo counter */}
                      {product.images && product.images.length > 1 && (
                        <div className="absolute bottom-2 right-2 bg-black/90 md:bg-black/60 dark:bg-black/95 md:bg-black/80 md:backdrop-blur-md text-white text-[10px] sm:text-xs px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full font-medium">
                          +{product.images.length - 1} fotos
                        </div>
                      )}

                      {/* Premium WhatsApp Button */}
                      <button
                        onClick={(e) => shareProductWhatsApp(product, undefined, e)}
                        className="hidden lg:block absolute top-3 right-3 p-2 bg-white/70 dark:bg-black/50 backdrop-blur-md border border-white/20 text-zinc-700 dark:text-zinc-300 hover:bg-white dark:hover:bg-black rounded-full shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 opacity-0 lg:group-hover:opacity-100"
                        title="Compartir por WhatsApp"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                      
                    </div>

                    {/* Card Info */}
                    <div className="p-4 sm:p-5 flex flex-col flex-grow relative z-10 bg-white dark:bg-[#0a0a0a] rounded-b-2xl sm:rounded-b-3xl">
                      {product.categoria && (
                        <div className="text-[10px] font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.15em] mb-1.5 truncate">
                          {product.categoria}
                        </div>
                      )}
                      <h2 className="text-base sm:text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-1 leading-snug line-clamp-2 transition-colors">
                        {product.title}
                      </h2>

                      <div className="mt-auto pt-2 space-y-2">
                        <div className="flex items-center gap-2 text-[11px] sm:text-xs text-zinc-600 dark:text-zinc-300 bg-black/5 dark:bg-white/5 md:backdrop-blur-sm px-2.5 py-1.5 rounded-lg w-fit max-w-full truncate border border-black/5 dark:border-white/5">
                          <Tag className="w-3 h-3 text-zinc-400 dark:text-zinc-500 shrink-0" />
                          <span className="truncate tracking-wide font-medium">SKU: <strong className="text-zinc-800 dark:text-zinc-200">{product.sku || "N/A"}</strong></span>
                        </div>

                        <div className="flex flex-wrap items-end justify-between pt-3 border-t border-black/5 dark:border-white/10 gap-2">
                          <div className="min-w-0">
                            
                            <div className="text-lg sm:text-xl font-medium text-zinc-900 dark:text-white tracking-tight leading-none">
                              ${Number(product.variantes && product.variantes.length === 1 ? product.variantes[0].precio_actual : (product.price || 0)).toFixed(2)}
                            </div>
                            {product.variantes && product.variantes.length > 1 && (
                              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                                {product.variantes.length} opciones
                              </div>
                            )}
                          </div>
                          {/* Quick Add to Quote Button & Variant Menu */}
                          <div className="relative">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (product.variantes && product.variantes.length > 1) {
                                  setQuickAddProduct(product);
                                } else {
                                  addToQuote(product, product.variantes && product.variantes.length === 1 ? product.variantes[0] : undefined, e);
                                }
                              }}
                              className={`shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm ${
                                isAdded && !(product.variantes && product.variantes.length > 1)
                                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                                  : "bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900"
                              }`}
                              title={product.variantes && product.variantes.length > 1 ? "Elegir opciones" : "Agregar a la Cotización"}
                            >
                              {isAdded && !(product.variantes && product.variantes.length > 1) ? (
                                <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                              ) : (
                                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                              )}
                            </button>


                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </motion.div>

          {/* Bottom Clean Pagination */}
          {(!(!searchQuery && selectedCategory !== "TODOS" && selectedMarca === "TODAS")) && !loading && filteredProducts.length > 0 && totalPages > 1 && (
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-t border-zinc-100 dark:border-zinc-800 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              <div>
                Mostrando <strong className="text-zinc-900 dark:text-white">{(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredProducts.length)}</strong> de <strong className="text-zinc-900 dark:text-white">{filteredProducts.length}</strong> productos
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
                  }}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-zinc-700 dark:text-zinc-200 font-medium"
                >
                  Anterior
                </button>
                <span className="font-semibold px-2 text-zinc-700 dark:text-zinc-300">
                  {currentPage} / {totalPages}
                </span>
                <button
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
                  }}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors text-zinc-700 dark:text-zinc-200 font-medium"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
    </>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.paginatedProducts === nextProps.paginatedProducts &&
    prevProps.addedAnimationId === nextProps.addedAnimationId &&
    prevProps.selectedCategory === nextProps.selectedCategory &&
    prevProps.selectedMarca === nextProps.selectedMarca &&
    prevProps.searchQuery === nextProps.searchQuery &&
    prevProps.currentPage === nextProps.currentPage &&
    prevProps.mobileCols === nextProps.mobileCols &&
    prevProps.totalPages === nextProps.totalPages &&
    prevProps.loading === nextProps.loading
  );
});
