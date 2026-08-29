import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, ChevronLeft, X, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { getOptimizedImageUrl } from '../utils/image';

interface MobileSearchModalProps {
  activeAppTab: 'home' | 'search' | 'quote' | 'profile' | 'catalogs';
  setActiveAppTab: (tab: 'home' | 'search' | 'quote' | 'profile' | 'catalogs') => void;
  mobileSearchQuery: string;
  setMobileSearchQuery: (query: string) => void;
  mobileFilteredProducts: Product[];
  setSelectedProduct: (product: Product | null) => void;
  selectedMarca?: string;
  onOpenSemanticSearch?: () => void;
}

export function MobileSearchModal({
  activeAppTab,
  setActiveAppTab,
  mobileSearchQuery,
  setMobileSearchQuery,
  mobileFilteredProducts,
  setSelectedProduct,
  selectedMarca,
  onOpenSemanticSearch
}: MobileSearchModalProps) {
  return (
    <AnimatePresence>
      
        {activeAppTab === 'search' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="md:hidden fixed inset-0 z-[60] bg-white dark:bg-[#0a0a0a] flex flex-col"
          >
            {/* Header / Input */}
            <div className="flex items-center gap-3 p-4 border-b border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setActiveAppTab('home')}
                className="p-2 -ml-2 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="relative flex-grow">
                <input
                  id="mobile-search-modal-input"
                  type="text"
                  className={`w-full bg-zinc-100 dark:bg-zinc-900 border-none py-3 pl-10 ${(selectedMarca === "TODAS" || selectedMarca?.toUpperCase() === "VIANNEY") && onOpenSemanticSearch ? "pr-20" : "pr-10"} text-sm font-medium tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-800 transition-shadow text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-500 rounded-xl`}
                  placeholder="BUSCAR PRODUCTO..."
                  value={mobileSearchQuery}
                  onChange={(e) => setMobileSearchQuery(e.target.value)}
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 dark:text-zinc-500" strokeWidth={2} />
                {mobileSearchQuery && (
                  <button
                    onClick={() => setMobileSearchQuery("")}
                    className={`absolute ${(selectedMarca === "TODAS" || selectedMarca?.toUpperCase() === "VIANNEY") && onOpenSemanticSearch ? "right-12" : "right-3"} top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white`}
                  >
                    <X className="w-4 h-4" strokeWidth={2} />
                  </button>
                )}
                {(selectedMarca === "TODAS" || selectedMarca?.toUpperCase() === "VIANNEY") && onOpenSemanticSearch && (
                  <button
                    onClick={onOpenSemanticSearch}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-sm hover:shadow-md transition-all group"
                    title="Búsqueda Inteligente"
                  >
                    <Sparkles className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                  </button>
                )}
              </div>
            </div>

            {/* Results */}
            <div className="flex-grow overflow-y-auto p-4 pb-32">
              {mobileSearchQuery.length > 0 ? (
                mobileFilteredProducts.length > 0 ? (
                  <div className="flex flex-col gap-2">
                    <div className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 mb-2 uppercase tracking-widest">
                      Resultados ({mobileFilteredProducts.length})
                    </div>
                    {mobileFilteredProducts.slice(0, 50).map(product => (
                      <button
                        key={product.id}
                        onClick={() => {
                          setSelectedProduct(product);
                          
                          setActiveAppTab('home'); // Return to home view under the modal
                        }}
                        className="w-full flex items-center gap-4 p-3 bg-zinc-50 dark:bg-[#161616] hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-2xl transition-colors text-left border border-zinc-100 dark:border-zinc-800/80"
                      >
                        <div className="w-14 h-14 rounded-xl bg-zinc-200 dark:bg-zinc-800 shrink-0 overflow-hidden relative">
                          {product.images && product.images.length > 0 ? (
                            <img
                              src={getOptimizedImageUrl(product.images[0], 100)}
                              alt={product.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ShoppingBag className="w-5 h-5 text-zinc-400 opacity-20" />
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col justify-center flex-grow overflow-hidden">
                          <span className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                            {product.title}
                          </span>
                          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                            ${Number(product.price).toFixed(2)}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-40 text-zinc-500 dark:text-zinc-400">
                    <ShoppingBag className="w-10 h-10 mb-3 opacity-20" />
                    <p className="text-sm font-medium">No se encontraron productos</p>
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-zinc-400 dark:text-zinc-600">
                  <Search className="w-10 h-10 mb-3 opacity-20" strokeWidth={1.5} />
                  <p className="text-sm font-medium text-center max-w-[200px]">Escribe el nombre o SKU de un producto</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      
    </AnimatePresence>
  );
}
