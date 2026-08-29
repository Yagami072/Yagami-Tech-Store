import React, { useMemo, useState } from "react";
import { Product } from "../types";
import { TiltCard } from "./TiltCard";
import { ChevronDown, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { trackEvent } from "../utils/analytics";

interface BrandCategoryGroupProps {
  category: string;
  products: Product[];
  onProductClick: (product: Product) => void;
  addedAnimationId: string | null;
  onBack: () => void;
}

export const BrandCategoryGroup = React.memo(function BrandCategoryGroup({
  category,
  products,
  onProductClick,
  addedAnimationId,
  onBack
}: BrandCategoryGroupProps) {
  // Filter products by the selected category
  const categoryProducts = useMemo(() => {
    return products.filter((p) => p.categoria?.toUpperCase() === category.toUpperCase());
  }, [products, category]);

  // Track when a category view is actually opened
  React.useEffect(() => {
    trackEvent('view_item_list', {
      item_category: category,
      items_count: categoryProducts.length
    });
  }, [category, categoryProducts.length]);

  // Group by brand
  const grouped = useMemo(() => {
    const map: Record<string, Product[]> = {};
    for (const p of categoryProducts) {
      if (!p.marca) continue;
      const m = p.marca.trim().toUpperCase();
      if (m === "TODAS") continue;
      if (!map[m]) map[m] = [];
      map[m].push(p);
    }
    // Only return brands that have products
    return map;
  }, [categoryProducts]);

  // Track how many items are visible per brand
  const [visibleCounts, setVisibleCounts] = useState<Record<string, number>>({});

  const handleLoadMore = (marca: string) => {
    setVisibleCounts((prev) => ({
      ...prev,
      [marca]: (prev[marca] || 10) + 10,
    }));
  };

  // Touch handlers for swipe-to-go-back gesture
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null || touchStartY === null) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const dx = touchEndX - touchStartX;
    const dy = touchEndY - touchStartY;
    
    // Check if it's a right swipe: swipe distance > 70px and predominantly horizontal
    if (dx > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      onBack();
    }
    
    setTouchStartX(null);
    setTouchStartY(null);
  };

  if (Object.keys(grouped).length === 0) {
    return (
      <div className="text-center py-12 text-zinc-500">
        No hay productos disponibles de esta categoría en las marcas.
      </div>
    );
  }

  return (
    <div 
      className="space-y-16 mt-4"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Back Button */}
      <div className="mb-4">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors bg-white dark:bg-zinc-800/80 px-5 py-2.5 rounded-full border border-zinc-200 dark:border-zinc-700 shadow-sm hover:shadow-md"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Volver a categorías
        </button>
      </div>

      {Object.entries(grouped)
        .sort(([m1], [m2]) => m1.localeCompare(m2))
        .map(([marca, prods]) => {
          const visibleCount = visibleCounts[marca] || 10;
          const visibleProducts = prods.slice(0, visibleCount);
          const hasMore = visibleCount < prods.length;

          return (
            <div key={marca} className="space-y-6">
              <div className="flex items-center gap-4">
                <h2 className="text-xl sm:text-2xl font-serif text-zinc-900 dark:text-white">
                  {category} <span className="font-sans font-bold text-indigo-600 dark:text-indigo-400">{marca}</span>
                </h2>
                <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-grow"></div>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                  {prods.length} {prods.length === 1 ? 'producto' : 'productos'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-6 ">
                {visibleProducts.map((product) => {
                  const hasBadge = product.categoria?.toLowerCase().includes("edredon") || product.variantes?.length === 1;
                  const isAdded = addedAnimationId === product.id;

                  return (
                    <TiltCard
                      key={product.id}
                      onClick={() => onProductClick(product)}
                      className="group cursor-pointer flex flex-col h-full bg-white dark:bg-zinc-800 rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-zinc-100 dark:border-zinc-700/50 transition-all duration-500"
                    >
                      {/* Using identical layout to App.tsx grid */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900/50">
                        {product.images && product.images.length > 0 ? (
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-600">
                            No imagen
                          </div>
                        )}
                        {hasBadge && (
                          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm text-zinc-900 dark:text-white text-[9px] sm:text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider shadow-sm">
                            {product.marca || "Novedad"}
                          </div>
                        )}
                      </div>

                      <div className="p-3 sm:p-5 flex flex-col flex-grow relative">
                        <div className="text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-400 dark:text-zinc-500 font-medium mb-1.5 line-clamp-1">
                          {product.categoria} • SKU: {product.sku || product.id}
                        </div>

                        <h3 className="font-medium text-xs sm:text-sm text-zinc-900 dark:text-white leading-snug line-clamp-2 mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {product.title}
                        </h3>

                        <div className="mt-auto pt-3 border-t border-zinc-50 dark:border-zinc-700/50">
                          <AnimatePresence mode="wait">
                            {isAdded ? (
                              <motion.div
                                key="added"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="flex items-center justify-between text-emerald-600 dark:text-emerald-400"
                              >
                                <span className="text-xs sm:text-sm font-medium">Agregado</span>
                              </motion.div>
                            ) : (
                              <motion.div
                                key="price"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center justify-between"
                              >
                                <div className="flex flex-col">
                                  {product.compare_at_price && Number(product.compare_at_price) > Number(product.price) && (
                                    <span className="text-[9px] sm:text-[10px] text-zinc-400 dark:text-zinc-500 line-through">
                                      ${Number(product.compare_at_price).toFixed(2)}
                                    </span>
                                  )}
                                  <span className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white">
                                    ${Number(product.price).toFixed(2)}
                                  </span>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </TiltCard>
                  );
                })}
              </div>

              {hasMore && (
                <div className="flex justify-center mt-6">
                  <button
                    onClick={() => handleLoadMore(marca)}
                    className="flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-full text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors shadow-sm"
                  >
                    Ver más opciones <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
});
